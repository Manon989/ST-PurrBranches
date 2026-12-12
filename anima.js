// Read-only interoperability with Anima Memory System 3.3.x via TavernHelper.
// No direct backend calls, database writes, or Anima credentials are needed.
const CHAT='[ANIMA_Chat_History_Container]', KB='[ANIMA_Knowledge_Container]';
const text=x=>typeof x==='string'?x.trim():'';
const limit=(n,def,max)=>Number.isFinite(Number(n))?Math.max(0,Math.min(max,Math.floor(Number(n)))):def;
const norm=x=>x.replace(/\s+/g,' ').trim();
function timeValue(v){if(v==null||v==='')return -Infinity;const n=Number(v);if(Number.isFinite(n)&&n>0)return n;const d=Date.parse(v);return Number.isFinite(d)?d:-Infinity;}
export function collectAnima(entries,s,c){
  const cfg=c.extensionSettings?.anima_memory_system??{};
  const char=c.characters?.[c.characterId]?.data?.extensions?.anima_rag_settings??{};
  const rag={...cfg.rag,...char};
  const chunks=[],used=new Set();
  let remaining=limit(s.animaBudget,12000,100000);
  function add(label,value){value=text(value);const key=norm(value);if(!key||!remaining||used.has(key)||chunks.some(x=>norm(x.value).includes(key)))return false;const take=value.slice(0,remaining);chunks.push({label,value:take});used.add(key);remaining-=take.length;return true;}
  const chat=(entries??[]).filter(e=>e?.enabled!==false&&(e.name===CHAT||e.extra?.createdBy==='anima_rag'));
  const kb=(entries??[]).filter(e=>e?.enabled!==false&&e.name===KB);
  // Reserve room for recent summary slices ahead of the longer retrieval containers.
  const history=[];
  for(const e of entries??[]){if(e?.extra?.createdBy!=='anima_summary')continue;
    for(const h of Array.isArray(e.extra.history)?e.extra.history:[]){const id=String(h.unique_id??h.index??'');if(!id)continue;
      const content=text(e.content),start=`<${id}>`,end=`</${id}>`,i=content.indexOf(start),j=i<0?-1:content.indexOf(end,i+start.length);if(i<0||j<0)continue;
      const value=text(content.slice(i+start.length,j));if(value)history.push({value,time:timeValue(h.narrative_time??e.extra.narrative_time),batch:Number(h.batch_id??h.index)||0,slice:Number(h.slice_id)||0});
    }
  }
  history.sort((a,b)=>(a.time===b.time?0:a.time>b.time?-1:1)||b.batch-a.batch||b.slice-a.slice);
  const recent=history.slice(0,limit(s.animaRecent,5,50));
  // Cached retrieval includes recent summaries in many templates; do not append the same slice twice.
  const cached=rag.rag_enabled===false?[]:chat.map(e=>text(e.content)).filter(Boolean);
  const cachedNorm=cached.map(norm);
  let summaries=0,retrieved=0,knowledge=0;
  for(const h of recent.reverse()){if(cachedNorm.some(x=>x.includes(norm(h.value)))&&cached.join('\n').length<=remaining)continue;if(add('近期剧情总结',h.value))summaries++;}
  for(const value of cached)if(add('Anima 已检索历史',value))retrieved++;
  if(s.animaKnowledge!==false&&cfg.kb_settings?.kb_enabled!==false){for(const e of kb)if(add('Anima 已检索知识库',e.content))knowledge++;}
  return {text:chunks.map(x=>`【${x.label}】\n${x.value}`).join('\n\n'),summaries,retrieved,knowledge,chars:chunks.reduce((a,x)=>a+x.value.length,0)};
}
export async function readAnima(s,c,stillCurrent,helper=globalThis.TavernHelper){
  if(!s.animaMemory)return {text:'',status:'未启用'};
  if(!c.extensionSettings?.anima_memory_system)return {text:'',status:'未检测到 Anima 配置'};
  if(!helper?.getChatWorldbookName||!helper?.getWorldbook)return {text:'',status:'缺少酒馆助手世界书读取接口'};
  if(!stillCurrent())throw Error('聊天已切换，停止记忆读取。');
  const name=await helper.getChatWorldbookName('current');
  if(!stillCurrent())throw Error('聊天已切换，停止记忆读取。');
  if(!name)return {text:'',status:'当前聊天尚未绑定记忆世界书'};
  const entries=await helper.getWorldbook(name);
  if(!stillCurrent())throw Error('聊天已切换，停止记忆读取。');
  if(!Array.isArray(entries))return {text:'',status:'世界书返回格式不兼容'};
  const result=collectAnima(entries,s,c);
  return {...result,status:result.chars?`Anima 已导入 ${result.chars} 字符 · 总结 ${result.summaries} / 检索 ${result.retrieved} / 知识库 ${result.knowledge}`:'当前聊天暂无可导入的 Anima 记忆'};
}
export function memoryContext(result){return result?.text?`[Anima 剧情记忆参考]\n${result.text}\n[Anima 剧情记忆参考结束]\n\n`:'';}
