// English texts: [id, name, native range, habitat, note]. Same ids as veri.js. A new language is one more file like this.
const EN = [
['lale','Tulip','Central Asian steppes and Anatolia','Sunny, well-drained soil with cold winters','The emblem of Ottoman gardens. It reached Europe from Anatolia in the 16th century and became a craze in the Netherlands.'],
['gelincik','Common poppy','Mediterranean region, Europe and Western Asia','Field edges and open sunny ground','Its silky petals often fall within a day, yet one plant can open hundreds of flowers in a season.'],
['lavanta','Lavender','Mountains of the western Mediterranean','Sunny, dry limestone slopes','The scent comes from tiny oil glands on the flower. In Türkiye the fields of Kuyucak village in Isparta are famous for it.'],
['terslale','Crown imperial','Southeastern Anatolia to the Himalayan foothills','Mountain slopes and rocky meadows','Large drops of nectar shine inside its hanging bells, so in Türkiye it is also called the weeping bride.'],
['sumbul','Hyacinth','Southern Türkiye, Syria and Lebanon','Rocky slopes and sunny gardens','Every garden hyacinth grown today descends from this eastern Mediterranean species.'],
['anemon','Poppy anemone','Mediterranean coasts','Olive groves and meadows with mild winters','Its Turkish name means Manisa tulip, though it is no tulip. It is one of the first signs of spring on the Aegean.'],
['nergis','Poet’s daffodil','Southern and Central Europe','Damp mountain meadows','Known by its small yellow crown with a red rim. The name recalls Narcissus, who gazed at his own reflection.'],
['kardelen','Greater snowdrop','Türkiye, the Aegean islands and the Balkans','Mountain woods and cool stony slopes','It flowers through the snow. Trade in its bulbs is controlled under the CITES convention.'],
['gul','Damask rose','An old hybrid from Western and Central Asia','Sunny uplands with cool nights','One kilo of rose oil takes several tonnes of petals, picked at dawn before the scent fades.'],
['siklamen','Ivy-leaved cyclamen','Around the Mediterranean and western Türkiye','Under trees and on shady rocks','Its petals sweep backwards. After flowering the stalk coils like a spring and lowers the seed to the soil.'],
['safran','Saffron crocus','Eastern Mediterranean; known only in cultivation','Sunny soil with dry summers','The world’s costliest spice comes from its three red stigmas. One gram needs about 150 flowers.'],
['ranunkulus','Persian buttercup','Eastern Mediterranean and Southwest Asia','Places with mild winters and moist springs','Layer upon layer of paper-thin petals. The wild form has only a few.'],
['aslanagzi','Snapdragon','Western and central Mediterranean','Old walls and rocky places','Squeeze the sides and the flower opens like a mouth. Only strong insects such as bumblebees can push in.'],
['gulhatmi','Hollyhock','An old garden plant with Western Asian roots','Sunny walls and village gardens','Flowers open in turn from bottom to top, so one stem stays in bloom for weeks.'],
['zakkum','Oleander','Mediterranean basin to South Asia','Stream beds and warm coasts','Beautiful, but every part is poisonous. It flowers all summer even in dry stream beds.'],
['morormangulu','Pontic rhododendron','Black Sea coasts, the Caucasus, also southern Spain and Portugal','Moist mountain woods on acid soil','It paints the slopes of the eastern Black Sea purple. In Britain and Ireland it is treated as invasive.'],
['sariormangulu','Yellow azalea','Around the Black Sea, the Caucasus and Eastern Europe','Woodland clearings on acid soil','Strongly and sweetly scented. “Mad honey” made from its nectar can cause poisoning.'],
['kizilormangulu','Tree rhododendron','Himalayas, southern India and Sri Lanka','Mountain forests at 1,500 to 3,500 metres','The national flower of Nepal, where it is called lali gurans. In spring it turns whole hillsides crimson.'],
['erguvan','Judas tree','Eastern Mediterranean and Türkiye','Limestone slopes and scrubland','Flowers burst straight from branches and trunk before the leaves. It colours the Bosphorus every spring.'],
['papatya','Common daisy','Europe and Western Asia','Meadows and lawns','What looks like one flower is a gathering of over a hundred tiny ones. It closes at night and opens each morning.'],
['unutmabeni','Forget-me-not','Europe and Western Asia','Damp woodland clearings and stream banks','Buds are pink, open flowers sky blue. Its name means “do not forget me” in many languages.'],
['dugun','Meadow buttercup','Europe and northern Asia','Damp meadows','Its petals shine like a mirror because a thin layer of air inside them reflects the light.'],
['muge','Lily of the valley','Europe and Western Asia','Cool, shady woods','Given for luck in France on the first of May. It looks delicate, but every part is poisonous.'],
['yuksukotu','Foxglove','Western and southwestern Europe','Woodland edges on acid soil','Spots inside guide the bees. It is poisonous; the heart drug digoxin comes from its relative Digitalis lanata.'],
['edelvays','Edelweiss','Alps, Carpathians and Pyrenees','Rocky meadows at 1,800 to 3,000 metres','The white star is made of woolly leaves whose hairs protect it from cold and strong sun.'],
['peygamber','Cornflower','Southeastern Europe and the Near East','Wheat fields','Its blue gave a colour its name in many languages. It is regarded as a national flower of Germany.'],
['hercai','Heartsease','Europe and Western Asia','Meadows and cultivated land','One of the ancestors of today’s large garden pansies. The lines on its face lead insects to nectar.'],
['cansumbulu','Common bluebell','Atlantic Europe, above all Britain','Old deciduous woods','Nearly half of the world’s population grows in Britain, where it turns spring woods into a blue lake.'],
['cancicegi','Peach-leaved bellflower','Europe and Western Asia','Open woods and meadows','The genus name means “little bell” in Latin. Türkiye is among the richest countries for bellflower species.'],
['haseki','Columbine','Europe','Woodland edges in half shade','Nectar hides in its hooked spurs, where only long-tongued bees can reach it.'],
['cuha','Primrose','Western and southern Europe, Türkiye','Damp woodland floors and stream banks','Its name means “first”. A purple and pink subspecies lives in the Black Sea woods.'],
['karanfil','Carnation','Mediterranean Europe','Sunny, chalky soil','A favourite motif of İznik tiles. It smells of cloves, though the two plants are not related.'],
['suseni','Bearded iris','A natural hybrid from the eastern Mediterranean','Sunny, well-drained slopes','Named after Iris, goddess of the rainbow. Its rootstock is dried for years to make perfume.'],
['hezaren','Alpine delphinium','The Alps to Siberia','Cool mountain meadows','Its bud was likened to a dolphin, hence the Greek name. The plant is poisonous.'],
['muskari','Grape hyacinth','Southeastern Europe and Türkiye','Meadows and open woods','Its stacked little bells look like a bunch of grapes. Come close to see the white rim on each.'],
['noelgulu','Christmas rose','Alps and northern Balkans','Mountain woods on limestone','It flowers in midwinter, sometimes under snow. Despite the name it is a relative of the buttercup.'],
['funda','Heather','Europe and northern Anatolia','Poor, acid soil','It turns the Scottish hills purple in late summer. Its honey is dark and strong.'],
['sakura','Japanese cherry','Japan, Korea and China','Mild slopes and parks','Gathering under the blossom in Japan is called hanami. The flowers last only a week or two.'],
['ortanca','Bigleaf hydrangea','Japan','Moist coasts in half shade','Soil changes its colour: blue in acid soil, pink in chalky soil.'],
['sakayik','Chinese peony','Central and East Asia','Deep soil with cold winters','Grown in China for many centuries. A plant can live in one place for more than fifty years.'],
['kasimpati','Chrysanthemum','China','Sunny gardens','It adorns the seal of the Japanese imperial family. It flowers as the days grow shorter.'],
['kamelya','Camellia','Japan, Korea and eastern China','Acid woodland soil in half shade','A close relative of the tea plant. The flower drops whole, not petal by petal.'],
['morsalkim','Chinese wisteria','China','Sunny walls and pergolas','Known for scented clusters hanging from pergolas. Some plants have lived for over a century.'],
['kanayankalp','Bleeding heart','Siberia, northern China, Korea and Japan','Cool, moist half shade','Hearts hang in a row from an arching stem. The leaves vanish in summer heat and return in spring.'],
['kaplanzambagi','Tiger lily','China, Korea and Japan','Sunny slopes','Small black bulbils on the stem fall and become new plants. It is highly poisonous to cats.'],
['orkide','Moon orchid','Southeast Asia to northern Australia','Tree trunks in rainforest','It lives on trees, not in soil. It is one of the national flowers of Indonesia.'],
['yasemin','Common jasmine','Caucasus and Iran to the Himalayas','Sunny, sheltered slopes','Its scent grows stronger in the evening. It is the national flower of Pakistan.'],
['balon','Balloon flower','Eastern Siberia, China, Korea and Japan','Grassy slopes','Its buds swell like small balloons before opening. The root is eaten in Korean cooking.'],
['cingulu','Chinese hibiscus','Tropical Asia','Warm, moist, sunny gardens','Each flower usually lasts one day. It is the national flower of Malaysia.'],
['manolya','Yulan magnolia','Central and eastern China','Temperate woods','Magnolias are an ancient group that appeared before bees; beetles were among their first pollinators.'],
['mavihashas','Himalayan blue poppy','Southeastern Tibet, Yunnan and northern Myanmar','Cool, misty meadows above 3,000 metres','It has a true sky blue, which is rare among plants. It cannot stand hot summers.'],
['devsogan','Giant onion','Central and Southwest Asia','Sunny places with dry summers','A relative of the kitchen onion. Its globe holds hundreds of star-shaped flowers.'],
['likoris','Red spider lily','China, Korea and Nepal','Edges of rice fields','In Japan it opens around the autumn equinox. Flowers come first; the leaves follow later.'],
['cennetkusu','Bird of paradise','South Africa','Coastal scrub and river banks','When a bird lands on the blue part, its weight exposes the pollen, which it carries off on its feet.'],
['protea','King protea','Cape region, South Africa','Fynbos scrub','The national flower of South Africa. After fire it sprouts again from a thick underground stem.'],
['kala','Calla lily','South Africa','Stream sides and marshes','The white part is a single leaf. The real flowers sit along the yellow rod in the middle.'],
['agapantus','African lily','Cape region, South Africa','Rocky, sandy slopes','Its name means “flower of love” in Greek. In spite of its common name it is not a lily.'],
['gerbera','Barberton daisy','South Africa and Eswatini','Sunny grassland','One of the best-selling cut flowers in the world. Most of its colours come from hybrids.'],
['glayol','Gladiolus','Tropical and southern Africa, Madagascar','Grassland and savanna','The name comes from the Latin for “little sword”, after its leaves. A main ancestor of garden gladioli.'],
['frezya','Freesia','Cape region, South Africa','Sunny slopes with wet winters','Flowers sit only on the upper side of a bending stem. The scent suggests citrus and honey.'],
['sardunya','Pelargonium','South Africa','Scrub and rock edges','A beloved balcony flower. The dark ring on its leaves inspired its Latin name.'],
['gazanya','Gazania','Coasts of South Africa and Mozambique','Dunes and rocky shores','It opens only in sunshine and closes under cloud and in the evening.'],
['fener','Red hot poker','Cape region, South Africa','Moist mountain slopes','Buds are red and turn yellow as they open, so the spike looks like a torch. Sunbirds love it.'],
['afrikamenekse','African violet','Tanzania and Kenya','Shady, damp rock faces','Common in homes, but in the wild it lives only in a small area. It is not related to true violets.'],
['aycicegi','Sunflower','North America','Sunny plains','Young plants follow the sun; mature flowers face east. The seeds form spirals close to the golden ratio.'],
['yildiz','Dahlia','Mountains of Mexico','Cool, sunny uplands','The national flower of Mexico. Tens of thousands of varieties exist today.'],
['kadife','Mexican marigold','Mexico','Sunny fields','On the Day of the Dead its petals mark paths; the scent is believed to guide the spirits.'],
['kozmos','Cosmos','Mexico','Poor, sunny soil','One of Japan’s favourite autumn flowers. It sways in the slightest breeze.'],
['zinya','Zinnia','Mexico','Warm, dry, sunny places','In 2016 a zinnia was brought into flower on the International Space Station.'],
['ekinezya','Purple coneflower','Central and eastern United States','Prairies and open woods','Named from the Greek for “hedgehog” after its spiny centre. Birds eat the seeds in winter.'],
['rudbekya','Black-eyed Susan','North America','Meadows and roadsides','State flower of Maryland. Its petals carry ultraviolet patterns that bees can see.'],
['lupin','Garden lupin','Western North America','Damp meadows and stream banks','Bacteria in its roots fix nitrogen in the soil. It can be invasive in Europe and New Zealand.'],
['kalifgelincik','California poppy','California and nearby areas','Dry, sunny slopes','The state flower of California. After wet winters it paints whole hills orange.'],
['ataturk','Poinsettia','Mexico and Central America','Mild, sheltered slopes','The red parts are not petals but leaves that change colour. In Türkiye it carries Atatürk’s name.'],
['amarilis','Amaryllis','South and Central America','Tropical and temperate woods','The flower stalk rises from a large bulb before the leaves. It can be made to bloom indoors in midwinter.'],
['petunya','White petunia','South America','Sunny grassland','A relative of the tomato and the potato. Its white flowers call moths at night with their scent.'],
['gunduzsefasi','Purple morning glory','Mexico and Central America','Hedges and field edges','It opens in the morning and fades by afternoon; the next day new flowers take its place.'],
['carkifelek','Blue passionflower','South America','Woodland edges and warm walls','A ring of blue, purple and white threads looks like a clock face. It is the national flower of Paraguay.'],
['kupe','Hardy fuchsia','Southern Chile and Argentina','Cool, moist stream banks','Hummingbirds pollinate its hanging flowers in the wild.'],
['flamingo','Flamingo flower','Colombia and Ecuador','Moist tropical forest','The glossy red heart is really a leaf; the flowers sit on the spike in the middle.'],
['plumerya','Frangipani','Mexico to Venezuela','Warm, dry slopes','Its scent is strongest at night, yet it has no nectar: it tricks the moths with perfume alone.'],
['agacmine','Lantana','Central and South America','Warm, sunny open ground','Flowers change colour with age, so yellow, orange and pink sit side by side in one head.'],
['begonvil','Bougainvillea','Brazil','Warm, sunny coasts','The coloured parts are papery leaves; the true flower is the little white tube in the middle.'],
['jakaranda','Jacaranda','Argentina and Bolivia','Mild, frost-free valleys','It turns city avenues purple, and the fallen flowers make a second carpet on the ground.'],
['altinakasya','Golden wattle','Southeastern Australia','Open eucalyptus woods','The national flower of Australia, which echoes the national colours, green and gold.'],
['firca','Crimson bottlebrush','Eastern Australia','Stream sides and swamps','The brush is not made of petals but of long red stamens.'],
['kanguru','Red and green kangaroo paw','Western Australia','Sandy, sunny plains','Its velvety red and green flowers look like paws. It is the emblem of Western Australia.'],
['waratah','Waratah','New South Wales, Australia','Open woods on sandstone','The emblem of New South Wales. Its name comes from the language of the Eora people around Sydney.'],
['saman','Strawflower','Australia','Open grassland and sandy places','Its petals rustle like paper even when alive, and keep their colour for years once dried.'],
['colbezelyesi','Sturt’s desert pea','Inland Australia','Dry, sandy plains','A black eye sits in its bright red flower. The seed can wait years for rain.'],
['flanel','Flannel flower','Eastern Australia','Sandy slopes around Sydney','It looks like a daisy but belongs to the carrot family, and feels as soft as cloth.'],
['banksiya','Scarlet banksia','Southern Western Australia','Deep white sand','Scarlet hooks stand in columns on a grey ground. Small marsupials and honeyeaters pollinate it.'],
['pohutukawa','Pōhutukawa','North Island of New Zealand','Rocky sea coasts','It flowers bright red in December, so it is called the New Zealand Christmas tree. It is sacred to Māori.'],
['tiare','Tiare','South Pacific islands','Warm, humid coasts','The emblem of Tahiti. Steeped in coconut oil it makes monoï oil.']
];
const FAM = {}; // Türkçe familya -> uluslararası (Latince) familya adı
`Zambakgiller Liliaceae,Haşhaşgiller Papaveraceae,Ballıbabagiller Lamiaceae,Kuşkonmazgiller Asparagaceae,Düğünçiçeğigiller Ranunculaceae,Nergisgiller Amaryllidaceae,Gülgiller Rosaceae,Çuhaçiçeğigiller Primulaceae,Süsengiller Iridaceae,Sinirotugiller Plantaginaceae,Ebegümecigiller Malvaceae,Zakkumgiller Apocynaceae,Baklagiller Fabaceae,Papatyagiller Asteraceae,Hodangiller Boraginaceae,Menekşegiller Violaceae,Çançiçeğigiller Campanulaceae,Karanfilgiller Caryophyllaceae,Fundagiller Ericaceae,Lotusgiller Nelumbonaceae,Ortancagiller Hydrangeaceae,Şakayıkgiller Paeoniaceae,Çaygiller Theaceae,Orkidegiller Orchidaceae,Zeytingiller Oleaceae,Manolyagiller Magnoliaceae,Strelitziagiller Strelitziaceae,Proteagiller Proteaceae,Yılanyastığıgiller Araceae,Turnagagasıgiller Geraniaceae,Çirişgiller Asphodelaceae,Gesneriagiller Gesneriaceae,Nilüfergiller Nymphaeaceae,Sütleğengiller Euphorbiaceae,Patlıcangiller Solanaceae,Kahkahaçiçeğigiller Convolvulaceae,Çarkıfelekgiller Passifloraceae,Küpeçiçeğigiller Onagraceae,Mineçiçeğigiller Verbenaceae,Gecesefasıgiller Nyctaginaceae,Zurnaçiçeğigiller Bignoniaceae,Mersingiller Myrtaceae,Haemodoragiller Haemodoraceae,Maydanozgiller Apiaceae,Kökboyasıgiller Rubiaceae`
  .split(',').forEach(s => { const [a, b] = s.split(' '); FAM[a] = b; });
