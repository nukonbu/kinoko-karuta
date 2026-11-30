// きのこ同定カルタ データ
// edibility: "edible" 食用 / "poison" 毒 / "caution" 要注意
// regions: 分布の目安（地方単位）。図鑑など一般的な分布表記に基づく目安で、
//          実際の発生は環境・年によって変わります。
// img / author / license / source は写真ごとに後から入ります（CC0 / CC BY / CC BY-SA のみ使用）。

const REGIONS = ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"];

// 都道府県 → 地方（フィルター用）
const PREFECTURE_REGION = {
  "北海道": "北海道",
  "青森県": "東北", "岩手県": "東北", "宮城県": "東北", "秋田県": "東北", "山形県": "東北", "福島県": "東北",
  "茨城県": "関東", "栃木県": "関東", "群馬県": "関東", "埼玉県": "関東", "千葉県": "関東", "東京都": "関東", "神奈川県": "関東",
  "新潟県": "中部", "富山県": "中部", "石川県": "中部", "福井県": "中部", "山梨県": "中部", "長野県": "中部", "岐阜県": "中部", "静岡県": "中部", "愛知県": "中部",
  "三重県": "近畿", "滋賀県": "近畿", "京都府": "近畿", "大阪府": "近畿", "兵庫県": "近畿", "奈良県": "近畿", "和歌山県": "近畿",
  "鳥取県": "中国", "島根県": "中国", "岡山県": "中国", "広島県": "中国", "山口県": "中国",
  "徳島県": "四国", "香川県": "四国", "愛媛県": "四国", "高知県": "四国",
  "福岡県": "九州", "佐賀県": "九州", "長崎県": "九州", "熊本県": "九州", "大分県": "九州", "宮崎県": "九州", "鹿児島県": "九州", "沖縄県": "九州"
};

