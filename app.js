"use strict";
const $=id=>document.getElementById(id);
const H=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const KEY="tajimi-academy-v1";
const LABELS={division:'部・局等',section:'課・室等',divisionCustom:'部・局等の名称',sectionCustom:'課・室等の名称',task:'担当業務',role:'職位・役割',purpose:'教養目的',topic:'教養テーマ',extra:'追加の希望',links:'公式文書へのリンク',publicText:'公開資料の抜粋',questionCount:'確認テストの問題数'};
const STEPS=["所属・担当","教養条件","根拠資料","表現方法","作成資料"];
const DETAILS=["所属・担当業務を選ぶ","対象者・テーマ・時間を設定","法令・条例・資料を選ぶ","文章・イラスト等を選ぶ","教材と出力形式を指定"];
const SOURCES=[
 {id:"citylaw",name:"多治見市の条例・規則・規程・要綱",desc:"多治見市例規集・要綱集を最優先で確認",url:"https://en3-jg.d1-law.com/tajimi/d1w_reiki/reiki.html",link:"多治見市 例規集・要綱集"},
 {id:"city",name:"多治見市公式ホームページ",desc:"担当課の制度案内・公開計画・資料",url:"https://www.city.tajimi.lg.jp/",link:"多治見市公式ホームページ"},
 {id:"national",name:"国の法令",desc:"法律・政令・省令を確認",url:"https://laws.e-gov.go.jp/",link:"e-Gov法令検索"},
 {id:"pref",name:"岐阜県の条例・規則",desc:"県公式サイト・岐阜県法規集",url:"https://www.pref.gifu.lg.jp/index.html",link:"岐阜県公式ホームページ"},
 {id:"guides",name:"国・県の通知・ガイドライン",desc:"所管省庁・県の公式公開資料"},
 {id:"manual",name:"所属独自の規程・マニュアル",desc:"共有が許可された資料に限る"},
 {id:"attach",name:"職員が提供する資料",desc:"公開済み・外部AI利用が許可された資料"}
];
const STYLES=[
 ["文章","基本知識・詳細な解説"],
 ["イラスト","イメージしやすい場面や概念"],
 ["写真","実物・設備・現場の参考写真"],
 ["図解","仕組みや構造を可視化"],
 ["フローチャート","手順や判断の流れ"],
 ["表・比較表","制度・基準・事例の比較"],
 ["グラフ","統計・数値・推移"],
 ["具体的な事例","実務を想定したケース"],
 ["会話・想定問答","窓口対応・職員間のやり取り"]
];
const FORMATS=[
 ["教養テキスト","配布・個人学習用の教材"],
 ["研修スライド","研修・説明会用"],
 ["理解度確認テスト","問題・正答・解説"],
 ["実務チェックリスト","日常業務の確認用"],
 ["事例検討資料","ケースと討議のポイント"],
 ["年間教養計画","計画的な継続学習"],
 ["法令解説資料","条文・根拠・実務の対応"],
 ["業務引継ぎ資料","異動・新人着任時"],
 ["講師用資料","説明台本・時間配分"],
 ["受講者用資料","配布・書き込み用"]
];
const TASKS={
 "秘書広報課":["広報・情報発信","秘書・儀礼","広聴・市民の声"],"企画政策課":["総合計画","行政改革","公共施設管理","政策立案"],"人口対策戦略室":["人口対策","移住・定住","人口統計"],"財政課":["予算編成","財政管理","決算","地方財政"],"危機管理課":["防災計画","避難所運営","災害対策","国民保護"],"デジタル推進課":["情報システム","情報セキュリティ","デジタル化・DX","ネットワーク"],
 "総務課":["文書管理","法務・例規","行政財産","契約・入札","庶務"],"新庁舎建設事務局":["新庁舎整備","工事・契約","施設計画"],"人事課":["人事・給与","服務・労務","職員研修","福利厚生"],"税務課":["市民税","固定資産税","軽自動車税","税証明","収納・滞納整理"],
 "こども家庭課":["児童手当","子育て支援","母子保健","児童福祉・相談"],"保育幼稚園課":["保育利用","保育施設","入園・認定","幼児教育"],"保健センター":["健康増進","予防接種","健診","母子保健"],
 "福祉課":["生活保護","障がい福祉","福祉相談","地域福祉"],"高齢福祉課":["介護保険","高齢者福祉","地域包括支援","認知症支援"],"保険年金課":["国民健康保険","後期高齢者医療","国民年金","給付・資格"],"市民課":["戸籍","住民基本台帳","住民票・証明","マイナンバーカード","窓口対応"],
 "商工観光課":["商工業振興","観光振興","事業者支援","イベント"],"農林課":["農業振興","林業","鳥獣対策","農地・森林"],"企業誘致課":["企業誘致","立地支援","産業振興"],"陶磁器意匠研究所":["陶磁器技術","デザイン","人材育成"],"農業委員会事務局":["農地法","農地転用","農業委員会"],
 "環境課":["環境保全","公害対策","廃棄物","脱炭素"],"文化スポーツ課":["文化振興","スポーツ振興","施設管理","イベント"],"くらし人権課":["人権・男女共同参画","市民相談","消費生活","多文化共生"],"清掃事務所":["ごみ収集","廃棄物処理","安全管理"],
 "都市政策課":["都市計画","公共交通","まちづくり"],"開発指導課":["開発許可","宅地造成","土地利用"],"建築住宅課":["建築確認","市営住宅","空家対策","公共建築"],"緑化公園課":["公園管理","緑化","遊具・施設点検"],
 "道路河川課":["道路維持","河川管理","通行規制","土木工事"],"用地課":["用地取得","補償","境界確認"],"上下水道総務課":["水道料金","経営・財務","上下水道事業"],"上下水道工務課":["上下水道管路","工事・維持管理","漏水対応"],"上下水道施設課":["浄水・配水施設","下水処理施設","施設点検"],"三の倉センター":["施設運転","維持管理","安全管理"],"大畑センター":["施設運転","維持管理","安全管理"],"月見センター":["施設運転","維持管理","安全管理"],
 "教育総務課":["教育行政","学校施設","教育予算"],"教育推進課":["学校教育","教育施策","教職員支援"],"教育相談室":["教育相談","不登校支援","保護者対応"],"教育研究所":["教育研究","教員研修","授業改善"],"食育推進課":["食育","学校給食","衛生管理"],"食育センター":["給食調理","衛生管理","食物アレルギー"],"文化財保護センター":["文化財保護","埋蔵文化財","資料管理"],"市立小学校":["学校事務","教育活動","安全管理"],"市立中学校":["学校事務","教育活動","安全管理"],"公立幼稚園":["幼児教育","安全管理","保護者対応"],"公立保育園":["保育","安全管理","保護者対応"],
 "消防課":["消防総務","警防","救急","消防団","庶務・資器材管理","安全管理"],"予防課":["火災予防","立入検査","危険物","消防用設備","火災調査"],"南消防署":["警防","救急","予防","火災調査","庶務","防災"],"北消防署":["警防","救急","予防","火災調査","庶務","防災"],"笠原消防署":["警防","救急","予防","火災調査","庶務","防災"],
 "会計課":["出納","支出審査","会計事務"],"議会事務局":["議会運営","議事録","議会資料"],"選挙管理委員会事務局":["選挙事務","選挙人名簿","投開票事務"],"監査委員事務局":["行政監査","財務監査","決算審査"],"公平委員会事務局":["公平委員会事務","職員の勤務条件","不服申立て"],"固定資産評価審査委員会事務局":["固定資産評価審査","審査申出","事務手続"]
};
const TOPICS={
 "救急":["傷病者の観察と緊急度判断","救急活動記録の標準化","感染対策と資器材管理"],
 "警防":["消防活動の安全管理","訓練と活動検証","資器材点検と管理"],
 "予防":["立入検査の基本","火災予防条例の確認","防火管理制度の基礎"],
 "火災調査":["火災調査の基本と記録区分","実況見分・質問調書の整理","調査資料の根拠と記録管理"],
 "戸籍":["戸籍事務の基本","本人確認と交付時の注意点","窓口での説明と個人情報保護"],
 "市民税":["市民税の仕組みと課税事務","申告受付における確認事項","税務窓口での制度説明"],
 "防災計画":["地域防災計画の基本","災害時の役割分担","避難情報と住民対応"],
 "生活保護":["生活保護制度の基本","相談受付と手続","個人情報保護と記録"]
};
const DEFAULT={division:"",section:"",divisionCustom:"",sectionCustom:"",task:"",role:"一般職員",level:"経験者",purpose:"定期教養",topic:"",duration:"15分",sources:["citylaw","city","national","pref"],styles:["文章","イラスト"],auto:false,detail:"標準",formats:["教養テキスト","理解度確認テスト"],output:"Word",paper:"A4縦",color:"カラー",questionCount:"5問",extra:"",links:"",step:0,max:1};
let state={...DEFAULT},attached=[],publicText="",notice="";
try{const saved=JSON.parse(localStorage.getItem(KEY)||"null");if(saved&&typeof saved==="object"){state={...DEFAULT,...saved,step:0};for(const k of ["sources","styles","formats"])if(!Array.isArray(state[k]))state[k]=DEFAULT[k];state.max=Math.min(5,Math.max(1,Number(state.max)||1))}}catch{}
function save(){try{const safe={...state,step:0};delete safe.links;delete safe.extra;localStorage.setItem(KEY,JSON.stringify(safe))}catch{}}
function divName(){return state.division==="その他の所属"?state.divisionCustom:state.division}
function secName(){return state.section==="その他（手入力）"?state.sectionCustom:state.section}
function opts(values,current,placeholder="選択してください"){return (placeholder?'<option value="">'+H(placeholder)+'</option>':"")+values.map(v=>'<option value="'+H(v)+'" '+(v===current?"selected":"")+'>'+H(v)+'</option>').join("")}
function field(label,html,help="",required=false){return '<div class="field"><div class="label">'+H(label)+(required?'<span class="req">必須</span>':"")+'</div>'+html+(help?'<p class="helptext">'+H(help)+'</p>':"")+'</div>'}
function sel(id,values,current,ph="選択してください"){return '<select id="'+id+'" aria-label="'+H(LABELS[id]||id)+'">'+opts(values,current,ph)+'</select>'}
function input(id,current,ph){return '<input type="text" id="'+id+'" aria-label="'+H(LABELS[id]||id)+'" maxlength="160" value="'+H(current)+'" placeholder="'+H(ph)+'">'}
function textarea(id,current,ph,rows=3){return '<textarea id="'+id+'" aria-label="'+H(LABELS[id]||id)+'" rows="'+rows+'" placeholder="'+H(ph)+'">'+H(current)+'</textarea>'}
function choices(items, key, radio=false, disabled=false, one=false){return '<div class="choices '+(one?"one-col":"")+'">'+items.map(([v,name,desc])=>'<label class="choice"><input type="'+(radio?"radio":"checkbox")+'" name="'+key+'" value="'+H(v)+'" '+((radio?state[key]===v:state[key].includes(v))?"checked":"")+' '+(disabled?"disabled":"")+'><span><strong>'+H(name)+'</strong>'+(desc?'<small>'+H(desc)+'</small>':"")+'</span></label>').join("")+'</div>'}
function sourceList(){return '<div class="source-list">'+SOURCES.filter(s=>s.url).map(s=>'<div class="source-entry"><a href="'+s.url+'" target="_blank" rel="noopener noreferrer">'+H(s.link)+'</a><span>'+H(s.desc)+'</span></div>').join("")+'<div class="source-entry"><a href="https://www.city.tajimi.lg.jp/shisei/jorei_kisoku_seido/1008046.html" target="_blank" rel="noopener noreferrer">多治見市 例規集の案内ページ</a><span>公開資料の更新日・改正状況は原文を確認してください。</span></div></div>'}
function showModal(type){$("modalContent").innerHTML=type==="sources"?'<h2>公式参照先</h2>'+sourceList():'<h2>使い方</h2><ol><li>部・課・担当業務を選択する。</li><li>教養テーマ、時間、対象者を決める。</li><li>参考にする公式資料と表現方法を選択する。</li><li>作成したい教材と出力形式を選ぶ。</li><li>専用指示文をコピーし、ChatGPTに貼り付けて送信する。必要な資料は利用許可を確認してからChatGPT側で添付する。</li></ol><div class="note">アプリ内では設定と指示文作成を行います。資料の検索・教材生成・イラスト生成・Word等への出力はChatGPTで行います。所属内での利用前に、根拠資料と内容を職員が確認してください。</div>';$("modal").showModal()}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>$("toast").classList.remove("show"),3200)}
function home(){state.step=0;notice="";render()}
function go(n){notice="";state.step=n;save();render();window.scrollTo({top:0,behavior:"instant"});$("app").focus({preventScroll:true})}
function reset(){if(!confirm("現在の設定を初期化しますか？"))return;state={...DEFAULT,sources:[...DEFAULT.sources],styles:[...DEFAULT.styles],formats:[...DEFAULT.formats]};attached=[];publicText="";save();go(1)}
function taskSuggestions(){return TASKS[state.section]||["一般事務","窓口・相談対応","文書・記録管理","担当業務の基礎","施設・資器材管理"]}
function themeSuggestions(){const t=state.task.trim()||secName()||"担当業務";return TOPICS[t]||[t+"の基本と関連法令",t+"の業務手順と確認事項",t+"の事例検討・よくある間違い",t+"の引継ぎと実務チェック"]}
function renderHome(){return '<div class="home-layout"><section class="hero"><img src="icon.png" alt="美濃焼をイメージした陶器調アカデミーアイコン"><h1>TAJIMI AI ACADEMY</h1><p class="subtitle">多治見市AI業務教養アカデミー</p><div class="slogan">一人ひとりの学びを、組織の力へ。</div><p class="desc">担当業務に合わせた教養資料を、AIで作成する。<br>多治見市の条例・規則を確認し、職員の学びを支援します。</p><div class="actions"><button class="button" id="start">'+(state.division?"前回の設定から作成":"教養資料を作成する")+'</button>'+(state.division?'<button class="button secondary" id="new">新しく作成</button>':'<button class="button secondary" id="helpHome">使い方</button>')+'</div></section><aside class="home-side"><section class="panel"><h2>教養資料作成の流れ</h2>'+STEPS.map((s,i)=>'<div class="flow-item"><span class="number">'+(i+1)+'</span><span><strong>'+s+'</strong><small>'+DETAILS[i]+'</small></span></div>').join("")+'</section><section class="panel"><h2>公式参照先</h2><div class="source-inline"><a target="_blank" rel="noopener noreferrer" href="'+SOURCES[0].url+'">多治見市 例規集・要綱集</a><a target="_blank" rel="noopener noreferrer" href="'+SOURCES[1].url+'">多治見市公式ホームページ</a><a target="_blank" rel="noopener noreferrer" href="'+SOURCES[2].url+'">e-Gov法令検索</a><button class="button secondary small" id="allSources">参照先の一覧</button></div><p class="home-notice">資料作成はChatGPTで行います。個人情報・機密情報は入力しないでください。</p></section></aside></div>'}
function summary(){const pairs=[["所属",[divName(),secName()].filter(Boolean).join(" / ")||"未選択"],["担当業務",state.task||"未設定"],["対象・時間",state.level+" / "+state.duration],["テーマ",state.topic||"AIから提案"],["根拠資料",state.sources.length?state.sources.length+"件選択":"未選択"],["表現方法",state.auto?"AIおまかせ":state.styles.join("・")||"未選択"],["作成資料",state.formats.join("・")||"未選択"],["出力形式",state.output]];return '<aside class="summary" id="summary"><h2>作成条件</h2><dl>'+pairs.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+H(v)+'</dd></div>').join("")+'</dl><div class="summary-foot">設定はこの端末に保存されます。資料の本文・参照URL・添付ファイル情報は保存しません。</div></aside>'}
function rail(){return '<aside class="steprail"><h2>資料作成の設定</h2>'+STEPS.map((s,i)=>'<button class="stepbtn '+(state.step===i+1?"active":state.step>i+1?"complete":"")+'" data-step="'+(i+1)+'" '+(state.max<i+1&&state.step<i+1?"disabled":"")+' '+(state.step===i+1?'aria-current="step"':"")+'><span class="number">'+(state.step>i+1?"✓":i+1)+'</span><span>'+s+'</span></button>').join("")+'<button class="button secondary small rail-home" id="backHome">トップ画面</button></aside>'}
function section1(){const divisions=Object.keys(ORG),sections=ORG[state.division]||[];return field("部・局等",sel("division",divisions,state.division),"既存の生成AI教養アプリ Ver.2.8.5 の組織データを使用。",true)+(state.division==="その他の所属"?field("部・局等の名称",input("divisionCustom",state.divisionCustom,"所属名称を入力"),"",true):"")+field("課・室等",sel("section",[...new Set([...sections,"その他（手入力）"])],state.section),"該当する所属がない場合は手入力できます。",true)+(state.section==="その他（手入力）"?field("課・室等の名称",input("sectionCustom",state.sectionCustom,"課・室・施設等の名称"),"",true):"")+field("担当業務",input("task",state.task,"例：救急、住民票、固定資産税")+'<p class="helptext">担当業務候補（正式な係名ではなく業務例）</p><div class="chips">'+taskSuggestions().map(t=>'<button type="button" class="chip" data-task="'+H(t)+'">'+H(t)+'</button>').join("")+'</div>',"候補の選択または具体的な担当業務を入力してください。",true)+field("職位・役割",sel("role",["一般職員","係長・主任","管理職","会計年度任用職員","その他"],state.role,""))+'<div class="note">所属・担当業務の候補は確認用です。実際の所属名称・分掌に合わせて設定してください。</div>'}
function section2(){return field("教養対象者",choices(["新人・異動直後","経験者","管理職","全職員・混合"].map(v=>[v,v,""]),"level",true))+field("教養目的",sel("purpose",["定期教養","新人教育","人事異動","業務引継ぎ","専門知識向上","法令改正対応","事故・事例検証","職場全体の知識標準化"],state.purpose,""))+field("教養テーマ",textarea("topic",state.topic,"空欄の場合は、現在の担当業務から候補を提案させます。",3)+'<div class="chips">'+themeSuggestions().map(t=>'<button class="chip" type="button" data-topic="'+H(t)+'">'+H(t)+'</button>').join("")+'</div>',"具体的な業務や課題を入力しても、AIに候補の提案を依頼しても構いません。")+field("教養時間",choices(["5分","10分","15分","30分","45分","60分","90分"].map(v=>[v,v,""]),"duration",true))+field("追加の希望",textarea("extra",state.extra,"例：初心者でもわかるように、講義と演習を半分ずつ",2)) }
function section3(){return field("検索・確認する根拠資料",choices(SOURCES.map(s=>[s.id,s.name,s.desc]),"sources",false,false,true),"教材作成前のインターネット検索と公式・専門資料の原文確認を必須とします。選択した資料を優先します。",true)+field("公式文書へのリンク（任意）",textarea("links",state.links,"参考となる公開URLを1行ずつ入力",3))+'<button id="showSources" class="button secondary">公式参照先を確認する</button>'+field("公開資料の抜粋（任意）",textarea("publicText",publicText,"公開済み又はAIでの利用許可がある資料のみ貼り付け",4),"この欄の内容はChatGPTへ引き継ぐ指示文に含まれます。")+field("参考ファイルの指定（任意）",'<div class="filebox"><input type="file" id="files" multiple accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.md,.csv,.png,.jpg,.jpeg"><p id="attachedLabel">'+(attached.length?H(attached.join("、")):"ファイル未指定")+'</p><p>ファイルの内容はこのアプリでは読み取りません。選択したファイル名を指示文に記載します。必要なファイルはChatGPTに別途添付してください。</p>'+(attached.length?'<button id="clearFiles" class="button secondary small">ファイル指定解除</button>':"")+'</div>')+'<div class="note">個人情報、機密情報、未公開情報は入力・添付しないでください。例規集に未反映の改正がある可能性もあるため、施行日と担当課の確認を行うよう指示します。</div>'}
function section4(){return field("表現方法（複数選択）",'<div class="choice-actions"><button id="allStyles" class="button secondary small">すべて選択</button><button id="noStyles" class="button secondary small">選択解除</button><output>'+ (state.auto?"自動選択":state.styles.length+"項目選択中")+'</output></div>'+choices(STYLES.map(s=>[s[0],s[0],s[1]]),"styles",false,state.auto)+'<label class="choice"><input id="auto" type="checkbox" '+(state.auto?"checked":"")+'><span><strong>AIおまかせ</strong><small>教材に合う表現を自動的に選ぶ</small></span></label>',"文章のみ、または必要なイラスト・図表などを自由に組み合わせられます。",true)+field("説明の詳しさ",choices(["簡潔","標準","詳細"].map(v=>[v,v,""]),"detail",true))+'<div class="note notice-blue">イラスト・図解・写真・グラフは、作成前に信頼できる資料で確認し、作成後も実際の完成画像を照合するよう指示します。心電図などの専門図は正確な資料・データに基づいて作成し、確認できない図は掲載しません。</div>'}
function section5(){return field("作成する資料（複数選択）",choices(FORMATS.map(f=>[f[0],f[0],f[1]]),"formats"),"",true)+(state.formats.includes("理解度確認テスト")?field("確認テストの問題数",sel("questionCount",["3問","5問","10問","15問","20問"],state.questionCount,"")):"")+field("出力形式",choices([["Word","Word","編集できる文書"],["PDF","PDF","印刷・配布に適した形式"],["PowerPoint","PowerPoint","研修用スライド"],["画面表示","画面表示","ChatGPT内で閲覧"]],"output",true))+field("用紙・方向",choices(["A4縦","A4横","16:9（スライド）","指定なし"].map(v=>[v,v,""]),"paper",true))+field("印刷・色",choices(["カラー","白黒"].map(v=>[v,v,""]),"color",true))+'<div class="note">教養資料は原案として作成します。公務に使用する前に、条例・規程・法令・業務手順が最新か、担当職員が確認してください。</div>'}
function generatePrompt(){const chosen=SOURCES.filter(s=>state.sources.includes(s.id));const refs=chosen.map(s=>"- "+s.name+(s.url?"： "+s.url:"")).join("\n");const outputMap={"Word":"編集可能な .docx ファイル","PDF":"印刷用 .pdf ファイル","PowerPoint":"編集可能な .pptx ファイル","画面表示":"チャット画面上の読みやすい教材"};return `あなたは「TAJIMI AI ACADEMY（多治見市AI業務教養アカデミー）」の教材作成支援AIです。生成AIそのものの操作教養ではなく、多治見市職員が担当する業務の知識・判断・実務を学ぶ教材を作成してください。

【教養条件】
所属：${divName()}／${secName()}
担当業務：${state.task}
職位・役割：${state.role}
教養対象者：${state.level}
目的：${state.purpose}
テーマ：${state.topic.trim()||"担当業務に合った教養テーマを3～5件提案し、その中から最も適切なものを推奨。選択確認後、教材を作成。"}
教養時間：${state.duration}
説明の詳しさ：${state.detail}
追加の希望：${state.extra.trim()||"特になし"}

【根拠資料の確認】
${refs||"公式情報の確認を優先。"}
教養資料を作成する前に必ずインターネットで実際に検索し、担当業務とテーマに関連する公式情報・専門機関の資料を閲覧してください。検索結果の見出しやAIの記憶だけで判断せず、原文まで確認します。指定された情報源を優先し、必要な場合は所管官庁、自治体、専門学会、公的機関、正式な規程・ガイドライン等の信頼性の高い資料も調べてください。重要な事実・数値・手順・判断基準は、可能な限り独立した複数の信頼できる資料と照合し、相違点・適用条件・更新日を確認してください。唯一の正式原典が根拠となる場合はその旨を示します。ネット検索・原文確認が利用できない場合は、確認したふりをせず、未検証の教養資料を完成済みとしないでください。多治見市例規集・要綱集を選択した場合は、市独自の条例、規則、規程、要綱、訓令、関連する公開資料を確認し、適用対象・条項・施行日・改正状況を確認してください。市公式案内ページにある例規集へのリンクも必要に応じて利用してください。
多治見市の制度と国・県の一般制度を混同しないこと。根拠資料は正式名称、条番号、根拠となる内容、実務との関係、URL、確認日を示し、引用とAIの説明を明確に区別。改正日・施行日を確認できない場合は「未確認」と明記する。資料へアクセスできない場合は、確認したふりをせず、必要な資料名・検索方法・担当課確認事項を示すこと。非公開資料は提供されたものだけを使い、ないものを推測しないこと。

追加参考URL：
${state.links.trim()||"なし"}

参考資料の抜粋：
${publicText.trim()||"なし"}

添付予定ファイル：
${attached.length?attached.join("、")+"（ファイル本体が添付されていなければ内容を推測せず、必要に応じて添付を依頼すること）":"なし"}

【教材の表現】
${state.auto?"テーマ・対象者・用途に適した表現を自動選択する。":state.styles.join("、")+" のみを選択。文章のみを指定した場合は、図・画像・写真を追加しない。"}
必要な箇所に適切な表現を使い、読みやすくする。イラストは担当業務とテーマに一致するものを用い、生成機能が使える場合は実際に作成して教材に組み込む。写真は出典・利用許諾が確認できるもののみ使用し、実写真・AI生成の違いを明示。図解・フローチャートは確認済みの手順を表現し、グラフは確認済みのデータ・単位・出典を表示する。利用できない画像生成機能や未取得画像については、完成したと偽らず必要な制約を説明する。

【イラスト・図解・画像の正確性チェック（必須）】
画像や図表を採用する場合だけ実施する。文章のみの指定は厳守する。
1. 生成前：インターネットで主題の公式・専門資料と信頼できる参考図を検索・閲覧し、形状、構造、部位、配置、方向、色の意味、動作、手順、表示名称、数値・単位・スケール等、図に描くべき要素を特定する。比較・確認用の根拠URLと確認日を記録し、不明な部分は想像で補わない。参考図は学習・照合に用い、無断転載や既存の保護された図の複製を避ける。
2. 作成：確認済みの事実と資料に基づいて、教養内容の理解を助けるオリジナルのイラスト・図解を作成する。実在する制度、物品、設備、操作、人体、波形等を自由な想像で創作しない。正確性を優先し、見栄えのために構造、位置、手順、形状、数値を変更しない。実物写真が必要なら利用許諾・出典を確認したものを使用する。
3. 専門図（医療・救急・消防・技術・安全・統計等）：心電図、人体解剖、機器構造、活動手順、数値グラフ等は一般的な画像生成AI任せにしない。正確な公開資料（利用可能なもの）、提供された記録・データ、検証可能な数値や図形に基づく精密な作図を優先する。たとえば心電図では、該当する波形の特徴、誘導、記録条件、時間・振幅、波・区間のラベル、リズムや波形の規則性等を専門機関の資料と照合し、図と説明の対応を確認する。模式図を作る場合は「模式図・実測心電図ではない」と明記し、診断用と誤認させない。根拠が不十分な波形や精密図は掲載せず、確認済みの資料への参照または文章説明に切り替える。
4. 生成後：生成に使った指示文だけではなく、実際の完成画像を目視・内容確認し、参照資料、本文、図のラベル、数値・単位、方向、手順、波形や形状との一致を照合する。完成したWord・PDF・PowerPoint等に組み込んだ状態でも、図・本文・キャプションの整合性、誤字、切れ、重なりを確認する。誤りや不整合があれば再作成・修正して再確認し、確認できるまで教材に採用しない。画像を確認する機能が使えない場合は、確認済みと記載しない。
5. 出典・確認結果：各図の説明に根拠資料名・URL・確認日、AI生成図／模式図／実写真等の区分を示す。教材末尾に「根拠確認・図の確認結果」を簡潔に記載し、確認できた項目と未確認項目を区別する。確認済みの項目だけを確定的に説明し、専門的な図・安全に関する内容は担当者・有資格者等による最終確認が必要と明記する。

【作成する教材】
${state.formats.map(v=>"- "+v).join("\n")}
${state.formats.includes("理解度確認テスト")?"確認テストは"+state.questionCount+"。問題、正答、根拠に基づく解説を分ける。\n":""}出力形式：${outputMap[state.output]||state.output}
用紙・方向：${state.paper}／${state.color}
指定形式で実際にファイルを作成できる場合は生成してダウンロードできるようにし、作成不能なら理由と代替形式を提示する。研修スライドを選び、出力がWordの場合はスライド構成・各ページの内容をWordに整理するなど、選択された形式に合わせる。

【作成手順と品質基準】
1. 学習目標、対象、テーマ、全体構成と教養時間配分を示す。
2. 必ずインターネットで調べ、関連する公式・専門資料を原文で確認・照合し、採用する根拠と未確認事項を整理する。
3. 選択された教材を全て作成し、実務に即したわかりやすい説明、必要に応じた演習・事例、学習まとめを入れる。選択されていない資料を勝手に追加しない。
4. 参照資料・URL・確認日・根拠条項と、担当職員による要確認事項を明示する。
5. 教材が公式文書や承認済みマニュアルであるかのように表示しない。医療・消防・安全・法令に関する最終判断は所管の正式手順と有資格者・責任者の確認を必要とする。住民、職員、傷病者等の個人情報、機微情報・未公開情報は扱わない。架空事例はその旨を明示する。
6. 指定された教養時間に収まる分量に調整する。本文の事実確認、図の生成前・生成後の照合、出力ファイルの確認を完了し、確認できない内容や図はそのまま採用しない。確認した根拠・確認状況を明記する。
`;}
function result(){return '<div class="result-intro"><div class="check">✓</div><div><strong>教養資料の作成条件がまとまりました。</strong><p class="helptext">専用指示文をChatGPTに渡すと、ネット検索・根拠確認・教材作成と図の検証に進めます。</p></div></div><div class="note notice-blue">①「指示文をコピー」 ②「ChatGPTを開く」 ③新しいチャットに貼り付けて送信してください。必要な参考ファイルは利用許可を確認して別途添付します。</div>'+field("専用指示文",'<textarea class="text-block" id="prompt" rows="12" readonly aria-label="専用指示文">'+H(generatePrompt())+'</textarea>')+'<div class="result-actions"><button class="button primary-wide" id="copy">指示文をコピー</button><a class="button gold primary-wide" href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer" id="chat">ChatGPTを開く</a><button class="button secondary" id="download">指示文を保存（TXT）</button><button class="button secondary" id="edit">作成条件を編集</button></div><div class="note">この画面で作成されたのは教材の指示文です。教材そのもの・自動検索結果・イラストは、まだ生成されていません。</div>'}
const HEADS=["","所属・担当業務","教養条件","根拠資料・情報収集","資料の表現方法","作成する資料","ChatGPTで教養資料を作成"];
const DESCS=["","多治見市の組織区分に合わせて、教養する担当業務を特定します。","学ぶ人と目的に合わせて、教材の範囲を決めます。","多治見市独自の条例・規則をはじめ、公式資料を選択します。","必要な表現方法を複数選択できます。","用途に合う教材と出力形式を選んでください。","設定に合わせた指示文を生成しました。"];
function render(){const app=$("app");if(!state.step){app.innerHTML=renderHome();$("start").onclick=()=>go(1);if($("new"))$("new").onclick=reset;if($("helpHome"))$("helpHome").onclick=()=>showModal("help");$("allSources").onclick=()=>showModal("sources");return}
 const n=state.step;app.innerHTML='<div class="wizard-layout">'+rail()+'<section class="sheet"><div class="sheet-top"><div class="stage-label"><span>'+(n===6?"設定完了":"STEP "+String(n).padStart(2,"0"))+'</span><span>'+Math.min(n,5)+' / 5</span></div><div class="progress" role="progressbar" aria-valuenow="'+Math.min(n,5)+'" aria-valuemin="0" aria-valuemax="5"><span style="width:'+Math.min(n,5)*20+'%"></span></div><h1>'+HEADS[n]+'</h1><p>'+DESCS[n]+'</p></div><div class="fields">'+[null,section1,section2,section3,section4,section5,result][n]()+'<div class="error" id="error" role="alert">'+H(notice)+'</div></div><div class="sheet-bottom"><button class="button secondary" id="prev">'+(n===1?"トップ画面":"戻る")+'</button>'+(n===6?'<button class="button secondary" id="finishHome">トップ画面に戻る</button>':'<button class="button" id="next">'+(n===5?"専用指示文を作成":"次へ")+'</button>')+'</div></section>'+summary()+'</div>';
 bind()
}
function refreshSummary(){const el=$("summary");if(el)el.outerHTML=summary();save()}
function validation(n){if(n===1){if(!state.division||!state.section)return "所属の部・課を選択してください。";if(!divName().trim()||!secName().trim())return "所属名称を入力してください。";if(!state.task.trim())return "担当業務を選択または入力してください。"}if(n===3&&!state.sources.length)return "根拠資料を1件以上選択してください。";if(n===4&&!state.auto&&!state.styles.length)return "表現方法を1つ以上選択してください。";if(n===5&&!state.formats.length)return "資料を1つ以上選択してください。";return ""}
function navigate(n){if(n>state.step){for(let k=1;k<n;k++){const err=validation(k);if(err){if(k!==state.step){go(k)}notice=err;$("error").textContent=err;return}}}state.max=Math.min(5,Math.max(state.max,n));go(n)}
function bind(){const n=state.step;document.querySelectorAll("[data-step]").forEach(el=>el.onclick=()=>navigate(+el.dataset.step));$("backHome")?.addEventListener("click",home);$("prev").onclick=()=>n===1?home():go(n-1);$("next")?.addEventListener("click",()=>navigate(n+1));$("finishHome")?.addEventListener("click",home);
 for(const id of ["division","section"]){$(id)?.addEventListener("change",e=>{state[id]=e.target.value;if(id==="division"){state.section="";state.divisionCustom="";}state.sectionCustom="";state.task="";save();render()})}
 for(const id of ["divisionCustom","sectionCustom","task","role","purpose","topic","extra","links","questionCount"]){$(id)?.addEventListener("input",e=>{state[id]=e.target.value;refreshSummary();if($("error"))$("error").textContent=""})}
 document.querySelectorAll("[data-task]").forEach(el=>el.onclick=()=>{state.task=el.dataset.task;$("task").value=state.task;refreshSummary()});document.querySelectorAll("[data-topic]").forEach(el=>el.onclick=()=>{state.topic=el.dataset.topic;$("topic").value=state.topic;refreshSummary()});
 document.querySelectorAll("input[name]").forEach(el=>el.onchange=e=>{let {name,value,checked,type}=e.target;if(type==="radio"){state[name]=value;refreshSummary()}else{state[name]=checked?[...new Set([...state[name],value])]:state[name].filter(v=>v!==value);save();render()}});
 $("publicText")?.addEventListener("input",e=>publicText=e.target.value);$("files")?.addEventListener("change",e=>{attached=Array.from(e.target.files).map(f=>f.name);if(attached.length&&!state.sources.includes("attach"))state.sources.push("attach");render()});$("clearFiles")?.addEventListener("click",()=>{attached=[];render()});$("showSources")?.addEventListener("click",()=>showModal("sources"));
 $("auto")?.addEventListener("change",e=>{state.auto=e.target.checked;save();render()});$("allStyles")?.addEventListener("click",()=>{state.auto=false;state.styles=STYLES.map(s=>s[0]);save();render()});$("noStyles")?.addEventListener("click",()=>{state.auto=false;state.styles=[];save();render()});
 $("edit")?.addEventListener("click",()=>go(1));$("copy")?.addEventListener("click",async()=>{const txt=$("prompt").value;try{await navigator.clipboard.writeText(txt);toast("コピーしました。ChatGPTへ貼り付けてください。")}catch{const el=$("prompt");el.focus();el.select();try{if(!document.execCommand("copy"))throw Error();toast("コピーしました。")}catch{toast("指示文を選択しました。手動でコピーしてください。")}}});$("download")?.addEventListener("click",()=>{const b=new Blob([$("prompt").value],{type:"text/plain;charset=utf-8"});const u=URL.createObjectURL(b);const a=document.createElement("a");a.download="TAJIMI_AI_ACADEMY_教養資料作成指示文.txt";a.href=u;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)});
}
$("home").onclick=home;$("navSources").onclick=()=>showModal("sources");$("navHelp").onclick=()=>showModal("help");$("closeModal").onclick=()=>$("modal").close();render();