const SOZ = [['Ocak','January'],['Şubat','February'],['Mart','March'],['Nisan','April'],['Mayıs','May'],['Haziran','June'],['Temmuz','July'],['Ağustos','August'],['Eylül','September'],['Ekim','October'],['Kasım','November'],['Aralık','December'],
  ['güney ilkbaharı','southern spring'],['Bölgeye göre değişir','Varies by region'],['Sıcak iklimde yıl boyu','All year in warm climates'],['Uygun koşulda yıl boyu','All year in good conditions'],['Türüne göre yıl boyu','Varies, all year round'],['Yıl boyu','All year'],
  ['Kış ve ilkbahar ağırlıklı','Mostly winter and spring'],['Kış sonu – ilkbahar','Late winter – spring'],['İlkbahar','Spring'],['ilkbahar','spring'],['Kış','Winter'],['Yaz','Summer'],['yaz','summer'],['sonbahar','autumn'],
  ['Su üstünde 1–1,5 m','1–1.5 m above water'],['Su yüzeyinin hemen üstünde','Just above the water'],['10 m’yi aşan sarmaşık','Climber, over 10 m'],['10 m’ye varan sarmaşık','Climber, up to 10 m'],['Birkaç metre, sarılıcı','Climber, a few metres'],['sarılıcı','climbing'],['yayılıcı','spreading'],['ağaç','tree']];