const MUSHROOMS = [
  {
    id: "shiitake", name: "シイタケ", scientific: "Lentinula edodes",
    edibility: "edible", season: "春・秋（栽培は通年）", habitat: "シイ・カシ・クヌギなどの枯れ木、ほだ木",
    features: "傘は茶褐色で、白っぽい綿毛状の模様が出る。ひだは白くて細かい。軸は太くてしっかりしている。",
    clue: "茶色い傘に白い綿毛、枯れ木に育つ味の王様",
    yomi: "傘は茶褐色で白っぽい綿毛状の模様が出て、ひだは白くて細かい。シイ・カシ・クヌギなどの枯れ木や、ほだ木に生える。うま味の強さから、味の王様と呼ばれている。",
    lookalike: "ツキヨタケ（毒）と間違えないこと。ツキヨタケはひだが暗闇で光り、軸の根元に黒いシミがある。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/shiitake.jpg", author: "frankenstoen", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Shiitakegrowing.jpg"
  },
  {
    id: "maitake", name: "マイタケ", scientific: "Grifola frondosa",
    edibility: "edible", season: "秋", habitat: "ミズナラ・シイなどの大木の根元",
    features: "灰褐色の小さな傘が何十枚も重なって、大きな株になる。傘の裏は白い管孔。見つけると踊るほど嬉しい、という名の由来がある。",
    clue: "大木の根元に灰色の花束、見つければ踊る",
    yomi: "灰褐色の小さな傘が何十枚も重なって大きな株になり、傘の裏は白い管孔。ミズナラ・シイなどの大木の根元に生える。見つけると嬉しくて踊る、という名前の由来で知られている。",
    lookalike: "よく似た毒キノコは少ないが、古くなったものは食あたりする。",
    regions: ["北海道", "東北", "関東", "中部", "近畿"],
    img: "images/maitake.jpg", author: "Therewillbesixmushrooms", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Maitake.jpg"
  },
  {
    id: "enokitake", name: "エノキタケ", scientific: "Flammulina velutipes",
    edibility: "edible", season: "晩秋〜春（寒い時期）", habitat: "エノキ・ヤナギ・ポプラなどの枯れ木",
    features: "野生のものは傘が茶色くて大きく開く。軸の根元が黒っぽいビロード状。市販の白くて細い姿とは別物に見える。寒さに強く、雪の中でも出る。",
    clue: "雪の中でも出る茶色い傘、根元は黒いビロード",
    yomi: "野生のものは傘が茶色くて大きく開き、軸の根元が黒っぽいビロード状。エノキ・ヤナギなどの枯れ木に、晩秋から春の寒い時期に生える。雪の中でも出ることから、ユキノシタの別名で知られている。",
    lookalike: "猛毒のドクササコや、ヒメアジロガサ（毒）と生える場所が重なる。枯れ木のキノコは一つずつ確かめること。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/enokitake.jpg", author: "Archenzo", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Flammulina_velutipes.JPG"
  },
  {
    id: "nameko", name: "ナメコ", scientific: "Pholiota microspora",
    edibility: "edible", season: "秋〜初冬", habitat: "ブナ・ナラなどの枯れ木・切り株",
    features: "傘も軸も強いぬめりに覆われ、傘は茶色でつやがある。幼菌の時は傘に白い膜の名残が付く。東北の山の秋の味覚。",
    clue: "つやつやのぬめり傘、ブナの枯れ木の秋の味",
    yomi: "傘も軸も強いぬめりに覆われ、傘は茶色でつやがある。ブナ・ナラなどの枯れ木や切り株に生える。東北の山の秋の味覚と呼ばれている。",
    lookalike: "ニガクリタケ（毒）はぬめりがなく苦い。枯れ木に群生する茶色いキノコは要注意。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国"],
    img: "images/nameko.jpg", author: "Qwert1234", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Pholiota_microspora_2.JPG"
  },
  {
    id: "hiratake", name: "ヒラタケ", scientific: "Pleurotus ostreatus",
    edibility: "edible", season: "晩秋〜春", habitat: "広葉樹の枯れ木・弱った木",
    features: "灰色〜青灰色の傘が、棚のように重なって出る。ひだは軸に長く垂れる。軸は短く、端に寄って付く。",
    clue: "枯れ木に重なる灰色の棚、ひだは軸へ流れ落ちる",
    yomi: "灰色から青灰色の傘が棚のように重なって出て、ひだは軸に長く垂れ下がる。広葉樹の枯れ木や弱った木に生える。店先ではシメジの名で売られることも多いキノコとして知られている。",
    lookalike: "ツキヨタケ（毒）は色が似ることがあるが、ひだが光ることと、肉に黒いシミがあることで見分ける。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/hiratake.jpg", author: "Jean-Pol GRANDMONT", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Pleurotus_ostreatus_JPG7.jpg"
  },
  {
    id: "matsutake", name: "マツタケ", scientific: "Tricholoma matsutake",
    edibility: "edible", season: "秋", habitat: "アカマツ林の地面",
    features: "傘は茶色で繊維状のささくれがあり、縁が内側に巻く。強い独特の香りが最大の特徴。軸は太く、根元に向けて少し太くなる。",
    clue: "香りで分かる秋の王、アカマツ林の地面から",
    yomi: "傘は茶色で繊維状のささくれがあり、縁が内側に巻く。何より、強い独特の香りが目印。アカマツ林の地面に生える。香りで分かる秋の王と呼ばれている。",
    lookalike: "マツタケモドキ（可食だが別種）や、ニセマツタケなど近縁種がある。香りの弱いものは疑うこと。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/matsutake.jpg", author: "Tomomarusan", license: "CC BY 2.5", source: "https://commons.wikimedia.org/wiki/File:Matsutake.jpg"
  },
  {
    id: "honshimeji", name: "ホンシメジ", scientific: "Lyophyllum shimeji",
    edibility: "edible", season: "秋", habitat: "コナラ・クヌギ・アカマツの混ざる林の地面",
    features: "傘は灰褐色で、開いても縁が少し内に巻く。肉は締まって歯切れがよく、「香りマツタケ、味シメジ」と言われる味の主役。",
    clue: "味で名高い灰色の傘、歯切れのよさが自慢",
    yomi: "傘は灰褐色で、開いても縁が少し内側に巻く。肉は締まって歯切れがよい。コナラ・クヌギ・アカマツの混ざる林の地面に生える。「香りマツタケ、味シメジ」と言われる、味の主役として知られている。",
    lookalike: "猛毒ではないがクサウラベニタケ（毒）と紛らわしい。ひだの色（ピンク味を帯びる）で見分ける。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/honshimeji.jpg", author: "Kuha455405", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Lyophyllum_shimeji.jpg"
  },
  {
    id: "kuritake", name: "クリタケ", scientific: "Hypholoma lateritium",
    edibility: "edible", season: "秋〜初冬", habitat: "広葉樹の切り株・枯れ木",
    features: "傘はレンガ色〜栗色で、縁に白い綿毛が残る。株立ちして群生する。ひだは初め白っぽく、のち紫がかった灰色になる。",
    clue: "栗色の傘が株立ちに、切り株の秋の顔",
    yomi: "傘はレンガ色から栗色で、縁に白い綿毛が残る。株立ちになって群生する。広葉樹の切り株や枯れ木に生える。切り株に出る秋の顔として知られている。",
    lookalike: "ニガクリタケ（毒）は傘が黄色味が強く、かじると非常に苦い。色味と苦味で見分ける。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/kuritake.jpg", author: "Archenzo", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:HypholomaSublateritium.jpg"
  },
  {
    id: "amitake", name: "アミタケ", scientific: "Suillus granulatus",
    edibility: "edible", season: "夏〜秋", habitat: "アカマツ・クロマツ林の地面",
    features: "傘は茶色でぬめりがあり、裏は黄色いスポンジ状（管孔）。軸に細かい粒点がある。茹でると紫色に変色するのが特徴。",
    clue: "松林の茶色い傘、茹でれば紫に染まる",
    yomi: "傘は茶色でぬめりがあり、裏は黄色いスポンジ状。茹でると紫色に変色するのが目印。アカマツ・クロマツ林の地面に生える。傘の裏が網目に見えることが、名前の由来とされている。",
    lookalike: "ドクササコ（毒）は形は違うが同じ松林に出る。イグチの仲間は毒が少ないが、管孔の色を確かめること。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国"],
    img: "images/amitake.jpg", author: "Holger Krisp", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:K%C3%B6rnchen-R%C3%B6hrling_Suillus_granulatus_1.jpg"
  },
  {
    id: "hatakeshimeji", name: "ハタケシメジ", scientific: "Lyophyllum decastes",
    edibility: "edible", season: "春と秋", habitat: "畑のあぜ、道端、庭などの地面",
    features: "傘は灰褐色で、大きな株になって群生する。畑や庭先など、人の暮らしの近くに出るのが名前の由来。肉は締まって出汁がよく出る。",
    clue: "畑のあぜに大きな株、暮らしのそばの味",
    yomi: "傘は灰褐色で、大きな株になって群生する。肉は締まって出汁がよく出る。畑のあぜや道端、庭など、人の暮らしの近くの地面に生える。畑に出ることが名前の由来で、暮らしのそばの味として知られている。",
    lookalike: "クサウラベニタケ（毒）が同じような場所に出る。ひだの色の変化（白→ピンク）を確かめる。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/hatakeshimeji.jpg", author: "Sui-setz", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Lyophyllum_decastes_071012.jpg"
  },
  {
    id: "tamagotake", name: "タマゴタケ", scientific: "Amanita caesareoides",
    edibility: "edible", season: "夏〜秋", habitat: "シイ・カシ・ブナなどの林の地面",
    features: "傘は鮮やかな赤〜オレンジで、ひだと軸は黄色。幼菌は白い卵のような殻から出てくる。美しい食用キノコだが、テングタケの仲間なので同定は慎重に。",
    clue: "卵から生まれる真っ赤な傘、黄色いひだ",
    yomi: "傘は鮮やかな赤からオレンジで、ひだと軸は黄色。幼菌は白い卵のような殻から出てくる。シイ・カシ・ブナなどの林の地面に生える。卵のような幼菌の姿が、そのまま名前になっている。",
    lookalike: "ベニテングタケ（毒）は傘に白いイボが付き、ひだは白い。ドクツルタケ（猛毒）も卵から出るが全体が白い。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/tamagotake.jpg", author: "Larissa Trievweiler Pereira", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Amanita_caesareoides_275528.jpg"
  },
  {
    id: "murasakishimeji", name: "ムラサキシメジ", scientific: "Lepista nuda",
    edibility: "edible", season: "晩秋〜初冬", habitat: "林の落ち葉の上、堆肥の近く",
    features: "全体が淡い紫色で、傘はのちに茶色味を帯びる。独特の強い香りがある。生食は厳禁で、必ず加熱する。",
    clue: "晩秋の落ち葉に淡い紫、香りの強い傘",
    yomi: "全体が淡い紫色で、独特の強い香りがある。林の落ち葉の上や、堆肥の近くに、晩秋から初冬に生える。紫の色合いが名前の由来で、晩秋の落ち葉のキノコとして知られている。",
    lookalike: "フウセンタケの仲間には毒種があり、紫色のキノコは種類が多い。香りとひだの色を確かめる。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/murasakishimeji.jpg", author: "Archenzo", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Lepista_nuda.jpg"
  },
  {
    id: "tsukiyotake", name: "ツキヨタケ", scientific: "Omphalotus japonicus",
    edibility: "poison", season: "夏〜秋", habitat: "ブナ・イタヤカエデなどの枯れ木",
    features: "傘は茶色〜紫褐色。ひだは暗闇で青白く光る。肉を裂くと根元近くに黒いシミがある。中毒事故が最も多い毒キノコの一つ。",
    clue: "闇でひだが光る傘、裂けば根元に黒いシミ",
    yomi: "傘は茶色から紫褐色。ひだは暗闇で青白く光り、肉を裂くと根元近くに黒いシミがある。ブナなどの枯れ木に生える。夜に光る姿から、月夜の名が付いたとされている。",
    lookalike: "シイタケ・ヒラタケ・ムキタケと間違えて事故になる。枯れ木の茶色いキノコは、光とシミを必ず確かめる。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/tsukiyotake.jpg", author: "あおもりくま", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Omphalotus_guepiniformis_Berk_Neda_02.jpg"
  },
  {
    id: "dokutsurutake", name: "ドクツルタケ", scientific: "Amanita virosa",
    edibility: "poison", season: "夏〜秋", habitat: "シイ・カシ・ナラなどの林の地面",
    features: "全体が真っ白で美しい。軸にツバと、根元に袋状のツボがある。一本で致死量に達する猛毒。「殺しの天使」と呼ばれる。",
    clue: "真っ白な死の天使、根元に袋を持つ猛毒",
    yomi: "全体が真っ白で美しく、軸にツバ、根元に袋状のツボがある。シイ・カシ・ナラなどの林の地面に生える。一本で致死量に達する猛毒で、殺しの天使と呼ばれている。",
    lookalike: "タマゴタケの白い幼菌や、シロオオハラタケなど白い食用菌と間違う危険。白いテングタケの仲間は絶対に食べない。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/dokutsurutake.jpg", author: "Cephas", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Amanita_virosa_UL_01.jpg"
  },
  {
    id: "tengutake", name: "テングタケ", scientific: "Amanita pantherina",
    edibility: "poison", season: "夏〜秋", habitat: "ブナ・ナラ・松などの林の地面",
    features: "傘は灰褐色で、白い小さなイボが散らばる。軸にツバ、根元にツボの名残が段になる。幻覚や意識障害を起こす毒がある。",
    clue: "灰色の傘に白いイボ、名の知れた毒の顔",
    yomi: "傘は灰褐色で、白い小さなイボが散らばる。軸にツバがあり、根元のツボの名残が段になる。ブナ・ナラ・松などの林の地面に生える。天狗の名を冠する、毒キノコの代表格として知られている。",
    lookalike: "タマゴタケモドキなど近縁の毒種も多い。テングタケの仲間は観賞だけにするのが無難。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/tengutake.jpg", author: "Holger Krisp", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Pantherpilz_Amanita_pantherina.jpg"
  },
  {
    id: "benitengutake", name: "ベニテングタケ", scientific: "Amanita muscaria",
    edibility: "poison", season: "夏〜秋", habitat: "シラカバ・ブナ・松などの林の地面",
    features: "鮮やかな赤い傘に白いイボ。絵本に出てくる毒キノコの代表。毒成分は水に溶けやすく、地方によっては塩漬けで食べる例もあるが、素人は手を出さないこと。",
    clue: "絵本の赤い傘、白いイボは毒の印",
    yomi: "鮮やかな赤い傘に白いイボが付く。シラカバ・ブナ・松などの林の地面に生える。絵本に出てくる毒キノコの姿そのものとして知られている。",
    lookalike: "タマゴタケ（食用）はひだが黄色く、傘にイボがない。色が似ても、ひだとイボで見分ける。",
    regions: ["北海道", "東北", "中部", "近畿"],
    img: "images/benitengutake.jpg", author: "Kieran Roy Powell", license: "CC BY 4.0", source: "https://commons.wikimedia.org/wiki/File:Amanita_muscaria_Aberystwyth_2023.jpg"
  },
  {
    id: "kusaura", name: "クサウラベニタケ", scientific: "Entoloma rhodopolium",
    edibility: "poison", season: "夏〜秋", habitat: "ブナ・ナラ・シイなどの林の地面",
    features: "傘は灰褐色で地味。ひだは初め白く、熟すとピンク色になる。下痢・嘔吐を起こす。中毒事故の多い毒キノコ。",
    clue: "地味な灰色、ひだは白からピンクへ変わる毒",
    yomi: "傘は灰褐色で地味な姿。ひだは初め白く、熟すとピンク色に変わる。ブナ・ナラ・シイなどの林の地面に生える。食用のシメジ類に紛れる、中毒事故の多い毒キノコとして知られている。",
    lookalike: "ホンシメジ・ハタケシメジ・ウラベニホテイシメジと間違えやすい。ひだのピンク化が決め手。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/kusaura.jpg", author: "billyd", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Entoloma_rhodopolium_947421.jpg"
  },
  {
    id: "kaentake", name: "カエンタケ", scientific: "Trichoderma cornu-damae",
    edibility: "poison", season: "夏〜秋", habitat: "ナラ・コナラなどの枯れ木の根元、地面",
    features: "燃える炎のような真っ赤な、棒状・サンゴ状の姿。触るだけでも皮膚が炎症を起こすことがある猛毒。食べれば少量でも致死的。",
    clue: "炎のような赤い棒、触ってもいけない猛毒",
    yomi: "燃える炎のような真っ赤な、棒状やサンゴ状の姿をしている。ナラ・コナラなどの枯れ木の根元や地面に出る。触るだけでも皮膚が炎症を起こすことがある、火炎の名の通りの猛毒として知られている。",
    lookalike: "ベニナギナタタケ（無毒とされる）など赤い棒状のキノコがあるが、赤い棒状は近寄らないのが安全。",
    regions: ["東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/kaentake.jpg", author: "Kouchun", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Podostroma_cornu-damae.jpg"
  },
  {
    id: "dokusasako", name: "ドクササコ", scientific: "Paralepistopsis acromelalga",
    edibility: "poison", season: "秋", habitat: "笹やぶ、竹林、スギ林の地面",
    features: "傘は茶色で、開くと漏斗のようにくぼむ。食べると数日後に手足の先が赤く腫れて激しく痛む、恐ろしい中毒を起こす。東北・北陸に多い。",
    clue: "笹やぶの茶色い漏斗、手足を襲う遅い毒",
    yomi: "傘は茶色で、開くと漏斗のようにくぼむ。笹やぶや竹林、スギ林の地面に生える。食べると数日後に手足の先が赤く腫れて激しく痛む、東北・北陸に多い恐ろしい毒として知られている。",
    lookalike: "アカハツやチチタケなど茶色い食用菌と間違える。笹やぶの茶色いキノコは特に慎重に。",
    regions: ["北海道", "東北", "中部"],
    img: "images/dokusasako.jpg", author: "Japonica", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Clitocybe_acromelalga_99_11_2_0002.jpg"
  },
  {
    id: "nigakuritake", name: "ニガクリタケ", scientific: "Hypholoma fasciculare",
    edibility: "poison", season: "春〜秋", habitat: "針葉樹・広葉樹の切り株・枯れ木",
    features: "傘は硫黄色〜黄褐色で、株立ちに群生する。かじると強烈に苦い。ひだは初め黄色で、のち暗い緑灰色になる。",
    clue: "黄色い株立ち、かじれば強烈な苦さの毒",
    yomi: "傘は硫黄色から黄褐色で、株立ちになって群生する。かじると強烈に苦い。針葉樹や広葉樹の切り株・枯れ木に生える。苦さが名前の由来で、クリタケに紛れる毒として知られている。",
    lookalike: "クリタケ・ナメコなど枯れ木の食用菌と混生することも。黄色味の強い株立ちは避ける。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/nigakuritake.jpg", author: "Kreuzschnabel", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:2014_Hypholoma_fasciculare.jpg"
  },
  {
    id: "oowaraitake", name: "オオワライタケ", scientific: "Gymnopilus junonius",
    edibility: "poison", season: "夏〜秋", habitat: "針葉樹の切り株・埋もれ木、公園の木の根元",
    features: "傘は黄褐色で大きく、しっかりした株になる。食べると幻覚が現れて笑い出す、という中毒で知られる。苦味が強い。",
    clue: "大きな黄褐色の株、笑いの幻覚を呼ぶ毒",
    yomi: "傘は黄褐色で大きく、しっかりした株になる。苦味が強い。針葉樹の切り株や埋もれ木、公園の木の根元に出る。食べると幻覚が現れて笑い出すという中毒から、笑いの名が付いたとされている。",
    lookalike: "クリタケの仲間と間違えることがある。公園や庭の木の根元に出る大きな株は食べない。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/oowaraitake.jpg", author: "Tony Wills", license: "CC BY 2.5", source: "https://commons.wikimedia.org/wiki/File:Gymnopilus_junonius-02.jpg"
  },
  {
    id: "sugihiratake", name: "スギヒラタケ", scientific: "Pleurocybella porrigens",
    edibility: "caution", season: "秋", habitat: "スギの切り株・枯れ木",
    features: "真っ白で羽のような傘が重なって出る。昔は食用とされたが、2004年に腎臓の悪い人が脳症を起こす事故があり、今は食べないこととされている。",
    clue: "杉の木に白い羽、昔の食用・今は要注意",
    yomi: "真っ白で羽のような傘が重なって出る。スギの切り株や枯れ木に生える。昔は食用とされたが、今は食べないこととされている、要注意のキノコとして知られている。",
    lookalike: "ウスヒラタケ（食用）とよく似る。スギの木に出る白いヒラタケ型は食べないのが現在の約束。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/sugihiratake.jpg", author: "Strobilomyces", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Pleurocybella_050919low.jpg"
  },
  {
    id: "nisekurohatsu", name: "ニセクロハツ", scientific: "Russula subnigricans",
    edibility: "poison", season: "夏", habitat: "シイ・カシなどの林の地面",
    features: "傘は灰褐色で、傷つけると赤く変色し、のちにゆっくり黒くなる。横紋筋融解症という重い中毒を起こす猛毒。主に西日本に多い。",
    clue: "傷で赤く、やがて黒く染まる夏の猛毒",
    yomi: "傘は灰褐色で、傷つけると赤く変色し、のちにゆっくり黒くなる。シイ・カシなどの林の地面に、夏に生える。横紋筋融解症という重い中毒を起こす、西日本に多い猛毒として知られている。",
    lookalike: "クロハツ（同じく毒）や、アカカバイロタケなどベニタケの仲間と紛らわしい。変色の順番が手がかり。",
    regions: ["関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/nisekurohatsu.jpg", author: "中距離快速", license: "CC0", source: "https://commons.wikimedia.org/wiki/File:Russula_subnigricans.jpg"
  },
  {
    id: "dokuyamadori", name: "ドクヤマドリ", scientific: "Neoboletus venenatus",
    edibility: "poison", season: "夏〜秋", habitat: "ブナ・ミズナラなどの林の地面",
    features: "傘は黄褐色で大きく、裏の管孔は赤っぽい。肉は傷つけると青く変色する。下痢・嘔吐を起こす毒イグチ。",
    clue: "山の赤いスポンジ裏、裂けば青く染まる毒イグチ",
    yomi: "傘は黄褐色で大きく、裏の管孔は赤っぽい。肉は傷つけると青く変色する。ブナ・ミズナラなどの林の地面に生える。管孔の赤さと青変が目印の、毒イグチの代表として知られている。",
    lookalike: "アカヤマドリ（食用）は管孔が黄色で変色しない。管孔の赤さと青変が決め手。",
    regions: ["東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/dokuyamadori.jpg", author: "ヘブンリーブルー", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Doku_yamadori.jpg"
  },
  {
    id: "himeajirogasa", name: "ヒメアジロガサ", scientific: "Galerina marginata",
    edibility: "poison", season: "秋〜初冬", habitat: "針葉樹・広葉樹の枯れ木・切り株",
    features: "傘は黄褐色〜茶色で小さく、湿るとぬめりがある。ひだは茶色っぽく、軸は細くてツバの名残がある。ドクツルタケと同じ系統の猛毒（アマトキシン）を持つ。",
    clue: "枯れ木の小さな茶色い傘、ドクツルタケと同じ猛毒",
    yomi: "食べられない。傘は黄褐色から茶色で小さく、湿るとぬめりがある。ひだは茶色っぽく、軸は細い。針葉樹や広葉樹の枯れ木や切り株に生える。ドクツルタケと同じ毒を持つ、世界的な猛毒として知られている。",
    lookalike: "エノキタケやナメコ、クリタケなど枯れ木の食用菌と混生することがある。小さな茶色いキノコには手を出さないのが鉄則。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/himeajirogasa.jpg", author: "Strobilomyces", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Galerina_marginata_051106Bw.jpg"
  },
  {
    id: "tamagotakemodoki", name: "タマゴタケモドキ", scientific: "Amanita neoovoidea",
    edibility: "poison", season: "夏〜秋", habitat: "シイ・カシ・ブナなどの林の地面",
    features: "全体が白〜淡い黄色で、幼菌は卵のような白い殻から出てくる。タマゴタケに似るが、傘は白っぽく、ひだも白い。腎臓を壊す毒があるとされる。",
    clue: "卵から出る白い傘、タマゴタケに似た毒",
    yomi: "食べられない。全体が白から淡い黄色で、幼菌は白い卵のような殻から出てくる。シイ・カシ・ブナなどの林の地面に生える。タマゴタケに似て非なる、毒のテングタケとして知られている。",
    lookalike: "タマゴタケ（食用）は傘が赤く、ひだと軸が黄色い。白いタマゴタケ型はドクツルタケも含め、絶対に食べない。",
    regions: ["関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/tamagotakemodoki.jpg", author: "Σ64", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Amanita_neoovoidea_01.jpg"
  },
  {
    id: "kurohatsu", name: "クロハツ", scientific: "Russula nigricans",
    edibility: "poison", season: "夏〜秋", habitat: "シイ・カシ・ブナなどの林の地面",
    features: "傘は初め白っぽく、のちに灰褐色〜黒っぽくなる。傷つけると赤く変色し、やがて全体が黒くなる。ひだは厚く、間隔が広い。毒がある。",
    clue: "傷で赤く、やがて真っ黒になるベニタケ",
    yomi: "食べられない。傘は初め白っぽく、やがて灰褐色から黒っぽく染まる。傷つけると赤くなり、最後は全体が黒くなる。シイ・カシ・ブナなどの林の地面に生える。黒く染まる姿が名前の由来の、有毒なベニタケとして知られている。",
    lookalike: "ニセクロハツ（猛毒）は変色が速く、夏に多い。黒変するベニタケの仲間は種類が多く、同定が難しいので食べない。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/kurohatsu.jpg", author: "Holger Krisp", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Dickblättrige_Schwärz-Täubling_Russula_nigricans.jpg"
  },
  {
    id: "matsutakemodoki", name: "マツタケモドキ", scientific: "Tricholoma fulvocastaneum",
    edibility: "caution", season: "秋", habitat: "コナラ・クヌギ・シイなどの広葉樹林の地面",
    features: "傘は栗色〜黄褐色で、マツタケに似た姿だが香りは弱い。松林ではなく広葉樹林に出る。人によってはお腹を壊すことがあり、要注意。",
    clue: "マツタケの顔で広葉樹林、香りの弱い要注意",
    yomi: "食べられない。傘は栗色から黄褐色で、マツタケに似た姿だが香りは弱い。アカマツ林ではなく、コナラやクヌギなどの広葉樹林の地面に生える。人によってはお腹を壊す、要注意のマツタケ風として知られている。",
    lookalike: "マツタケ（食用）はアカマツ林に出て香りが強い。生える林と香りの強さで見分けるが、無理に食べないのが無難。",
    regions: ["東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/matsutakemodoki.jpg", author: "Vihane", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:2015-08-20_Tricholoma_fulvocastaneum_743199.jpg"
  },
  {
    id: "mukitake", name: "ムキタケ", scientific: "Sarcomyxa serotina",
    edibility: "edible", season: "晩秋〜初冬", habitat: "ブナ・ナラなどの枯れ木・倒木",
    features: "傘はオリーブ色〜黄褐色でぬめりがあり、ひだは鮮やかな黄色。軸は短く黄色い。寒くなってから出る、遅い時期のキノコ。",
    clue: "オリーブの傘に黄色いひだ、寒さの中で出る",
    yomi: "食べられる。傘はオリーブ色から黄褐色でぬめりがあり、ひだは鮮やかな黄色をしている。ブナ・ナラなどの枯れ木や倒木に、晩秋から初冬の寒い時期に生える。寒さに強い遅出のキノコとして知られている。",
    lookalike: "ツキヨタケ（毒）はひだが暗闇で光り、肉に黒いシミがある。黄色いひだと、シミがないことで見分ける。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国"],
    img: "images/mukitake.jpg", author: "Holger Krisp", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Gelbstielige_Muschelseitling_Panellus_serotinus_2.jpg"
  },
  {
    id: "usuhiratake", name: "ウスヒラタケ", scientific: "Pleurotus pulmonarius",
    edibility: "edible", season: "春〜秋", habitat: "広葉樹の枯れ木・切り株",
    features: "傘は白っぽく薄く、ヒラタケより小型で色が淡い。棚のように重なって出る。暖かい時期にも出るのがヒラタケとの違い。",
    clue: "白くて薄い棚の傘、夏にも出るヒラタケの仲間",
    yomi: "食べられる。傘は白っぽくて薄く、棚のように重なって出る。広葉樹の枯れ木や切り株に、春から秋まで生える。ヒラタケより色が薄く、暖かい時期にも出る仲間として知られている。",
    lookalike: "スギヒラタケ（要注意）はスギの木に出て、秋だけ。生える木と季節で見分ける。ツキヨタケ（毒）はひだが光る。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/usuhiratake.jpg", author: "Michel Langeveld", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Pleurotus_pulmonarius_103465331.jpg"
  },
  {
    id: "urabeni", name: "ウラベニホテイシメジ", scientific: "Entoloma sarcopum",
    edibility: "edible", season: "秋", habitat: "シイ・カシ・ブナなどの林の地面",
    features: "傘は灰褐色で大きく、肉が厚い。ひだは初め白く、熟すと淡いピンク色になる。ホンシメジに似た姿の大型のキノコ。",
    clue: "大きな灰色の傘、ひだの裏がほんのりピンク",
    yomi: "食べられる。傘は灰褐色で大きく、肉が厚い。ひだは初め白く、熟すと淡いピンク色に染まる。シイ・カシ・ブナなどの林の地面に生える。裏が紅色になる大きなシメジとして知られている。",
    lookalike: "クサウラベニタケ（毒）もひだはピンク色になる。傘の大きさと肉の厚さなどを総合して見分け、迷えば食べない。",
    regions: ["東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/urabeni.jpg", author: "lxjfx", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:2017-10-10_Entoloma_sarcopum_Nagas._&_Hongo_797763.jpg"
  },
  {
    id: "bakamatsutake", name: "バカマツタケ", scientific: "Tricholoma bakamatsutake",
    aliases: ["ニセマツタケ"],
    edibility: "edible", season: "秋", habitat: "コナラ・クヌギ・シイなどの広葉樹林の地面",
    features: "マツタケに似た姿と香りを持つが、松林ではなく広葉樹林に出る。香りはマツタケよりやや控えめ。味のよい食用キノコ。ニセマツタケとも呼ばれる。",
    clue: "広葉樹林のマツタケの顔、香りは少し控えめ",
    yomi: "食べられる。マツタケに似た姿で、香りも似ているが少し控えめ。アカマツ林ではなく、コナラやクヌギ、シイなどの広葉樹林の地面に生える。ニセマツタケとも呼ばれる、広葉樹林のマツタケとして知られている。",
    lookalike: "マツタケ（食用）はアカマツ林に出る。マツタケモドキ（要注意）は香りがさらに弱い。生える林が決め手。",
    regions: ["東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/bakamatsutake.jpg", author: "ヘブンリーブルー", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Bakamatsutake.jpg"
  },
  {
    id: "akahatsu", name: "アカハツ", scientific: "Lactarius akahatsu",
    edibility: "edible", season: "夏〜秋", habitat: "アカマツ・クロマツ林の地面",
    features: "傘は赤橙色で、傷つけると赤い乳液が出て、のちに緑色に変色する。ひだも橙色。松林の代表的な食用のチチタケの仲間。",
    clue: "松林の赤い傘、傷から赤い乳、やがて緑に",
    yomi: "食べられる。傘は赤橙色で、傷つけると赤い乳液が出て、やがて緑色に変色する。アカマツ・クロマツ林の地面に生える。赤い乳を出す松林のキノコとして知られている。",
    lookalike: "ドクササコ（毒）は乳液が出ず、笹やぶに出る。乳液の色と変色を確かめること。似たチチタケの仲間は多いので慎重に。",
    regions: ["東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/akahatsu.jpg", author: "lxjfx", license: "CC BY-SA 3.0", source: "https://commons.wikimedia.org/wiki/File:Lactarius_akahatsu_Nobuj._Tanaka_665711.jpg"
  },
  {
    id: "chichitake", name: "チチタケ", scientific: "Lactifluus volemus",
    edibility: "edible", season: "夏〜秋", habitat: "ブナ・ナラ・シイなどの林の地面",
    features: "傘は黄褐色〜茶色で、表面はビロード状。傷つけると白い乳液がたくさん出て、空気に触れると茶色くなる。魚のような独特の匂いがある。",
    clue: "茶色い傘から白い乳、独特の匂いのする夏の味",
    yomi: "食べられる。傘は黄褐色から茶色で、表面はビロードのよう。傷つけると白い乳液がたくさん出て、やがて茶色に変わる。ブナ・ナラ・シイなどの林の地面に生える。乳の多さと独特の匂いで知られる、夏の食用キノコだ。",
    lookalike: "ドクササコ（毒）は乳液が出ない。乳液が出るかどうかが大きな分かれ目になる。",
    regions: ["東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/chichitake.jpg", author: "James St. John", license: "CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Lactifluus_volemus_(tawny_milkcap_mushroom)_1.jpg"
  },
  {
    id: "akayamadori", name: "アカヤマドリ", scientific: "Rugiboletus extremiorientalis",
    edibility: "edible", season: "夏〜秋", habitat: "ブナ・ミズナラ・シイなどの林の地面",
    features: "傘は赤褐色〜黄赤色で大きく、裏の管孔は黄色。肉は傷つけても変色しない。軸は太く黄色っぽい。大型の食用イグチ。",
    clue: "山の大きな赤い傘、裏は黄色で変色なし",
    yomi: "食べられる。傘は赤褐色から黄赤色で大きく育ち、裏の管孔は黄色い。肉は傷つけても青くならない。ブナ・ミズナラ・シイなどの林の地面に生える。山にどっしりと出る、大型の食用イグチとして知られている。",
    lookalike: "ドクヤマドリ（毒）は管孔が赤っぽく、肉が青く変色する。管孔の色と変色の有無が決め手。",
    regions: ["北海道", "東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/akayamadori.jpg", author: "Σ64", license: "CC BY 3.0", source: "https://commons.wikimedia.org/wiki/File:Leccinum_extremiorientale_01.jpg"
  },
  {
    id: "beninaginata", name: "ベニナギナタタケ", scientific: "Clavulinopsis miyabeana",
    edibility: "edible", season: "夏〜秋", habitat: "林の地面、苔の間",
    features: "鮮やかな赤〜橙赤色の、細い棒状（ナギナタ状）のキノコ。高さは数センチで、群生することが多い。小型で、量はあまり取れない。",
    clue: "苔に立つ赤いナギナタ、小さな棒の群れ",
    yomi: "食べられる。鮮やかな赤から橙赤色の、細い棒のような姿をしている。林の地面や苔の間に、夏から秋に生える。赤いナギナタのような姿が名前の由来の、小さなキノコとして知られている。",
    lookalike: "カエンタケ（猛毒）も赤い棒状だが、太く炎のような形で、枯れ木の根元に出る。赤い棒状のキノコはカエンタケを疑い、近寄らないのが安全。",
    regions: ["東北", "関東", "中部", "近畿", "中国", "四国", "九州"],
    img: "images/beninaginata.jpg", author: "Alpsdake", license: "CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Clavulinopsis_miyabeana.jpg"
  }
];
