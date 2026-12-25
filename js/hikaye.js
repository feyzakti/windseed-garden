// Açılış hikâyesi: siteye girince önce bu çıkar, "Bahçeye gir" bahçenin kapısına götürür. Kendi biçemi gölge kökte durur, bahçeninkiyle karışmaz.
if(Element.prototype.attachShadow){
// Tanıtım sayfasının metinleri. Sıra: ad alt gir | m0-3 | d0 d1 | k0-5 | n0-2 | a0 a1 | g0 g1
// c: kardelen, mavihashas, protea, carkifelek, suseni, colbezelyesi | b: Anadolu, Asya, Afrika, Amerika, Avrupa, Avustralya
const METIN={
tr:{ad:'Türkçe',t:['Windseed Garden','Dünyanın dört bir yanından gelen gerçek çiçeklerin arasında, kendi gözünden gezdiğin sakin bir bahçe.','Bahçeye gir',
'Rüzgârın getirdiği bahçe','Rüzgâr dünyayı dolaşırken uğradığı her yerden bir tohum aldı: Toroslar’dan kardelen, Himalayalar’dan mavi haşhaş, Güney Afrika’dan protea.','Sonra hepsini aynı toprağa bıraktı. Uzak diyarların çiçekleri yan yana açtı, ortaya kocaman bir bahçe çıktı.','Şimdi kapısı sana açık. İçinde dolaş, merak ettiğin çiçeğe dokun, öğrendiğin her adı defterine ekle. İstersen bahçeye kendi seçtiğin adı ver, onu sevdiğin birine ada.',
'Merak ettiğin çiçeğe dokun','Elini uzattığında çiçek sana adını, nereden geldiğini ve ne zaman açtığını anlatır.',
'Ayçiçeği','Genç bitkiler güneşi izler, olgun çiçekler doğuya bakar. Tohumları altın orana yakın sarmallarla dizilir.','Anavatanı','Kuzey Amerika','Çiçeklenme','Temmuz – Eylül',
'Bulduğun çiçekler defterine eklenir','Defterinde yalnızca kendi bulduğun çiçekler yer alır. Bahçede kaç tür olduğunu görürsün, hangileri olduğunu ise gezerek keşfedersin.','Burada altısını görüyorsun. Keşfedilecek 88 tür daha var.',
'Akşam da gezebilirsin','Ne süre var ne puan, kaybetmek de yok. Hafif bir rüzgâr eser, arkada piyano çalar. İster gün batımında gez, ister yıldızların altında.',
'Bahçe seni bekliyor','Geceleri ateşböcekleri, henüz bulmadığın çiçeklerin üstünde parlar. Kurulum gerekmez, kapıdan girmen yeter.'],
c:['Toros kardeleni','Himalaya mavi haşhaşı','Kral protea','Çarkıfelek','Mor süsen','Sturt çöl bezelyesi'],b:['Anadolu','Asya','Afrika','Amerika','Avrupa','Avustralya'],s:'Dil'},
en:{ad:'English',t:['Windseed Garden','A quiet garden of real flowers from all over the world, seen through your own eyes.','Enter the garden',
'The garden the wind brought','As the wind travelled the world, it took a seed from every place it stopped: a snowdrop from the Taurus Mountains, a blue poppy from the Himalayas, a protea from South Africa.','Then it set them all down in the same soil. Flowers from faraway lands bloomed side by side and became one great garden.','Now its gate is open to you. Wander in, touch the flowers that catch your eye, and add every name you learn to your journal. If you like, give the garden a name of your own and dedicate it to someone you love.',
'Touch the one you wonder about','Reach out, and the flower tells you its name, where it comes from and when it blooms.',
'Sunflower','Young plants follow the sun; mature flowers face east. The seeds form spirals close to the golden ratio.','Native to','North America','Flowers','July – September',
'What you find goes in your journal','Your journal holds only the flowers you found yourself. You can see how many species the garden has; which ones they are, you discover as you walk.','You see six of them here. There are 88 more to discover.',
'You can walk in the evening too','There is no timer, no score and no losing. A light breeze passes and a piano plays. Walk at sunset, or under the stars.',
'The garden is waiting for you','At night, fireflies glow above the flowers you haven’t found yet. Nothing to install: just step through the gate.'],
c:['Greater snowdrop','Himalayan blue poppy','King protea','Blue passionflower','Bearded iris','Sturt’s desert pea'],b:['Anatolia','Asia','Africa','The Americas','Europe','Australia'],s:'Language'},
ja:{ad:'日本語',t:['Windseed Garden','世界中から集まった本物の花々のあいだを、自分の目線で歩く静かな庭。','庭に入る',
'風が\u200b運んできた庭','風は世界をめぐりながら、立ち寄った土地で種をひとつずつ受け取りました。トロス山脈からスノードロップ、ヒマラヤから青いケシ、南アフリカからプロテア。','そして、すべてを同じ土にそっと落としました。遠い国々の花が隣り合って咲き、大きな庭になりました。','いま、門はあなたのために開いています。庭を歩き、気になる花に触れて、覚えた名前をノートに加えてください。よかったら、庭に自分だけの名前をつけて、大切な人に捧げてください。',
'気になる\u200b花に\u200b触れてみる','手を伸ばすと、花が名前とふるさと、咲く季節を教えてくれます。',
'ヒマワリ','若い株は太陽を追い、咲ききった花は東を向きます。種は黄金比に近いらせんを描いて並びます。','原産地','北アメリカ','開花期','7月～9月',
'見つけた花は\u200bノートに','ノートに載るのは、自分で見つけた花だけ。庭に何種類あるかは分かりますが、どんな花かは歩いて見つけるお楽しみです。','ここに見えるのは6種。あと88種があなたを待っています。',
'夕暮れの\u200b散歩もどうぞ','制限時間も点数も、負けることもありません。そよ風が吹き、ピアノが静かに流れます。夕焼けの中でも、星空の下でも。',
'庭が\u200bあなたを\u200b待っています','夜になると、まだ見つけていない花の上で蛍が光ります。インストールは不要です。門をくぐるだけで始まります。'],
c:['オオユキノハナ','ヒマラヤの\u200b青いケシ','キングプロテア','トケイソウ','ジャーマン\u200bアイリス','スタート\u200bデザートピー'],b:['アナトリア','アジア','アフリカ','アメリカ大陸','ヨーロッパ','オーストラリア'],s:'言語'},
zh:{ad:'中文',t:['Windseed Garden','来自世界各地的真实花朵在这里盛开，用你自己的眼睛，静静漫步其中。','走进花园',
'风带来的花园','风环游世界，每到一处便带走一粒种子：托罗斯山的雪滴花，喜马拉雅的蓝罂粟，南非的帝王花。','后来，它把种子撒进同一片土地。远方的花并肩开放，长成了一座大花园。','如今，园门为你敞开。随意走走，摸一摸让你好奇的花，把学到的名字记进手册。你也可以给花园取一个自己的名字，献给你爱的人。',
'摸一摸\u200b让你好奇的花','伸出手，花会告诉你它的名字、故乡和花期。',
'向日葵','幼株追随太阳转动，成熟的花朝向东方。种子排成接近黄金比例的螺旋。','原产地','北美洲','花期','7月至9月',
'找到的花，\u200b会记进\u200b你的手册','手册里只有你亲自找到的花。你能看到园中共有多少种，至于是哪些，要边走边发现。','这里有六种，还有88种等你发现。',
'傍晚也可以来走走','没有时限，没有分数，也不会输。微风轻拂，琴声悠悠。可以在夕阳里走，也可以在星空下走。',
'花园在等你','夜里，萤火虫会在你还没找到的花上发光。无需安装，走进园门就能开始。'],
c:['大雪滴花','藿香叶绿绒蒿','帝王花','西番莲','德国鸢尾','沙耀花豆'],b:['安纳托利亚','亚洲','非洲','美洲','欧洲','澳大利亚'],s:'语言'},
ko:{ad:'한국어',t:['Windseed Garden','세계 곳곳에서 온 진짜 꽃들 사이를 내 눈으로 거니는 고요한 정원.','정원에 들어가기',
'바람이 데려온 정원','바람은 세상을 떠돌며 들르는 곳마다 씨앗을 하나씩 얻었어요. 토로스산맥의 설강화, 히말라야의 푸른 양귀비, 남아프리카의 프로테아.','그리고 모두 같은 땅에 내려놓았어요. 먼 나라의 꽃들이 나란히 피어나 커다란 정원이 되었지요.','이제 정원의 문이 열려 있어요. 천천히 거닐며 궁금한 꽃을 만져 보고, 알게 된 이름을 수첩에 담아 보세요. 원한다면 정원에 나만의 이름을 붙여 사랑하는 사람에게 바쳐도 좋아요.',
'궁금한 꽃을 만져 보세요','손을 내밀면 꽃이 이름과 고향, 피는 때를 들려줘요.',
'해바라기','어린 해바라기는 해를 따라 움직이고, 다 자란 꽃은 동쪽을 바라봐요. 씨앗은 황금비에 가까운 나선으로 늘어서요.','원산지','북아메리카','꽃 피는 때','7월~9월',
'찾은 꽃은 수첩에 담겨요','수첩에는 직접 찾은 꽃만 담겨요. 정원에 몇 종이 있는지는 볼 수 있지만, 어떤 꽃인지는 거닐며 발견하게 돼요.','여기에는 여섯 종이 있어요. 아직 88종이 더 기다리고 있어요.',
'저녁에도 거닐 수 있어요','시간제한도 점수도 없고, 질 일도 없어요. 산들바람이 불고 피아노가 흘러요. 노을 속에서도, 별빛 아래에서도 거닐어 보세요.',
'정원이 기다리고 있어요','밤이 되면 아직 찾지 못한 꽃 위에서 반딧불이가 빛나요. 설치할 필요 없이 문으로 들어서기만 하면 돼요.'],
c:['설강화','히말라야\u200b푸른양귀비','킹프로테아','시계꽃','독일붓꽃','스터트사막콩'],b:['아나톨리아','아시아','아프리카','아메리카','유럽','오스트레일리아'],s:'언어'},
hi:{ad:'हिन्दी',t:['Windseed Garden','दुनिया के कोने-कोने से आए असली फूलों का एक शांत बाग़, जिसमें आप अपनी नज़र से घूमते हैं।','बाग़ में आइए',
'हवा का लाया हुआ बाग़','दुनिया घूमते हुए हवा ने हर पड़ाव से एक बीज लिया: टॉरस पहाड़ों से स्नोड्रॉप, हिमालय से नीली पॉपी, दक्षिण अफ़्रीका से प्रोटिया।','फिर उसने सब बीज एक ही मिट्टी में रख दिए। दूर देशों के फूल साथ-साथ खिले और एक बड़ा बाग़ बन गया।','अब इसका द्वार आपके लिए खुला है। भीतर घूमिए, जो फूल मन को भाए उसे छूइए और हर नया नाम अपनी डायरी में जोड़िए। चाहें तो बाग़ को अपना दिया नाम दीजिए और उसे किसी प्रियजन को समर्पित कीजिए।',
'जो फूल मन को भाए, उसे छूइए','हाथ बढ़ाते ही फूल अपना नाम बताता है, और यह भी कि वह कहाँ से आया है और कब खिलता है।',
'सूरजमुखी','छोटे पौधे सूरज के साथ मुड़ते हैं, पूरे खिले फूल पूरब की ओर देखते हैं। बीज स्वर्णिम अनुपात के क़रीब सर्पिलों में सजे होते हैं।','मूल स्थान','उत्तरी अमेरिका','खिलने का समय','जुलाई – सितंबर',
'मिले हुए फूल डायरी में जुड़ते हैं','डायरी में सिर्फ़ वही फूल होते हैं जो आपने ख़ुद खोजे हैं। बाग़ में कितनी प्रजातियाँ हैं, यह दिखता है। वे कौन-सी हैं, यह घूमते हुए पता चलता है।','यहाँ छह फूल हैं। 88 प्रजातियाँ अभी खोजनी बाक़ी हैं।',
'शाम को भी घूमिए','न समय की सीमा, न अंक, न हार। हल्की हवा चलती है और पियानो बजता है। चाहे सूर्यास्त में घूमिए, चाहे तारों के नीचे।',
'बाग़ आपकी राह देख रहा है','रात में जुगनू उन फूलों पर चमकते हैं जो आपको अभी तक नहीं मिले। कुछ इंस्टॉल नहीं करना है, बस द्वार से भीतर आइए।'],
c:['स्नोड्रॉप','हिमालयी नीली पॉपी','किंग प्रोटिया','कृष्णकमल','जर्मन आइरिस','स्टर्ट डेज़र्ट पी'],b:['अनातोलिया','एशिया','अफ़्रीका','अमेरिका महाद्वीप','यूरोप','ऑस्ट्रेलिया'],s:'भाषा'},
ru:{ad:'Русский',t:['Windseed Garden','Тихий сад, где настоящие цветы со всего света можно увидеть своими глазами.','Войти в сад',
'Сад, который принёс ветер','Ветер странствовал по свету и отовсюду брал по семечку: подснежник с гор Тавра, голубой мак из Гималаев, протею из Южной Африки.','А потом опустил их все в одну землю. Цветы далёких краёв распустились рядом, и вырос большой сад.','Теперь его ворота открыты для вас. Гуляйте, касайтесь цветов, которые вам любопытны, и записывайте в дневник каждое новое имя. А если захотите, дайте саду своё имя и посвятите его тому, кого любите.',
'Коснитесь цветка, который вам любопытен','Протяните руку, и цветок расскажет, как его зовут, откуда он родом и когда цветёт.',
'Подсолнечник','Молодые растения поворачиваются за солнцем, а зрелые цветы смотрят на восток. Семена ложатся спиралями, близкими к золотому сечению.','Родина','Северная Америка','Цветение','Июль – сентябрь',
'Найденные цветы попадают в дневник','В дневнике только те цветы, которые вы нашли сами. Видно, сколько видов в саду, а какие они, вы узнаете на прогулке.','Здесь шесть цветов. Ещё 88 видов ждут, когда вы их найдёте.',
'Гулять можно и вечером','Здесь нет ни времени, ни очков, ни проигрыша. Веет лёгкий ветер, играет пианино. Гуляйте на закате или под звёздами.',
'Сад ждёт вас','Ночью светлячки мерцают над цветами, которые вы ещё не нашли. Ничего не нужно устанавливать, просто войдите в ворота.'],
c:['Подснежник Эльвеза','Голубой гималайский мак','Протея королевская','Пассифлора голубая','Ирис германский','Пустынный горошек Стёрта'],b:['Анатолия','Азия','Африка','Америка','Европа','Австралия'],s:'Язык'},
fr:{ad:'Français',t:['Windseed Garden','Un jardin paisible où l’on se promène, à travers ses propres yeux, parmi de vraies fleurs venues du monde entier.','Entrer dans le jardin',
'Le jardin apporté par le vent','En parcourant le monde, le vent a pris une graine à chaque étape : un perce-neige des monts Taurus, un pavot bleu de l’Himalaya, une protée d’Afrique du Sud.','Puis il les a toutes déposées dans la même terre. Les fleurs de pays lointains ont éclos côte à côte et formé un immense jardin.','Aujourd’hui, sa grille vous est ouverte. Promenez-vous, touchez les fleurs qui vous intriguent et notez dans votre carnet chaque nom appris. Si vous le souhaitez, donnez au jardin un nom à vous et dédiez-le à quelqu’un que vous aimez.',
'Touchez la fleur qui vous intrigue','Tendez la main : la fleur vous dit son nom, d’où elle vient et quand elle fleurit.',
'Tournesol','Les jeunes plants suivent le soleil, les fleurs mûres regardent vers l’est. Les graines dessinent des spirales proches du nombre d’or.','Origine','Amérique du Nord','Floraison','Juillet – septembre',
'Vos trouvailles rejoignent votre carnet','Votre carnet ne contient que les fleurs que vous avez trouvées. Vous savez combien d’espèces abrite le jardin ; lesquelles, vous le découvrez en marchant.','En voici six. Il en reste 88 à découvrir.',
'On s’y promène aussi le soir','Ni chronomètre, ni score, ni défaite. Une brise légère passe, un piano joue. Promenez-vous au coucher du soleil ou sous les étoiles.',
'Le jardin vous attend','La nuit, les lucioles brillent au-dessus des fleurs que vous n’avez pas encore trouvées. Rien à installer, il suffit de passer la grille.'],
c:['Perce-neige d’Elwes','Pavot bleu de l’Himalaya','Protée royale','Passiflore bleue','Iris d’Allemagne','Pois du désert de Sturt'],b:['Anatolie','Asie','Afrique','Amériques','Europe','Australie'],s:'Langue'},
es:{ad:'Español',t:['Windseed Garden','Un jardín tranquilo de flores reales, llegadas de todo el mundo, que recorres con tus propios ojos.','Entrar al jardín',
'El jardín que trajo el viento','El viento recorrió el mundo y tomó una semilla en cada parada: una campanilla de los montes Tauro, una amapola azul del Himalaya, una protea de Sudáfrica.','Después las dejó todas en la misma tierra. Las flores de tierras lejanas se abrieron una junto a otra y formaron un gran jardín.','Ahora su puerta está abierta para ti. Pasea, toca la flor que te llame la atención y guarda en tu cuaderno cada nombre que aprendas. Si quieres, ponle al jardín un nombre tuyo y dedícaselo a alguien a quien quieras.',
'Toca la flor que te llame la atención','Extiende la mano y la flor te cuenta su nombre, de dónde viene y cuándo florece.',
'Girasol','Las plantas jóvenes siguen al sol; las flores maduras miran al este. Las semillas forman espirales cercanas a la proporción áurea.','Origen','América del Norte','Floración','Julio – septiembre',
'Lo que encuentras va a tu cuaderno','En tu cuaderno solo están las flores que has encontrado. Puedes ver cuántas especies hay en el jardín; cuáles son, lo descubres paseando.','Aquí ves seis. Quedan 88 por descubrir.',
'También puedes pasear al atardecer','No hay tiempo, ni puntos, ni forma de perder. Pasa una brisa ligera y suena un piano. Pasea con la puesta de sol o bajo las estrellas.',
'El jardín te espera','De noche, las luciérnagas brillan sobre las flores que aún no has encontrado. No hay que instalar nada, solo cruzar la puerta.'],
c:['Campanilla de invierno','Amapola azul del Himalaya','Protea rey','Pasionaria azul','Lirio barbado','Guisante del desierto de Sturt'],b:['Anatolia','Asia','África','América','Europa','Australia'],s:'Idioma'},
it:{ad:'Italiano',t:['Windseed Garden','Un giardino tranquillo di fiori veri, arrivati da tutto il mondo, da percorrere con i tuoi occhi.','Entra nel giardino',
'Il giardino portato dal vento','Il vento girò il mondo e a ogni sosta raccolse un seme: un bucaneve dai monti del Tauro, un papavero blu dall’Himalaya, una protea dal Sudafrica.','Poi li posò tutti nella stessa terra. I fiori di paesi lontani sbocciarono fianco a fianco e nacque un grande giardino.','Ora il suo cancello è aperto per te. Passeggia, tocca il fiore che ti incuriosisce e aggiungi al quaderno ogni nome che impari. Se vuoi, dai al giardino un nome tuo e dedicalo a qualcuno che ami.',
'Tocca il fiore che ti incuriosisce','Allunga la mano e il fiore ti dice come si chiama, da dove viene e quando sboccia.',
'Girasole','Le piante giovani seguono il sole, i fiori maturi guardano a est. I semi formano spirali vicine alla sezione aurea.','Origine','Nord America','Fioritura','Luglio – settembre',
'I fiori che trovi vanno nel quaderno','Nel quaderno ci sono solo i fiori che hai trovato tu. Puoi vedere quante specie ha il giardino; quali siano, lo scopri passeggiando.','Qui ne vedi sei. Ce ne sono altre 88 da scoprire.',
'Puoi passeggiare anche di sera','Niente tempo, niente punti, niente sconfitte. Passa una brezza leggera e suona un pianoforte. Passeggia al tramonto o sotto le stelle.',
'Il giardino ti aspetta','Di notte le lucciole brillano sopra i fiori che non hai ancora trovato. Non c’è niente da installare, basta varcare il cancello.'],
c:['Bucaneve di Elwes','Papavero blu dell’Himalaya','Protea reale','Passiflora blu','Giaggiolo','Pisello del deserto di Sturt'],b:['Anatolia','Asia','Africa','Americhe','Europa','Australia'],s:'Lingua'},
pt:{ad:'Português',t:['Windseed Garden','Um jardim tranquilo de flores reais, vindas do mundo todo, para percorrer com os seus próprios olhos.','Entrar no jardim',
'O jardim que o vento trouxe','O vento correu o mundo e pegou uma semente em cada parada: um galanto dos montes Tauro, uma papoula-azul do Himalaia, uma protea da África do Sul.','Depois deixou todas na mesma terra. As flores de lugares distantes se abriram lado a lado e formaram um grande jardim.','Agora o portão está aberto para você. Passeie, toque a flor que despertar sua curiosidade e guarde no caderno cada nome que aprender. Se quiser, dê ao jardim um nome seu e dedique-o a alguém que você ama.',
'Toque a flor que despertar sua curiosidade','Estenda a mão e a flor conta o nome dela, de onde vem e quando floresce.',
'Girassol','As plantas jovens seguem o sol; as flores maduras olham para o leste. As sementes formam espirais próximas da proporção áurea.','Origem','América do Norte','Floração','Julho – setembro',
'O que você encontra vai para o caderno','No caderno ficam só as flores que você mesmo encontrou. Dá para ver quantas espécies há no jardim; quais são, você descobre passeando.','Aqui estão seis. Ainda há 88 para descobrir.',
'Dá para passear à noitinha também','Sem tempo, sem pontos, sem derrota. Uma brisa leve passa e um piano toca. Passeie ao pôr do sol ou sob as estrelas.',
'O jardim espera por você','À noite, os vaga-lumes brilham sobre as flores que você ainda não encontrou. Não precisa instalar nada, é só passar pelo portão.'],
c:['Galanto-de-elwes','Papoula-azul-do-himalaia','Protea-rei','Maracujá-azul','Íris-germânica','Ervilha-do-deserto-de-sturt'],b:['Anatólia','Ásia','África','Américas','Europa','Austrália'],s:'Idioma'},
ar:{ad:'العربية',yon:'rtl',t:['Windseed Garden','حديقة هادئة تتجوّل فيها بعينيك بين أزهار حقيقية جاءت من أنحاء العالم.','ادخل الحديقة',
'الحديقة التي حملتها الريح','طافت الريح حول العالم وأخذت بذرة من كل مكان مرّت به: زهرة الثلج من جبال طوروس، والخشخاش الأزرق من الهيمالايا، والبروتيا من جنوب أفريقيا.','ثم وضعتها كلها في تربة واحدة، فتفتّحت أزهار البلاد البعيدة جنبًا إلى جنب وصارت حديقة كبيرة.','والآن بوابتها مفتوحة لك. تجوّل فيها، والمس الزهرة التي تثير فضولك، وأضف إلى دفترك كل اسم تتعلّمه. وإن شئت فامنح الحديقة اسمًا من اختيارك وأهدها إلى شخص تحبّه.',
'المس الزهرة التي تثير فضولك','مُدّ يدك، فتخبرك الزهرة باسمها وموطنها وموعد تفتّحها.',
'دوّار الشمس','النباتات الصغيرة تتبع الشمس، والأزهار الناضجة تتجه إلى الشرق. وتصطفّ البذور في لوالب قريبة من النسبة الذهبية.','الموطن','أمريكا الشمالية','الإزهار','يوليو – سبتمبر',
'ما تجده من أزهار يُضاف إلى دفترك','لا يضمّ دفترك إلا الأزهار التي وجدتها بنفسك. ترى عدد الأنواع في الحديقة، أمّا أيّها هي فتكتشفه وأنت تتجوّل.','هنا ستة أنواع، وما زال 88 نوعًا في انتظار أن تكتشفه.',
'يمكنك التجوّل مساءً أيضًا','لا وقت محدّد ولا نقاط ولا خسارة. يهبّ نسيم خفيف ويعزف البيانو. تجوّل عند الغروب أو تحت النجوم.',
'الحديقة في انتظارك','في الليل تضيء اليراعات فوق الأزهار التي لم تجدها بعد. لا حاجة إلى تثبيت أي شيء، يكفي أن تدخل من البوابة.'],
c:['زهرة الثلج','خشخاش الهيمالايا الأزرق','البروتيا الملكية','زهرة الآلام الزرقاء','السوسن الألماني','بازلاء ستورت الصحراوية'],b:['الأناضول','آسيا','أفريقيا','الأمريكتان','أوروبا','أستراليا'],s:'اللغة'},
fa:{ad:'فارسی',yon:'rtl',t:['Windseed Garden','باغی آرام که در آن، میان گل‌های واقعی از سراسر جهان، با چشم خودت قدم می‌زنی.','ورود به باغ',
'باغی که باد آورد','باد دور جهان گشت و از هر جا که گذشت دانه‌ای برداشت: گل برفی از کوه‌های توروس، شقایق آبی از هیمالیا، پروتئا از آفریقای جنوبی.','بعد همه را در یک خاک گذاشت. گل‌های سرزمین‌های دور کنار هم شکفتند و باغی بزرگ پدید آمد.','حالا دروازه‌اش به روی تو باز است. در آن قدم بزن، گلی را که کنجکاوت می‌کند لمس کن و هر نامی را که یاد می‌گیری به دفترت اضافه کن. اگر دوست داشتی، نامی از خودت روی باغ بگذار و آن را به کسی که دوستش داری تقدیم کن.',
'گلی را که کنجکاوت می‌کند لمس کن','دستت را دراز کن تا گل بگوید نامش چیست، از کجا آمده و کی می‌شکفد.',
'آفتابگردان','بوته‌های جوان خورشید را دنبال می‌کنند و گل‌های رسیده رو به شرق می‌ایستند. دانه‌ها در مارپیچ‌هایی نزدیک به نسبت طلایی چیده می‌شوند.','خاستگاه','آمریکای شمالی','گلدهی','ژوئیه – سپتامبر',
'گل‌هایی که پیدا می‌کنی به دفترت می‌روند','در دفترت فقط گل‌هایی هستند که خودت پیدا کرده‌ای. می‌بینی باغ چند گونه دارد، اما این‌که کدام‌ها هستند را با قدم زدن کشف می‌کنی.','این‌جا شش گونه را می‌بینی. ۸۸ گونهٔ دیگر مانده تا کشف کنی.',
'غروب هم می‌توانی قدم بزنی','نه زمانی در کار است، نه امتیازی، نه باختی. نسیم ملایمی می‌وزد و پیانو می‌نوازد. هنگام غروب قدم بزن یا زیر ستاره‌ها.',
'باغ در انتظار توست','شب‌ها کرم‌های شب‌تاب بالای گل‌هایی می‌درخشند که هنوز پیدا نکرده‌ای. نیازی به نصب نیست، کافی است از دروازه وارد شوی.'],
c:['گل برفی','شقایق آبی هیمالیا','پروتئای شاهی','گل ساعتی آبی','زنبق آلمانی','نخود صحرایی استورت'],b:['آناتولی','آسیا','آفریقا','قارهٔ آمریکا','اروپا','استرالیا'],s:'زبان'}
};
const CSS=`:host{all:initial;position:fixed;inset:0;z-index:9;display:block;background:#2f78bd;transition:opacity .9s}:host(.cik){opacity:0;pointer-events:none}.k{color-scheme:light;--kagit:#fffaf0;--ink:#26382c;--sol:#53634f;--sari:#f6dc92;--cini:#c9a45c;--govde:"Alegreya Sans","Gill Sans",Calibri,sans-serif;--el:Marcellus,"Palatino Linotype",Georgia,serif;--altin:#c9a45c}
*{box-sizing:border-box;min-width:0}
.k{position:absolute;inset:0;overflow:hidden auto;overscroll-behavior:contain;outline:none;background:var(--kagit);color:var(--ink);font:19px/1.55 var(--govde)}
img{display:block;max-width:100%}
a{color:inherit}
:focus-visible{outline:3px solid #fff;outline-offset:2px;box-shadow:0 0 0 6px #2467a6}
h1,h2{font-family:var(--el);font-weight:400;line-height:1;margin:0;text-wrap:balance}
h1{font-size:clamp(46px,7.4vw,104px);line-height:1;max-width:6.4em}
h2{font-size:clamp(34px,4.3vw,56px);line-height:1.12}h1::after,.sahne h2::after{content:"";display:block;width:min(270px,70%);height:14px;margin-top:20px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 270 14' fill='%23f3dc9c'%3E%3Cpath d='M0 6.300 118 5.500v3L0 7.700zM270 6.300 152 5.500v3l118-.800zM135 0c1.500 4.500 3 6 9 7-6 1-7.500 2.500-9 7-1.500-4.500-3-6-9-7 6-1 7.500-2.500 9-7z'/%3E%3C/svg%3E") left/contain no-repeat}
p{margin:0;max-width:34em}
.ic{width:min(1240px,100%);margin:auto;padding-inline:clamp(20px,5vw,64px)}
.sahne>.ic{margin-block:0}.sahne{position:relative;isolation:isolate;overflow:clip;color:#fffdf5;background:#2f78bd;display:grid}
.sahne>picture>img,.sahne>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-2}
.sahne>picture{display:contents}source{display:none}
.sahne::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--golge)}
.sahne h1,.sahne h2{text-shadow:0 2px 0 rgba(16,50,88,.45),0 6px 26px rgba(10,40,80,.6)}
.sahne p{font-weight:600;text-shadow:0 1px 4px rgba(10,30,60,.85),0 0 16px rgba(10,30,60,.55)}
header{position:absolute;z-index:4;inset:0 0 auto}
header .ic{display:flex;justify-content:flex-end;padding-top:16px}
select{appearance:none;font:inherit;font-weight:700;color:var(--ink);height:46px;padding:0 38px 0 16px;border:2px solid var(--cini);border-radius:24px;background:rgba(255,250,240,.94) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' fill='none' stroke='%232c3b2f' stroke-width='2'%3E%3Cpath d='m1 1 5 5 5-5'/%3E%3C/svg%3E") no-repeat right 14px center;cursor:pointer}
.dug{display:inline-block;font:400 clamp(20px,1.7vw,24px)/1 var(--el);color:var(--ink);background:var(--sari);text-decoration:none;padding:18px 34px;border:0;border-radius:40px;box-shadow:inset 0 0 0 4px var(--sari),inset 0 0 0 5.5px rgba(150,108,40,.6),0 8px 24px rgba(20,40,50,.35);text-shadow:none;transition:transform .25s}
button.dug{cursor:pointer}.dug:hover{transform:translateY(-3px)}
.dug.ak{background:var(--kagit);box-shadow:inset 0 0 0 4px var(--kagit),inset 0 0 0 5.5px var(--altin),0 8px 24px rgba(20,40,50,.3)}
.sira{display:flex;flex-wrap:wrap;gap:14px;margin-top:26px}
#giris{min-height:min(100vh,900px);--golge:radial-gradient(70% 80% at 0 30%,rgba(10,52,98,.62),transparent 75%)}
#giris .ic{align-self:center;padding-block:96px 170px}
#giris p{font-size:clamp(18px,1.6vw,22px);max-width:25em;margin-top:18px}
#giris>img{object-position:60% 50%}
#giris::after{content:"";position:absolute;inset:auto 0 0;height:clamp(90px,14vw,190px);background:linear-gradient(transparent,rgba(255,250,240,.55) 55%,var(--kagit))}
.yap{position:absolute;z-index:1;left:var(--x);top:-4%;width:14px;height:10px;border-radius:90% 10% 80% 20%;background:linear-gradient(120deg,#fff1f5,#f3a9c4);animation:yap var(--s) linear var(--g) infinite}
@keyframes yap{to{transform:translate(26vw,1000px) rotate(620deg)}}
#masal .ic{padding-block:clamp(30px,5vw,70px) clamp(70px,9vw,130px);display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(28px,5vw,76px);align-items:center}
#masal p{margin-top:18px;font-size:20px}
figure{margin:0}
.cerceve{padding:10px;background:#fff;border:2px solid var(--cini);border-radius:14px;box-shadow:0 18px 44px rgba(40,70,90,.28)}
.cerceve img{width:100%;height:auto;border-radius:8px}
figcaption{margin-top:14px;font-size:17px;color:var(--sol)}
#dokun{min-height:min(92vh,820px);--golge:linear-gradient(90deg,rgba(10,42,26,.86),rgba(10,42,26,.55) 36%,transparent 62%);background:#3f8a2a}
#dokun .ic{align-self:center;padding-block:90px}
#dokun>div>p{margin-top:16px;font-size:19px;max-width:24em}
.kart{margin-top:28px;width:min(390px,100%);color:var(--ink);background:radial-gradient(120% 90% at 12% 0,rgba(255,226,150,.42),transparent 52%),radial-gradient(90% 70% at 100% 100%,rgba(150,205,170,.38),transparent 60%),var(--kagit);border:2px solid var(--cini);border-radius:14px;padding:22px 26px;box-shadow:0 10px 30px rgba(20,40,20,.4)}
.kart *{text-shadow:none!important}
.kart b{font-family:var(--el);font-weight:400;font-size:30px;line-height:1.1}.kart i{display:block;color:var(--sol)}
.kart p{font-weight:400!important;font-size:18px;margin:10px 0 14px}
dl{margin:0;padding-top:12px;border-top:1px solid #d9d3bd;display:grid;grid-template-columns:auto minmax(0,1fr);gap:5px 16px;font-size:17px}dt{color:var(--sol)}dd{margin:0;font-weight:700}
#defter{background:linear-gradient(#2f5f86,#4a5c98);color:#fffdf5}.sayfa{color:var(--ink)}
#defter .ic{padding-block:clamp(64px,8vw,110px)}
.ust{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:18px 60px}
.ust p{max-width:27em}
.sayfa{margin-top:36px;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));background:var(--kagit);border:2px solid var(--cini);border-radius:14px;outline:1px solid var(--altin);outline-offset:-10px;box-shadow:0 18px 44px rgba(16,30,70,.4);padding:clamp(14px,2vw,26px)}
.sayfa div{padding:6px 10px;text-align:center;line-height:1.25}
.sayfa img{width:100%;height:auto;aspect-ratio:3/4;object-fit:contain;filter:drop-shadow(3px 5px 3px rgba(80,70,40,.22))}
.sayfa b{display:block;margin-top:10px;font:400 19px/1.2 var(--el)}.sayfa i{display:block;font-size:16px;color:var(--sol)}.sayfa span{font-size:16px;color:#2467a6;font-weight:600}
.kalan{margin-top:20px;font-family:var(--el);font-size:clamp(24px,2.6vw,34px);line-height:1.2;max-width:none}
#aksam{min-height:min(92vh,820px);background:#7a4c8e;--golge:linear-gradient(rgba(66,30,96,.55),transparent 55%)}
#aksam .ic{align-self:start;padding-block:clamp(64px,8vw,110px)}
#aksam p{margin-top:16px;font-size:19px;max-width:28em}
#gece{min-height:min(100vh,900px);background:#0b1b45;--golge:linear-gradient(rgba(8,16,48,.5),transparent 40%,rgba(5,16,28,.75))}
#gece .ic{display:flex;flex-direction:column;align-self:stretch}#gece .son{width:100%}
#gece .son{margin-block:auto;padding-block:90px 60px}
#gece .son p{margin-top:16px;font-size:19px}
.sahne p{font-weight:500}#dokun>div>p,#aksam p,#gece .son p{font-size:21px}footer{padding-block:14px 26px;display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
footer button{font:inherit;color:#fffdf5;background:none;border:0;border-bottom:2px solid transparent;min-height:44px;padding:6px 16px;cursor:pointer;text-shadow:0 1px 4px rgba(5,12,34,.8)}footer button:hover,footer [aria-pressed=true]{border-color:#f3dc9c}
.ates{position:absolute;z-index:0;left:var(--x);top:var(--y);width:9px;height:9px;border-radius:50%;background:radial-gradient(#fffbd0,#ffe66a 40%,transparent 72%);box-shadow:0 0 18px 6px rgba(255,226,100,.45);animation:ates var(--s) ease-in-out infinite alternate}
@keyframes ates{0%{opacity:.1;transform:none}50%{opacity:1}100%{opacity:.25;transform:translate(46px,-34px)}}
@media(max-width:820px){#masal .ic{grid-template-columns:minmax(0,1fr)}.sayfa{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:16px}#dokun{--golge:linear-gradient(rgba(14,54,28,.6),rgba(14,54,28,.1) 60%,rgba(14,54,28,.35))}#giris .ic{padding-top:110px;align-self:start}#giris{--golge:linear-gradient(rgba(10,52,98,.55),transparent 65%)}}
@media(max-width:820px){#dokun .ic{padding-block:64px 40px;display:flex;flex-direction:column;align-self:stretch}#dokun{min-height:1040px}#dokun .kart{margin-top:auto}}
@media(max-width:440px){.sayfa{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(prefers-reduced-motion:reduce){.yap,.ates{animation:none;display:none}.dug{transition:none}}
:lang(hi),:lang(ar),:lang(fa){line-height:1.75}:is(h1,h2):is(:lang(hi),:lang(ar),:lang(fa)){line-height:1.3}:is(h1,h2):is(:lang(ja),:lang(zh),:lang(ko)){line-height:1.25}h1:is(:lang(ja),:lang(zh),:lang(ko),:lang(hi),:lang(ru),:lang(fr),:lang(es),:lang(it),:lang(pt)){font-size:clamp(40px,5.6vw,80px);max-width:9em}
:is(h1,h2):lang(ko),p:lang(ko),.sayfa b:lang(ko){word-break:keep-all}:is(h1,h2,.sayfa b):is(:lang(ja),:lang(zh)){word-break:keep-all;overflow-wrap:anywhere}h2,.sayfa b{overflow-wrap:break-word}
[dir=rtl] .sahne>picture>img,[dir=rtl] .sahne>img{transform:scaleX(-1)}[dir=rtl] select{padding:0 16px 0 38px;background-position:left 14px center}[dir=rtl] :is(h1,.sahne h2)::after{background-position:right}[dir=rtl] .kart i{text-align:right}
[dir=rtl] #giris{--golge:radial-gradient(70% 80% at 100% 30%,rgba(10,52,98,.62),transparent 75%)}@media(min-width:821px){[dir=rtl] #dokun{--golge:linear-gradient(270deg,rgba(10,42,26,.86),rgba(10,42,26,.55) 36%,transparent 62%)}}
.dug:is(:lang(ar),:lang(fa)){font-size:26px;padding-block:14px}.sayfa b:is(:lang(ar),:lang(fa)){font-size:22px}
@media(max-width:820px){#giris,[dir=rtl] #giris{--golge:linear-gradient(rgba(10,56,112,.62),rgba(10,56,112,.46) 36%,transparent 56%)}#aksam{--golge:linear-gradient(rgba(62,28,92,.68),rgba(62,28,92,.5) 34%,transparent 62%)}}
.ger{width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:8px;margin:12px 0 4px}@media(max-width:820px){.ger{float:inline-end;width:36%;aspect-ratio:1;margin:0 0 8px;margin-inline-start:14px}.kart dl{clear:both}.kart{display:flow-root}}
.sahne .kart .ger{transform:none}@media(max-width:820px){#dokun{min-height:1190px}#dokun>picture>img{object-position:78% 50%}}
h1{font-family:Marcellus,serif!important}
.k:focus-visible{outline:0;box-shadow:none}@media(max-height:500px) and (min-aspect-ratio:13/10){#giris{min-height:100vh}#giris .ic,[dir] #giris .ic{padding-block:18px 40px!important;align-self:center}h1,h1:lang(hi),h1:lang(ru){font-size:44px!important;max-width:none!important}#giris p{font-size:16px!important;margin-top:10px}.sahne h1::after{margin-top:10px}.sira{margin-top:14px}.dug,.dug:is(:lang(ar),:lang(fa)){padding:14px 28px;font-size:20px}}@media(prefers-reduced-motion:reduce){:host{transition:none}}`;
const GOVDE=`<header><div class="ic"><select id="dil" aria-label="Dil"></select></div></header>
<main>
<section class="sahne" id="giris"><img src="hikaye/gunduz.webp" alt=""><div class="ic">
<h1 lang="en" data-t="ad">Windseed Garden</h1>
<p data-t="alt">Dünyanın dört bir yanından gelen gerçek çiçeklerin arasında, kendi gözünden gezdiğin sakin bir bahçe.</p>
<div class="sira"><button class="dug" type="button" data-t="gir">Bahçeye gir</button></div></div>
</section>

<section id="masal"><div class="ic"><div>
<h2 data-t="m0">Rüzgârın getirdiği bahçe</h2>
<p data-t="m1">Rüzgâr dünyayı dolaşırken uğradığı her yerden bir tohum aldı: Toroslar’dan kardelen, Himalayalar’dan mavi haşhaş, Güney Afrika’dan protea.</p>
<p data-t="m2">Sonra hepsini aynı toprağa bıraktı. Uzak diyarların çiçekleri yan yana açtı, ortaya kocaman bir bahçe çıktı.</p>
<p data-t="m3">Şimdi kapısı sana açık. İçinde dolaş, merak ettiğin çiçeğe dokun, öğrendiğin her adı defterine ekle. İstersen bahçeye kendi seçtiğin adı ver, onu sevdiğin birine ada.</p></div>
<figure><div class="cerceve"><img loading="lazy" src="hikaye/kapi.webp" width="1280" height="720" alt=""></div></figure></div></section>

<section class="sahne" id="dokun"><picture><source media="(max-width:820px)" srcset="hikaye/el-dik.webp"><img loading="lazy" src="hikaye/el.webp" alt=""></picture><div class="ic">
<h2 data-t="d0">Merak ettiğin çiçeğe dokun</h2>
<p data-t="d1">Elini uzattığında çiçek sana adını, nereden geldiğini ve ne zaman açtığını anlatır.</p>
<div class="kart"><b data-t="k0">Ayçiçeği</b><i lang="la">Helianthus annuus</i><img loading="lazy" class="ger" src="hikaye/aycicegi.webp" width="640" height="480" alt=""><p data-t="k1">Genç bitkiler güneşi izler, olgun çiçekler doğuya bakar. Tohumları altın orana yakın sarmallarla dizilir.</p><dl><dt data-t="k2">Anavatanı</dt><dd data-t="k3">Kuzey Amerika</dd><dt data-t="k4">Çiçeklenme</dt><dd data-t="k5">Temmuz – Eylül</dd></dl></div></div></section>

<section id="defter"><div class="ic"><div class="ust"><h2 data-t="n0">Bulduğun çiçekler defterine eklenir</h2><p data-t="n1">Defterinde yalnızca kendi bulduğun çiçekler yer alır. Bahçede kaç tür olduğunu görürsün, hangileri olduğunu ise gezerek keşfedersin.</p></div>
<div class="sayfa" id="sayfa"></div><p class="kalan" data-t="n2">Burada altısını görüyorsun. Keşfedilecek 88 tür daha var.</p></div></section>

<section class="sahne" id="aksam"><img loading="lazy" src="hikaye/batim.webp" alt=""><div class="ic"><h2 data-t="a0">Akşam da gezebilirsin</h2><p data-t="a1">Ne süre var ne puan, kaybetmek de yok. Hafif bir rüzgâr eser, arkada piyano çalar. İster gün batımında gez, ister yıldızların altında.</p></div></section>

<section class="sahne" id="gece"><img loading="lazy" src="hikaye/gece.webp" alt=""><div class="ic"><div class="son"><h2 data-t="g0">Bahçe seni bekliyor</h2><p data-t="g1">Geceleri ateşböcekleri, henüz bulmadığın çiçeklerin üstünde parlar. Kurulum gerekmez, kapıdan girmen yeter.</p><div class="sira"><button class="dug" type="button" data-t="gir">Bahçeye gir</button></div></div>
<footer id="alt"></footer></div></section>
</main>`;
{
const D=document,ev=D.createElement('div'),G=ev.attachShadow({mode:'open'}),$=i=>G.getElementById(i);
ev.id='hikaye';G.innerHTML='<style>'+CSS+'</style><div class="k" tabindex="-1">'+GOVDE+'</div>';D.body.append(ev);const H=G.querySelector('.k');
const L=METIN,K='ad alt gir m0 m1 m2 m3 d0 d1 k0 k1 k2 k3 k4 k5 n0 n1 n2 a0 a1 g0 g1'.split(' ');
const C=[['kardelen','Galanthus elwesii'],['mavihashas','Meconopsis betonicifolia'],['protea','Protea cynaroides'],['carkifelek','Passiflora caerulea'],['suseni','Iris × germanica'],['colbezelyesi','Swainsona formosa']];
const F={ja:['Shippori Mincho','Zen Kaku Gothic New:wght@400;500;700'],zh:['Noto Serif SC','Noto Sans SC:wght@400;500;700'],ko:['Gowun Batang','Gowun Dodum'],hi:['Tiro Devanagari Hindi','Mukta:wght@400;500;700'],ru:['Forum'],ar:['Markazi Text','Vazirmatn:wght@400;500;700'],fa:['Markazi Text','Vazirmatn:wght@400;500;700']},yuklu={};
const font=d=>{const f=F[d]||[];if(f[0]&&!yuklu[d]){yuklu[d]=1;const l=D.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?'+f.map(x=>'family='+x.replace(/ /g,'+')).join('&')+'&display=swap';D.head.append(l)}
['--el','--govde'].forEach((v,i)=>{H.style.removeProperty(v);if(f[i])H.style.setProperty(v,'"'+f[i].split(':')[0]+'",'+getComputedStyle(H).getPropertyValue(v))})};
$('dil').innerHTML=Object.keys(L).map(d=>`<option value="${d}">${L[d].ad}</option>`).join('');
$('alt').innerHTML=Object.keys(L).map(d=>`<button type="button" data-d="${d}" lang="${d}">${L[d].ad}</button>`).join('');
const yaz=d=>{const T=L[d];H.lang=d=='zh'?'zh-Hans':d=='pt'?'pt-BR':d;H.dir=T.yon||'ltr';font(d);$('dil').value=d;$('dil').setAttribute('aria-label',T.s);G.querySelectorAll('[data-d]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.d==d));G.querySelectorAll('[data-t]').forEach(e=>e.textContent=T.t[K.indexOf(e.dataset.t)]);
$('sayfa').innerHTML=C.map((c,i)=>`<div><img loading="lazy" src="hikaye/${c[0]}.webp" alt="" width="360" height="480"><b>${T.c[i]}</b><i lang="la" dir="ltr">${c[1]}</i><span>${T.b[i]}</span></div>`).join('')};
let dil;try{dil=localStorage.getItem('bahce-dil')}catch(e){}
if(!L[dil])dil=[...(navigator.languages||[]),navigator.language||''].map(x=>x.slice(0,2).toLowerCase()).find(x=>L[x])||'en';
yaz(dil);
// seçilen dil bahçeye de geçer: bahçe yüklendiyse hemen, yüklenmediyse açılırken
const sec=d=>{yaz(d);window.HIKAYE_DIL=d;try{localStorage.setItem('bahce-dil',d)}catch(x){}const s=D.getElementById('dil');if(s&&s.options.length&&s.value!=d){s.value=d;s.dispatchEvent(new Event('change'))}};$('dil').onchange=e=>sec(e.target.value);$('alt').onclick=e=>{const b=e.target.closest('[data-d]');if(b)sec(b.dataset.d)};
const ek=(s,k,n,f)=>{for(let i=0;i<n;i++){const e=D.createElement('span');e.className=k;e.style.cssText=f(i);$(s).append(e)}};
ek('giris','yap',9,i=>`--x:${-12+i*11}%;--s:${14+i*5%8}s;--g:-${i*7%16}s`);
ek('gece','ates',9,i=>`--x:${6+i*37%88}%;--y:${56+i*17%30}%;--s:${3+i%4}s`);
// Hikâye açıkken bahçe arkada sessizce yüklenir; düğmeye basılınca hikâye bellekten de kalkar.
const arka=v=>['tuval','acilis','ust'].forEach(i=>{const e=D.getElementById(i);if(e)e.inert=v});
window.HIKAYE=true;D.documentElement.classList.add('hikayede');addEventListener('DOMContentLoaded',()=>{if(window.HIKAYE)arka(true)});H.focus({preventScroll:true});
G.querySelectorAll('.dug').forEach(b=>b.onclick=()=>{if(!window.HIKAYE)return;window.HIKAYE=false;arka(false);D.documentElement.classList.remove('hikayede');ev.classList.add('cik');const g=D.getElementById('gir');setTimeout(()=>g&&g.focus({preventScroll:true}),80);setTimeout(()=>ev.remove(),950)});
}
}