// tek kalıpla çevrilen '12 m’ye varan sarmaşık'
const on2 = f => s => s.startsWith('12 m’ye') ? f(s.replace('12', '10')).replace('10', '12').replace('۱۰', '۱۲') : f(s);
const cevir = on2(s => SOZ.reduce((a, [t, e]) => a.split(t).join(e), s).replace(/(\d),(\d)/g, '$1.$2'));
const DILLER = { tr: 'Türkçe', en: 'English', fr: 'Français', es: 'Español', it: 'Italiano', pt: 'Português (Brasil)', ru: 'Русский', ja: '日本語', zh: '中文', ko: '한국어', hi: 'हिन्दी', ar: 'العربية', fa: 'فارسی' };
const FOTO = { tr: ['Fotoğraf', 'Gerçekte böyle görünür', 'Fotoğraflar iNaturalist’ten, serbest lisanslı ve kırpılmış.'], en: ['Photo', 'How it looks in nature', 'Photos from iNaturalist, freely licensed and cropped.'], fr: ['Photo', 'Voici la vraie fleur', 'Photos d’iNaturalist, sous licence libre et recadrées.'], es: ['Foto', 'Así es en la naturaleza', 'Fotos de iNaturalist, con licencia libre y recortadas.'], it: ['Foto', 'Così è in natura', 'Foto da iNaturalist, con licenza libera e ritagliate.'], pt: ['Foto', 'Assim ela é na natureza', 'Fotos do iNaturalist, com licença livre e recortadas.'], ru: ['Фото', 'Так цветок выглядит в природе', 'Фотографии с iNaturalist, со свободной лицензией, кадрированы.'], ja: ['写真', '実物はこちら', '写真は iNaturalist の自由利用ライセンスのものを切り抜いて使用しています。'], zh: ['照片', '真实的样子', '照片来自 iNaturalist，采用自由许可，经过裁剪。'], ko: ['사진', '실제 모습이에요', '사진은 iNaturalist의 자유 라이선스 사진을 잘라 쓴 것입니다.'], hi: ['फ़ोटो', 'असल में यह ऐसा दिखता है', 'फ़ोटो iNaturalist से, मुक्त लाइसेंस वाली और काटी हुई।'], ar: ['الصورة', 'هكذا تبدو في الطبيعة', 'الصور من iNaturalist برخصة حرة، وقد قُصّت.'], fa: ['عکس', 'در طبیعت این‌گونه است', 'عکس‌ها از iNaturalist با مجوز آزاد هستند و برش خورده‌اند.'] };
const YAZI = { ru: ['Forum', 'Alegreya Sans'], ja: ['Shippori Mincho', 'Zen Kaku Gothic New:wght@400;500;700'], zh: ['Noto Serif SC', 'Noto Sans SC:wght@400;500;700'], ko: ['Gowun Batang', 'Gowun Dodum'], hi: ['Tiro Devanagari Hindi', 'Mukta:wght@400;500;700'], ar: ['Markazi Text', 'Vazirmatn:wght@400;500;700'], fa: ['Markazi Text', 'Vazirmatn:wght@400;500;700'] };
const yaziAdi = k => (YAZI[k] || ['Marcellus', 'Alegreya Sans']).map(a => a.split(':')[0]);
const BIRIM = { ru: ['см', 'м'], hi: ['सेमी', 'मी'], ar: ['سم', 'م'], fa: ['سانتی‌متر', 'متر'] };
// js/dil/<kod>.js dosyaları bunu çağırır: u arayüz satırları, c TURLER sırasıyla 'ad|anavatan|ortam|bilgi'
function dilKur(k, u, c) {
  const p = i => u[i].split('|'), [ses, sesAc, sesKapa, dil, gunduz, batim, gece, kapat, hepsi] = p(8), [yer, ort, zaman, boy] = p(16), b = p(20), z = p(21), ay = new Intl.DateTimeFormat(k + '-u-ca-gregory', { month: 'long' });
  ARAYUZ[k] = { baslik: u[0], alt: u[1], fareK: u[2], ipKilit: u[3], ipDevam: u[4], dokunK: u[5], gir: u[6], defter: u[7], ses, sesAc, sesKapa, dil, gunduz, batim, gece, kapat, hepsi, ara: u[9], sasirt: u[10], bos: u[11], bosDefter: u[12], sayac: u[13], yeni: u[14], yeniBulundu: u[15], yer, ort, zaman, boy, webgl: u[17], yukle: u[18], kunye: u[19], bolge: Object.fromEntries(Object.keys(BOLGELER).map((a, i) => [a, b[i]])) };
  const tr = ['ağaç', '10 m’yi aşan sarmaşık', '10 m’ye varan sarmaşık', 'Birkaç metre, sarılıcı', 'sarılıcı', 'yayılıcı', 'Bölgeye göre değişir', 'Sıcak iklimde yıl boyu', 'Uygun koşulda yıl boyu', 'Türüne göre yıl boyu', 'Yıl boyu', 'Kış ve ilkbahar ağırlıklı', 'Kış sonu – ilkbahar', 'İlkbahar', 'Yaz', 'Sonbahar', 'Kış', 'güney ilkbaharı'];
  const S = [...tr.map((a, i) => [a, z[i]]).sort((a, b) => b[0].length - a[0].length), ['ilkbahar', z[13].toLocaleLowerCase(k)], ['sonbahar', z[15].toLocaleLowerCase(k)], ['yaz', z[14].toLocaleLowerCase(k)], ...SOZ.slice(0, 12).map(([a], i) => [a, ay.format(new Date(2026, i, 15))])];
  const cv = on2(s => { const y = []; for (const [a, e] of S) s = s.split(a).join('\u0001' + (y.push(e) - 1) + '\u0002'); s = s.replace(/\u0001(\d+)\u0002/g, (_, i) => y[i]); if (/^(ja|zh|ko|hi|ar|fa)$/.test(k)) s = s.replace(/(\d),(\d)/g, '$1.$2'); const B = BIRIM[k]; return B ? s.replace(/(\d) cm/g, '$1 ' + B[0]).replace(/(\d) m(?![\p{L}])/gu, '$1 ' + B[1]) : s; });
  TURLER.forEach((t, i) => { const [ad, yer, ort, bilgi] = c[i].split('|'); t[k] = { ad, fam: FAM[t.fam], yer, ort, bilgi, zaman: cv(t.zaman), boy: cv(t.boy) }; });
}
const enMap = Object.fromEntries(EN.map(a => [a[0], a]));
TURLER.forEach(t => {
  const e = enMap[t.id];
  t.tr = { ad: t.ad, fam: t.fam, yer: t.yer, ort: t.ort, zaman: t.zaman, boy: t.boy, bilgi: t.bilgi };
  t.en = { ad: e[1], fam: FAM[t.fam], yer: e[2], ort: e[3], zaman: cevir(t.zaman), boy: cevir(t.boy), bilgi: e[4] };
});
const ARAYUZ = {
  tr: { baslik:'Dünya çiçek bahçesi', alt:'Yürü, rüzgârı dinle, merak ettiğin çiçeğe dokun.', fareK:'W ileri, S geri, A sola, D sağa. Shift ile koş. Fareyle etrafına bak, çiçeğe dokunmak için tıkla.', ipKilit:'Esc: fareyi bırak    J: çiçek defteri', ipDevam:'Bahçeye dönmek için tıkla', dokunK:'Yürümek için sol alttaki halkayı, bakmak için ekranı sürükle. Tanımak için çiçeğe dokun.',
    gir:'Bahçede yürü', defter:'Çiçek defteri', ses:'Ses', sesAc:'Sesi aç', sesKapa:'Sesi kapat', dil:'Dil', gunduz:'Gündüz', batim:'Gün batımı', gece:'Gece', kapat:'Kapat', ara:'Bulduğun çiçeklerde ara', gotur:'Yanına git', gorulen:'tanıdığın çiçek', hepsi:'Hepsi', sasirt:'Bulduğum birine götür', bos:'Defterinde bu aramayla eşleşen çiçek yok.', bosDefter:'Defterin henüz boş. Bahçede yürü, bir çiçeğe dokun; bulduğun her çiçek buraya yazılır.', sayac:'Bahçedeki %b türden %a tanesini buldun', yeni:'Henüz bulmadığın bir çiçek', yeniBulundu:'Deftere eklendi: %a / %b',
    yer:'Anavatanı', ort:'Yetiştiği yer', zaman:'Çiçeklenme', boy:'Boyu', fam:'Ailesi', webgl:'Bahçe 3D çizim (WebGL) istiyor, ama bu tarayıcıda kapalı görünüyor. Başka bir tarayıcı ya da cihazla dene.', yukle:'Bahçe hazırlanıyor', kunye:'Müzik bu bahçe için yazıldı. Piyano sesleri: Salamander Grand Piano V3, Alexander Holm, CC BY 3.0.',
    bolge: BOLGELER },
  en: { baslik:'Garden of the world', alt:'Walk, listen to the wind, touch any flower you wonder about.', fareK:'W forward, S back, A left, D right. Hold Shift to run. Move the mouse to look, click to touch a flower.', ipKilit:'Esc: free the mouse    J: flower journal', ipDevam:'Click to return to the garden', dokunK:'Drag the ring at lower left to walk, drag the screen to look. Tap a flower to meet it.',
    gir:'Walk in the garden', defter:'Flower journal', ses:'Sound', sesAc:'Turn sound on', sesKapa:'Turn sound off', dil:'Language', gunduz:'Daylight', batim:'Sunset', gece:'Night', kapat:'Close', ara:'Search the flowers you found', gotur:'Go there', gorulen:'flowers you have met', hepsi:'All', sasirt:'Take me to one I found', bos:'No flower in your journal matches this search.', bosDefter:'Your journal is still empty. Walk around and touch a flower; each one you find is written here.', sayac:'You have found %a of the %b species in the garden', yeni:'A flower you have not found yet', yeniBulundu:'Added to your journal: %a / %b',
    yer:'Native to', ort:'Grows in', zaman:'Flowers', boy:'Height', fam:'Family', webgl:'The garden needs 3D drawing (WebGL), which seems to be off in this browser. Try another browser or device.', yukle:'Preparing the garden', kunye:'Music written for this garden. Piano sounds: Salamander Grand Piano V3 by Alexander Holm, CC BY 3.0.',
    bolge: { anadolu:'Anatolia and the Mediterranean', avrupa:'Europe', asya:'Asia', afrika:'Africa', amerika:'The Americas', okyanusya:'Australia and Oceania' } }
};

