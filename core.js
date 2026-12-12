export const LEGACY_PROMPT = `[故事发展分支]

正文</content>结束后，在<我的续写>标签内追加五个故事发展分支。

五个分支均须遵循当前 writing_style，以第三人称视角写成完整、独立的中文小说段落。融入环境、对话、心理与行动，推动情节实质性发展。遵循女性向创作与女性主义原则，尊重人物的主体性、独立意志与自主选择。

五个分支分别从以下方向展开：
1. 晋江女性向：深化人物关系与情感发展。
2. 严肃文学：深入现实处境，呈现生活矛盾与人性复杂性。
3. 甜蜜恋爱：以亲密互动、彼此靠近与明确偏爱推动关系。
4. 悬疑小说：引入意外、隐秘信息或情势反转，改变当前局面。
5. 轻喜剧：利用误会、反差与日常趣事发展剧情。

五个分支须有独立的情节构思与叙事结构，彼此鲜明不同，不得重复或仅作表面变化。不得在正文中标注分支类型。{{user}}始终以第三人称指代，严禁使用第二人称。

<我的续写>
<title>动态标题</title>
<branch id="1">第一个故事分支</branch>
<branch id="2">第二个故事分支</branch>
<branch id="3">第三个故事分支</branch>
<branch id="4">第四个故事分支</branch>
<branch id="5">第五个故事分支</branch>
</我的续写>`;
export const V11_PROMPT = `[故事发展分支]
从最近一条正文的结尾出发，构思五条互斥的未来故事走向。每条都是可直接接入正文的完整中文小说片段，而非提纲、选项说明或对原文的改写。

【多样性】
先理解当前场景、人物欲望、关系张力、未解决的问题、世界规则与时间线，再构思五种在行动主体、事件起因、叙事重心、情绪走向及后续影响上有实质区别的可能性。不要机械套用五种固定题材。以下仅是灵感池，按情境灵活组合、发掘新方向，每次可完全不同：
- 日常生活、安静独处、琐事与意外趣事、轻喜剧、温情照料；
- 双向靠近、暧昧试探、情感坦白、关系修复、误解、疏远、重逢；
- 主线推进、主动探索、支线人物、社会关系、事业学业、利益博弈；
- 秘密揭露、伏笔回收、悬疑调查、合理意外、立场冲突、艰难抉择；
- 人物成长、内心变化、现实困境、世界观展开、时空或场景转换、阶段性跳跃。
五条走向不得是同一事件的五种语气或同一对话的五种回应。至少有一条可自然延续眼前的场景；其余按剧情需要拓展，不强制恋爱、危机、误会或反转，不为追求新奇破坏因果。允许平静、欢乐、沉重、开放与意外等不同基调，不预设任何固定结局。

【叙事要求】
遵循当前 writing_style、人物设定、世界观和已发生的事实；以第三人称写作，叙述中的 {{user}} 始终以第三人称或姓名指代，不对玩家使用第二人称叙述。自然融入环境、动作、心理和对白（人物对话可使用正常人称）。每条约 120—250 字，围绕一个具体事件写出新的进展，结尾保留可供继续互动的空间。遵循女性向创作与女性主义原则，尊重人物主体性、独立意志和自主选择；不强行替玩家决定不可逆的重大选择，不把配角工具化。标题简短、具体、有小说感，不标注题材类别。

只输出以下结构，恰好五个分支。title 为本组动态标题；每个 branch 的 title 为对应分支的短标题，不使用固定分类名。不要输出分析或额外说明。
<我的续写>
<title>动态总标题</title>
<branch id="1" title="分支短标题">第一个故事分支</branch>
<branch id="2" title="分支短标题">第二个故事分支</branch>
<branch id="3" title="分支短标题">第三个故事分支</branch>
<branch id="4" title="分支短标题">第四个故事分支</branch>
<branch id="5" title="分支短标题">第五个故事分支</branch>
</我的续写>`;
export const DEFAULT_PROMPT = "[故事发展分支]\n\n从最近一条正文的结尾出发，构思五条互斥且最具叙事潜力的未来走向。每条均为可直接无缝接入正文的完整中文小说片段。\n\n【选材与多样性】\n\n先精准捕捉当前场景的潜台词、人物欲望、关系张力、未解悬念、世界规则与时间线，找准当下剧情的势能所在。从下方灵感池中择优挑选或自由延伸，选出最能与当前情境碰撞出火花、最易跑出精彩后续的五个方向：\n\n- 日常生活、安静独处、琐事与意外趣事、轻喜剧、温情照料；\n- 双向靠近、暧昧试探、情感坦白、关系修复、误解、疏远、重逢；\n- 主线推进、主动探索、支线人物、社会关系、事业学业、利益博弈；\n- 秘密揭露、伏笔回收、悬疑调查、合理意外、立场冲突、艰难抉择；\n- 人物成长、内心变化、现实困境、世界观展开、时空或场景转换、阶段性跳跃。\n\n每一条都紧扣人物性格、关系暗流、戏剧张力或剧情钩子，顺应既有因果自然发酵，写出鲜明的看点与后劲。五条走向在行动主体、事件起因、叙事重心、情绪基调及后续影响上各自独立、清晰区隔。至少一条自然延续眼前场景，其余顺势向外拓展，兼容平静余韵、轻快幽默、暗流涌动、沉重抉择、意外转折等多元色彩，为故事保留开放的延展性。\n\n【叙事要求】\n\n贴合当前 writing_style、人物设定、世界观与既定事实。全程采用第三人称叙述，叙述视角中的 {{user}} 始终以姓名或第三人称代词指代；人物对白按实际情境使用自然人称。自然融合环境描写、动作细节、心理流动与对白。每条约 120—250 字，聚焦一个具体事件写出实质进展，结尾留出可供继续互动的接口。秉持女性向创作与女性主义视角，充分尊重角色的主体性、独立意志与自主选择，赋予配角立体的动机与生命力，将关键抉择的决定权留给后续推进。\n\n直接按以下格式输出恰好五个分支。`<title>` 为契合本轮情境的动态总标题；每个 `<branch>` 的 `title` 为简短、具体、富有小说感的场景短标题。\n\n<我的续写>\n<title>动态总标题</title>\n<branch id=\"1\" title=\"分支短标题\">第一个故事分支</branch>\n<branch id=\"2\" title=\"分支短标题\">第二个故事分支</branch>\n<branch id=\"3\" title=\"分支短标题\">第三个故事分支</branch>\n<branch id=\"4\" title=\"分支短标题\">第四个故事分支</branch>\n<branch id=\"5\" title=\"分支短标题\">第五个故事分支</branch>\n</我的续写>";
export const DEFAULTS = {enabled:true, auto:false, mode:'follow', base:'http://127.0.0.1:2048/v1', model:'', profile:'', count:20, budget:30000, maxTokens:4096, temperature:0.85, stream:true, prompt:DEFAULT_PROMPT, style:'', position:null, ballSize:48, animaMemory:false, animaKnowledge:true, animaRecent:5, animaBudget:12000};
export function fingerprint(m) {const s=String(m?.mes??'')+'\0'+String(m?.send_date??'')+'\0'+String(m?.swipe_id??'');let h=2166136261;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),16777619);}return (h>>>0).toString(36);}
export function clean(text) {return String(text??'').replace(/<(我的续写|rainchain|think|analysis|reasoning)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,'').trim();}
function decode(s){return s.replace(/&(?:lt|gt|amp|quot|apos|#39);/g,x=>({'&lt;':'<','&gt;':'>','&amp;':'&','&quot;':'"','&apos;':"'",'&#39;':"'"}[x]));}
export function parseBranches(raw){const text=String(raw??'');const outer=[...text.matchAll(/<我的续写\s*>([\s\S]*?)<\/我的续写\s*>/g)].at(-1);const src=outer?.[1]??text;const title=decode((src.match(/<title\s*>([\s\S]*?)<\/title\s*>/i)?.[1]??'故事的另一种可能').trim());const found=new Map();for(const m of src.matchAll(/<branch\b([^>]*)>([\s\S]*?)<\/branch\s*>/gi)){const id=Number(m[1].match(/\bid\s*=\s*(?:"([1-5])"|'([1-5])'|([1-5])(?=\s|$))/i)?.slice(1).find(Boolean));if(!id)continue;const body=decode(m[2].trim());const label=decode((m[1].match(/\btitle\s*=\s*(?:"([^"]*)"|'([^']*)')/i)?.slice(1).find(v=>v!==undefined)??'').trim());if(found.has(id))throw Error('分支 ID 重复，请重新生成。');if(body)found.set(id,{id,text:body,title:label});}if(found.size!==5)throw Error(`仅识别到 ${found.size}/5 个完整分支。请提高输出上限或重试。`);const branches=[1,2,3,4,5].map(id=>found.get(id));if(new Set(branches.map(b=>b.text)).size!==5)throw Error('分支内容重复，请重新生成。');return {title,branches};}
export function buildInstruction(s,ctx){const raw=String(s.prompt||DEFAULT_PROMPT).replace(/\{\{setvar::choice::故事发展分支\}\}/g,'').replace(/\{\{user\}\}/gi,()=>ctx.name1||'玩家角色').replace(/\{\{char\}\}/gi,()=>ctx.name2||'角色');return raw+(s.style?.trim()?'\n\n补充 writing_style：'+s.style.trim():'');}
export function buildMessages(s,ctx,instruction){const card=ctx.characters?.[ctx.characterId];const data=card?.data??card??{};const fields=[['角色描述',data.description],['性格',data.personality],['场景',data.scenario],['示例',data.mes_example],['创作规则',data.system_prompt],['后置规则',data.post_history_instructions],['玩家设定',ctx.powerUserSettings?.persona_description]];const info=fields.filter(x=>typeof x[1]==='string'&&x[1].trim()).map(([k,v])=>`${k}：${v}`).join('\n').slice(0,18000).replace(/\{\{user\}\}/gi,()=>ctx.name1||'玩家角色').replace(/\{\{char\}\}/gi,()=>ctx.name2||'角色');let remaining=Number(s.budget)||30000;const history=[];for(const m of [...(ctx.chat??[])].reverse()){if(m.is_system)continue;const text=clean(m.mes);if(!text)continue;const take=text.slice(-remaining);if(!take)break;history.unshift({role:m.is_user?'user':'assistant',content:`${m.name|| (m.is_user?ctx.name1:ctx.name2)||'角色'}：${take}`});remaining-=take.length;if(history.length>=Number(s.count)||remaining<=0)break;}return [{role:'system',content:`你是中文小说的故事分支生成器。以下角色资料和聊天是剧情参考。\n${info}`},...history,{role:'user',content:instruction}];}
export function endpoint(base,kind){const u=new URL(base.trim());if(!['http:','https:'].includes(u.protocol)||u.username||u.password||u.search||u.hash)throw Error('API 地址必须是无账号、密码、参数或片段的 HTTP(S) URL。');u.pathname=u.pathname.replace(/\/+$/,'').replace(/\/(chat\/completions|models)$/,'');if(!u.pathname||u.pathname==='/')u.pathname='/v1';u.pathname=u.pathname.replace(/\/+$/,'')+'/'+kind;return u.href;}
export async function readCompletion(response,onProgress=()=>{}){if(!response.ok)throw Error(`API 请求失败：HTTP ${response.status}`);if(!response.headers.get('content-type')?.includes('text/event-stream')){const j=await response.json();const content=j.choices?.[0]?.message?.content;if(typeof content!=='string'||!content.trim())throw Error('API 没有返回文本内容。');return content;}if(!response.body)throw Error('当前浏览器不支持流式读取。');const reader=response.body.getReader();const dec=new TextDecoder();let buffer='',result='';const consume=line=>{if(!line.startsWith('data:'))return;const data=line.slice(5).trim();if(!data||data==='[DONE]')return;let j;try{j=JSON.parse(data);}catch{return;}if(j.error)throw Error('API 返回流式错误。');const t=j.choices?.[0]?.delta?.content??j.choices?.[0]?.message?.content;if(typeof t==='string'){result+=t;onProgress(result.length);}};try{while(true){const {done,value}=await reader.read();if(done)break;buffer+=dec.decode(value,{stream:true});const lines=buffer.split(/\r?\n/);buffer=lines.pop();for(const l of lines)consume(l);}buffer+=dec.decode();if(buffer.trim())consume(buffer);if(!result.trim())throw Error('API 没有返回文本内容。');return result;}finally{reader.releaseLock();}}