// Ziyaretçinin bahçesine verdiği ad: yalnızca kendi tarayıcısında durur
// Sitenin adı tek yerde; değişirse yalnızca burası ve index.html başlığı değişir (boş bırakılırsa her dilin kendi başlığı görünür)
const SITE_ADI = 'Windseed Garden';
// [ad ver, adı değiştir, başlık, ad örneği, ithaf etiketi, anısına kalıbı, için kalıbı, açıklama, kaydet, adı kaldır, isteğe bağlı]
const ADLIK = {
  tr: ['Bahçene bir ad ver', 'Bahçenin adını değiştir', 'Bahçenin adı', 'Ada’nın bahçesi', 'İthaf satırı', '% anısına', '% için', 'Ad kapının üstünde yazar. Yalnızca bu tarayıcıda saklanır, senden başkası görmez.', 'Kaydet', 'Adı kaldır', 'istersen'],
  en: ['Give your garden a name', 'Change the garden’s name', 'Name of the garden', 'Ada’s garden', 'Dedication', 'In memory of %', 'For %', 'The name is written above the gate. It is kept only in this browser; no one else sees it.', 'Save', 'Remove the name', 'optional'],
  fr: ['Donner un nom à ton jardin', 'Changer le nom du jardin', 'Nom du jardin', 'Le jardin d’Ada', 'Dédicace', 'En mémoire de %', 'Pour %', 'Le nom est inscrit au-dessus du portail. Il reste dans ce navigateur, personne d’autre ne le voit.', 'Enregistrer', 'Retirer le nom', 'facultatif'],
  es: ['Dale un nombre a tu jardín', 'Cambiar el nombre del jardín', 'Nombre del jardín', 'El jardín de Ada', 'Dedicatoria', 'En memoria de %', 'Para %', 'El nombre se lee sobre la puerta. Se guarda solo en este navegador; nadie más lo ve.', 'Guardar', 'Quitar el nombre', 'opcional'],
  it: ['Dai un nome al tuo giardino', 'Cambia il nome del giardino', 'Nome del giardino', 'Il giardino di Ada', 'Dedica', 'In memoria di %', 'Per %', 'Il nome è scritto sopra il cancello. Resta solo in questo browser, nessun altro lo vede.', 'Salva', 'Togli il nome', 'facoltativa'],
  pt: ['Dê um nome ao seu jardim', 'Mudar o nome do jardim', 'Nome do jardim', 'Jardim da Ada', 'Dedicatória', 'Em memória de %', 'Para %', 'O nome aparece acima do portão. Fica guardado só neste navegador; ninguém mais vê.', 'Salvar', 'Tirar o nome', 'opcional'],
  ru: ['Дать саду имя', 'Изменить имя сада', 'Имя сада', 'Сад Ады', 'Посвящение', 'Памяти %', 'Для %', 'Имя написано над воротами. Оно хранится только в этом браузере, больше его никто не видит.', 'Сохранить', 'Убрать имя', 'необязательно'],
  ja: ['庭に名前をつける', '庭の名前を変える', '庭の名前', 'あおいの庭', '添えることば', '%を偲んで', '%へ', '名前は門の上に書かれます。このブラウザだけに保存され、ほかの人には見えません。', '保存', '名前を外す', '任意'],
  zh: ['给花园取个名字', '更改花园的名字', '花园的名字', '小雨的花园', '题献', '纪念%', '献给%', '名字会写在园门上方。只保存在这个浏览器里，别人看不到。', '保存', '去掉名字', '可不填'],
  ko: ['정원에 이름 붙이기', '정원 이름 바꾸기', '정원 이름', '하늘이의 정원', '헌사', '%님을 기억하며', '%님께', '이름은 문 위에 적혀요. 이 브라우저에만 저장되고 다른 사람에게는 보이지 않아요.', '저장', '이름 지우기', '선택'],
  hi: ['अपने बाग़ को नाम दें', 'बाग़ का नाम बदलें', 'बाग़ का नाम', 'आशा का बाग़', 'समर्पण', '% की याद में', '% के लिए', 'नाम द्वार के ऊपर लिखा जाता है। यह केवल इसी ब्राउज़र में रहता है, और कोई इसे नहीं देखता।', 'सहेजें', 'नाम हटाएँ', 'वैकल्पिक'],
  ar: ['سمِّ حديقتك', 'تغيير اسم الحديقة', 'اسم الحديقة', 'حديقة ندى', 'إهداء', 'في ذكرى %', 'إلى %', 'يُكتب الاسم فوق البوابة. يُحفظ في هذا المتصفح فقط ولا يراه أحد غيرك.', 'حفظ', 'إزالة الاسم', 'اختياري'],
  fa: ['نامی برای باغت بگذار', 'تغییر نام باغ', 'نام باغ', 'باغ آدا', 'تقدیم‌نامه', 'به یاد %', 'برای %', 'نام بالای دروازه نوشته می‌شود. فقط در همین مرورگر می‌ماند و کس دیگری آن را نمی‌بیند.', 'ذخیره', 'برداشتن نام', 'اختیاری']
};
// yazının kendi alfabesine göre yazı tipi
const yaziDili = (s, d) => /[\u3040-\u30ff]/.test(s) ? 'ja' : /[\uac00-\ud7af\u1100-\u11ff]/.test(s) ? 'ko' : /[\u4e00-\u9fff]/.test(s) ? (d == 'ja' ? 'ja' : 'zh') : /[\u0900-\u097f]/.test(s) ? 'hi' : /[\u0600-\u06ff]/.test(s) ? (d == 'fa' ? 'fa' : 'ar') : /[\u0400-\u04ff]/.test(s) ? 'ru' : 'en';
