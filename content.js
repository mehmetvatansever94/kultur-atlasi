// Yeni ülke veya konu eklemek için yalnızca bu dosyayı düzenle.
// Hazır fotoğraf/çizim eklemek için dosyayı gorseller/ içine koy ve yolunu
// aşağıdaki GORSELLER listesine yaz. Listede yoksa art.js çizimi gösterilir.
window.GORSELLER = ['gorseller/cay.jpg','gorseller/baklava.jpg','gorseller/kahve.jpg','gorseller/cini.jpg','gorseller/ebru.jpg','gorseller/hali.jpg'];
window.CONTENT = [
 { id:'tr', name:'Türkiye', art:'cini', image:'gorseller/turkiye.jpg', topics:[
  { id:'yemek', name:'Yemek ve içecek', color:'#C8432B',
    cards:[
     { title:'Çay', sub:'Her anın eşlikçisi', art:'cay', image:'gorseller/cay.jpg', text:'İnce belli bardakta, tavşan kanı kırmızısıyla gelir. İlk yudum sıcacık ve hafif buruktur; şekerle yumuşar. Çayın büyük bölümü Rize çevresinde yetişir.' },
     { title:'Baklava', sub:'İncecik kat kat hamur', art:'baklava', image:'gorseller/baklava.jpg', text:'Çatalı batırınca ince katlar çıtırdar, ağzına şerbet ve tereyağı yayılır, ardından Antep fıstığı gelir. Gaziantep baklavası AB’de coğrafi işaretle korunur.' },
     { title:'Türk kahvesi', sub:'Bir fincan sohbet', art:'kahve', image:'gorseller/kahve.jpg', text:'Koyu, yoğun ve köpüklü: ilk yudumda kavrulmuş, hafif acı, bitter çikolatayı andıran bir tat gelir. Dibindeki telve içilmez. Geleneği 2013’te UNESCO listesine girdi.' },
     { title:'Çay şampiyonu', sub:'Bunu biliyor muydun?', surprise:true, art:'bardaklar', text:'Sabah kahvaltıda, iş arasında, misafirlikte… Türkiye’de kişi başına yılda 3 kilodan fazla çay tüketilir ve bu, dünya birinciliği olarak gösterilir.' }
    ],
    words:[
     { a:'BAKLAVA', clue:'Kat kat hamur, fıstık ve şerbet', art:'baklava' },
     { a:'KAHVE', clue:'Cezvede telvesiyle pişer', art:'kahve' },
     { a:'RİZE', clue:'Çayıyla ünlü Karadeniz şehri', art:'cay' }
    ],
    cross:[
     ['BAKLAVA','Şerbetli, kat kat tatlı'],['KAHVE','Telvesiyle içilen içecek'],['CEZVE','Kahvenin pişirildiği kap'],
     ['ŞERBET','Baklavaya dökülen tatlı sıvı'],['FISTIK','Antep’in ünlü yeşil lezzeti'],['TELVE','Fincanın dibinde kalan'],
     ['RİZE','Çayıyla ünlü şehir'],['ÇAY','İnce belli bardakta içilir']
    ],
    quiz:[
     { q:'Çay en çok hangi bardakta içilir?', o:['İnce belli bardak','Porselen kupa','Metal tas'], r:0, e:'İnce belli bardak çayın rengini gösterir.' },
     { q:'Türk kahvesi neyin içinde pişirilir?', o:['Demlik','Cezve','Güveç'], r:1, e:'Cezvede, kısık ateşte, telvesiyle birlikte pişirilir.' },
     { q:'Çay en çok hangi ilimizde yetişir?', o:['Konya','Rize','Mersin'], r:1, e:'Nemli Karadeniz iklimi çaya çok uygundur.' }
    ] },
  { id:'sanat', name:'Sanat', color:'#14858A',
    cards:[
     { title:'İznik çinisi', sub:'Ateşten çıkan bahçe', art:'cini', image:'gorseller/cini.jpg', text:'Süt beyazı zeminde kobalt mavisi, turkuaz ve kabarık mercan kırmızısı parlar; parmağını gezdirsen camsı ve serin gelir. En parlak dönemi 16. yüzyıldı.' },
     { title:'Ebru', sub:'Suyun üstüne resim', art:'ebru', image:'gorseller/ebru.jpg', text:'Boya damlası suya düşer, halka halka açılır; bir iğneyle çekince laleye dönüşür. Kâğıda bir kez alınan desen bir daha aynen yapılamaz. 2014’te UNESCO listesine girdi.' },
     { title:'Halı ve kilim', sub:'İlmek ilmek hikâye', art:'hali', image:'gorseller/hali.jpg', text:'Halıda binlerce düğüm ayağının altında yumuşacık bir tüy olur; kilim ise düz ve incedir. Tezgâhta tarağın tok sesi duyulur. Hereke ipek halılarıyla ünlüdür.' },
     { title:'Lalenin yolculuğu', sub:'Bunu biliyor muydun?', surprise:true, art:'lale', text:'Bugün lale denince akla rengârenk Hollanda tarlaları gelir. Oysa lale, Batı Avrupa’ya 16. yüzyılda Osmanlı topraklarından ulaştı.' }
    ],
    words:[
     { a:'EBRU', clue:'Su üzerinde yapılan sanat', art:'ebru' },
     { a:'LALE', clue:'Çinilerin en sevilen çiçeği', art:'cini' },
     { a:'KİLİM', clue:'Düğümsüz, düz dokuma', art:'hali' }
    ],
    cross:[['KARANFİL','Laleyle birlikte çiniyi süsleyen çiçek'],['HEREKE','İpek halılarıyla ünlü yer'],['KİLİM','Düz dokuma yaygı'],['İZNİK','Çinisiyle ünlü ilçe'],['MOTİF','Dokumadaki anlamlı şekil'],['KİTRE','Ebru suyuna kıvam verir'],['EBRU','Suya boya serpme sanatı'],['LALE','16. yüzyıl çinisinin gözde çiçeği'],['İLMEK','Halıyı oluşturan düğüm']],
    quiz:[
     { q:'Ebru deseni nerede oluşturulur?', o:['Cam üzerinde','Kıvamlı suyun üzerinde','Taş üzerinde'], r:1, e:'Boyalar kıvamlı suyun yüzeyinde kalır, sonra kâğıda alınır.' },
     { q:'Kilimi halıdan ayıran nedir?', o:['Düğümsüz, düz dokunması','Yalnız ipekten olması','Boyasız olması'], r:0, e:'Halıda düğüm atılır; kilim düz dokumadır.' },
     { q:'İznik çinisi en parlak dönemini hangi yüzyılda yaşadı?', o:['12.','16.','20.'], r:1, e:'16. yüzyıl, İznik çiniciliğinin doruk dönemidir.' }
    ] },
  { id:'tarih', name:'Tarih', color:'#1E3A8A',
    cards:[
     { title:'Göbeklitepe', sub:'Taşa kazınan hayvanlar', art:'gobekli', text:'İnsandan uzun T biçimli taşların üstünde tilkiler, yılanlar, yaban domuzları kabarır. Yaklaşık 11 bin yıl önce, metal aletler yokken dikildiler. 2018’den beri UNESCO listesinde.' },
     { title:'Ayasofya', sub:'Dev bir kubbe', art:'ayasofya', text:'İçeri girince başını kaldırırsın: dev kubbe, altındaki pencerelerden süzülen ışıkla havada duruyormuş gibi görünür. 532–537 yıllarında, Justinianus döneminde yapıldı.' },
     { title:'Efes', sub:'Mermer sokaklar', art:'efes', text:'Ayağının altında aşınmış mermer, iki yanda sütunlar, karşında Celsus Kütüphanesi’nin yüksek cephesi. Artemis Tapınağı da bu kentteydi. 2015’te UNESCO listesine girdi.' },
     { title:'İlk sikkeler', sub:'Bunu biliyor muydun?', surprise:true, art:'sikke', text:'Avucunda fasulye tanesi gibi küçük, soluk sarı bir parça düşün: üstünde aslan başı. Lidyalılar bunları MÖ 7. yüzyılda altın-gümüş karışımı elektrondan bastı.' }
    ],
    words:[
     { a:'EFES', clue:'Artemis Tapınağı’nın antik kenti', art:'efes' },
     { a:'KUBBE', clue:'Ayasofya’nın ünlü örtüsü', art:'ayasofya' },
     { a:'LİDYA', clue:'İlk sikkeleriyle bilinen uygarlık', art:'sikke' }
    ],
    cross:[['ŞANLIURFA','Göbeklitepe’nin ili'],['ANADOLU','Lidya’nın da bulunduğu yarımada'],['ARTEMİS','Efes’teki ünlü tapınağın tanrıçası'],['ELEKTRON','Altın-gümüş alaşımı'],['LİDYA','Sikke basan uygarlık'],['SİKKE','Madeni para'],['KUBBE','Ayasofya’nın örtüsü'],['İZMİR','Efes’in yakınındaki il'],['EFES','Mermer sokaklı antik kent']],
    quiz:[
     { q:'Göbeklitepe hangi ildedir?', o:['Konya','Şanlıurfa','Çanakkale'], r:1, e:'Göbeklitepe Şanlıurfa’dadır.' },
     { q:'Artemis Tapınağı hangi antik kentteydi?', o:['Efes','Truva','Perge'], r:0, e:'Tapınak Efes’teydi.' },
     { q:'Elektron nedir?', o:['Bir mermer türü','Altın-gümüş alaşımı','Bir tapınak bölümü'], r:1, e:'İlk Lidya sikkeleri bu alaşımdan basıldı.' }
    ] },
  { id:'gelenek', name:'Gelenekler', color:'#E5A43A',
    cards:[
     { title:'Karagöz', sub:'Perdede gölge oyunu', art:'karagoz', text:'Mum ışığı gibi aydınlanan perdede renkli tasvirler zıplar, tef çalar, Karagöz lafı yanlış anlar, Hacivat sabırla düzeltir. 2009’da UNESCO listesine girdi.' },
     { title:'Kırkpınar', sub:'Yağlı güreş', art:'gures', text:'Davul zurna çalar, çayırda zeytinyağına bulanmış pehlivanlar kayıp duran rakibini tutmaya çalışır. Ödül altın kemer. Edirne’deki festival 2010’da UNESCO listesine girdi.' },
     { title:'Hıdırellez', sub:'Bahar ve dilek', art:'hidirellez', text:'Mayıs akşamı ateşin üstünden atlanır, gül dalının dibine dilekler bırakılır. Baharın gelişi kutlanır. 2017’de Kuzey Makedonya ile birlikte UNESCO listesine girdi.' },
     { title:'Islıkla konuşmak', sub:'Bunu biliyor muydun?', surprise:true, art:'kusdili', text:'Vadinin öbür yamacından tiz, kuş gibi bir ses gelir; aslında “Çaya gel” diyen bir komşudur. Giresun’un bazı köylerindeki “kuş dili” UNESCO listesindedir.' }
    ],
    words:[
     { a:'PERDE', clue:'Karagöz’ün sahnesi', art:'karagoz' },
     { a:'EDİRNE', clue:'Kırkpınar’ın şehri', art:'gures' },
     { a:'DİLEK', clue:'Hıdırellez’de tutulur', art:'hidirellez' }
    ],
    cross:[['KIRKPINAR','Ünlü yağlı güreş festivali'],['PEHLİVAN','Güreşçi'],['KARAGÖZ','Gölge oyununun adı ve kahramanı'],['HACİVAT','Karagöz’ün atıştığı arkadaşı'],['EDİRNE','Kırkpınar burada yapılır'],['PERDE','Gölge oyununda tasvirlerin göründüğü yer'],['BAHAR','Hıdırellez bunu karşılar'],['DİLEK','Hıdırellez’de tutulan şey'],['ISLIK','Kuş dilinin sesi']],
    quiz:[
     { q:'Karagöz’ün atıştığı karakter kimdir?', o:['Hacivat','Keloğlan','Nasreddin'], r:0, e:'Karagöz ile Hacivat ayrılmaz ikilidir.' },
     { q:'Kırkpınar güreşleri nerede yapılır?', o:['Bursa','Edirne','Antalya'], r:1, e:'Festival Edirne’dedir.' },
     { q:'“Kuş dili” nasıl konuşulur?', o:['El işaretiyle','Davulla','Islıkla'], r:2, e:'Sözcükler ıslıkla aktarılır.' }
    ] }
 ]},
 { id:'jp', name:'Japonya', art:'susi', image:'gorseller/japonya.jpg', topics:[
  { id:'yemek', name:'Yemek ve içecek', color:'#C8432B',
    cards:[
     { title:'Suşi', sub:'Sirkeli pirincin zarafeti', art:'susi', image:'gorseller/susi.jpg', text:'Ilık, hafif ekşi-tatlı pirincin üstünde serin, yumuşacık balık ağızda dağılır; nori deniz kokar. Yanındaki yeşil vasabi bir an burnunun direğini sızlatır.' },
     { title:'Ramen', sub:'Bir kâsede sıcaklık', art:'ramen', image:'gorseller/ramen.jpg', text:'Kâseden buhar yükselir; yoğun, tuzlu-etli suyun içinde diri erişte, yumuşak yumurta ve dilim et. Japonya’da erişteyi höpürdeterek yemek ayıp sayılmaz.' },
     { title:'Maça', sub:'Yeşil bir tören', art:'maca', image:'gorseller/maca.jpg', text:'Bambu fırçayla köpürtülen koyu yeşil çay: tadı taze ot gibi, hafif acı, sonra tatlımsı. Yanında küçük bir tatlı sunulur. Japon yemek kültürü washoku 2013’te UNESCO listesine girdi.' },
     { title:'Vasabi sandığın şey', sub:'Bunu biliyor muydun?', surprise:true, art:'turp', text:'Genzini yakan o yeşil ezme Japonya dışında çoğunlukla yaban turpu karışımıdır. Gerçek vasabi taze rendelenir; acısı daha yumuşak, hafif tatlımsıdır.' }
    ],
    words:[
     { a:'SUŞİ', clue:'Sirkeli pirinçli lezzet', art:'susi' },
     { a:'RAMEN', clue:'Erişteli, sıcak kâse', art:'ramen' },
     { a:'MAÇA', clue:'Toz yeşil çay', art:'maca' }
    ],
    cross:[['VASABİ','Genzi yakan yeşil ezme'],['ERİŞTE','Ramenin uzun malzemesi'],['PİRİNÇ','Suşinin temeli'],['RAMEN','Et suyunda erişte'],['ÇUBUK','Japonya’da yemek bununla yenir'],['YOSUN','Nori aslında nedir?'],['SUŞİ','Nori’ye sarılabilen lokma'],['MAÇA','Bambu fırçayla köpürtülür'],['BAMBU','Çay fırçasının malzemesi']],
    quiz:[
     { q:'Maça nedir?', o:['Toz yeşil çay','Pirinç keki','Balık sosu'], r:0, e:'Maça, ince öğütülmüş yeşil çay yapraklarıdır.' },
     { q:'Suşi pirinci neyle tatlandırılır?', o:['Süt','Sirke','Zeytinyağı'], r:1, e:'Pirinç sirke, şeker ve tuzla tatlandırılır.' },
     { q:'Japonya’nın UNESCO listesindeki yemek kültürünün adı nedir?', o:['Kimono','Washoku','Origami'], r:1, e:'Washoku, Japonların geleneksel yemek kültürüdür.' }
    ] },
  { id:'gelenek', name:'Gelenekler', color:'#14858A',
    cards:[
     { title:'Hanami', sub:'Çiçek altında buluşma', art:'hanami', text:'Kiraz ağacının altına örtü serilir, bento kutuları açılır; rüzgâr esince pembe yapraklar kar gibi yemeğin üstüne yağar. Çiçeklenme tahminleri yakından izlenir.' },
     { title:'Origami', sub:'Kâğıttan dünya', art:'origami', text:'Kare bir kâğıt, birkaç keskin kıvrım, tırnağının altında hışırtı… ve kanatlarını açan bir turna. Makas da yapıştırıcı da gerekmeden figür çıkar.' },
     { title:'Kimono', sub:'Kuşakla tamamlanır', art:'kimono', text:'Kat kat kumaş, geniş kollar, belde sımsıkı obi: içindeyken adımlar kısalır, duruş dikleşir. Bugün daha çok özel günlerde giyilir.' },
     { title:'1400 yıllık şirket', sub:'Bunu biliyor muydun?', surprise:true, art:'tapinak', text:'Büyükbabanın büyükbabasının çok ötesi: tapınak yapımcısı Kongo Gumi’nin 578’de kurulduğu kabul edilir. 2006’da başka bir grubun çatısı altına girdi.' }
    ],
    words:[
     { a:'KİMONO', clue:'Kuşaklı geleneksel giysi', art:'kimono' },
     { a:'TURNA', clue:'Origaminin ünlü kuşu', art:'origami' },
     { a:'KİRAZ', clue:'Hanami’de çiçeği izlenir', art:'hanami' }
    ],
    cross:[['ORİGAMİ','Kâğıt katlama sanatı'],['TAPINAK','Kongo Gumi’nin yaptığı yapılar'],['HANAMİ','Çiçek seyri geleneği'],['KİMONO','Geleneksel giysi'],['PİKNİK','Hanami’de yapılan'],['KUŞAK','Obi aslında nedir?'],['KİRAZ','Baharda çiçek açan ağaç'],['TURNA','Kâğıttan en ünlü kuş'],['KAĞIT','Origaminin malzemesi']],
    quiz:[
     { q:'Kimononun kuşağının adı nedir?', o:['Obi','Nori','Tatami'], r:0, e:'Obi geniş bir kuşaktır.' },
     { q:'Hanami’de ne izlenir?', o:['Kar','Kiraz çiçekleri','Fenerler'], r:1, e:'Hanami “çiçek seyri” demektir.' },
     { q:'Kongo Gumi ne iş yapar?', o:['Çay üretir','Tapınak yapar','Kimono diker'], r:1, e:'Tapınak yapım ve onarımında uzmanlaştı.' }
    ] },
  { id:'tarih', name:'Tarih ve doğa', color:'#1E3A8A',
    cards:[
     { title:'Fuji Dağı', sub:'Karlı zirve', art:'fuji', text:'Berrak bir sabah, karlı kusursuz koni bulutların üstünde pembeye boyanır. 3776 metrelik bu uyuyan yanardağ Japonya’nın zirvesi; 2013’te UNESCO listesine girdi.' },
     { title:'Himeji Kalesi', sub:'Beyaz Balıkçıl', art:'himeji', text:'Bembeyaz duvarlar ve kat kat kıvrık çatılar, kanat açmış bir balıkçılı andırır; içeride dik ahşap merdivenler gıcırdar. 1993’te UNESCO listesine alındı.' },
     { title:'Nara’nın Büyük Buda’sı', sub:'Tunçtan bir dev', art:'buda', text:'Loş ahşap salonda tütsü kokusu, karşında binalar boyunda tunç bir Buda: tek eli bile insandan büyük. Göz açma töreni 752’de yapıldı.' },
     { title:'Hızlı trenin öncüsü', sub:'Bunu biliyor muydun?', art:'tren', surprise:true, text:'Uzun burunlu beyaz tren peronda sessizce durur, az sonra pencereden pirinç tarlaları akıp gider. İlk Shinkansen 1964’te Tokyo ile Osaka arasında açıldı.' }
    ],
    words:[
     { a:'FUJİ', clue:'Japonya’nın en yüksek dağı', art:'fuji' },
     { a:'KALE', clue:'Himeji bunlardan biri', art:'himeji' },
     { a:'NARA', clue:'Büyük Buda’nın şehri', art:'buda' }
    ],
    cross:[['YANARDAĞ','Fuji aslında nedir?'],['BALIKÇIL','Himeji’nin lakabındaki kuş'],['TAPINAK','Todai-ji nedir?'],['HİMEJİ','Beyaz kalesiyle ünlü şehir'],['TOKYO','Japonya’nın başkenti'],['OSAKA','İlk hızlı tren hattının diğer ucu'],['NARA','Eski başkent'],['FUJİ','Karlı zirve'],['TUNÇ','Büyük Buda’nın malzemesi']],
    quiz:[
     { q:'Fuji Dağı’nın yüksekliği yaklaşık ne kadar?', o:['1776 m','2776 m','3776 m'], r:2, e:'Zirve 3776 metrededir.' },
     { q:'Himeji Kalesi hangi kuşla anılır?', o:['Balıkçıl','Turna','Kartal'], r:0, e:'Beyaz Balıkçıl Kalesi denir.' },
     { q:'İlk Shinkansen hangi yıl açıldı?', o:['1945','1964','1998'], r:1, e:'1964 Tokyo Olimpiyatları’ndan hemen önce.' }
    ] },
  { id:'sanat', name:'Sanat', color:'#5E2A6E',
    cards:[
     { title:'Büyük Dalga', sub:'Hokusai’nin baskısı', art:'dalga', text:'Lacivert dev dalga pençe gibi köpürür, kayıkçılar eğilmiş; uzakta küçücük Fuji. Hokusai bu ahşap baskıyı 1831 dolaylarında yaptı.' },
     { title:'Kabuki', sub:'Boyalı yüzler', art:'kabuki', text:'Bembeyaz yüzde kırmızı çizgiler, ağır ipek kostümler, tahta tokmakların keskin “tak”ı ve donup kalan dramatik pozlar. Bütün rolleri erkekler oynar. UNESCO listesindedir.' },
     { title:'Kintsugi', sub:'Altınla onarım', art:'kintsugi', text:'Kırık kâse atılmaz: parçalar vernikle birleştirilir, çatlaklar altın tozuyla ışıldar. Eline aldığında her altın çizgi bir hikâye anlatır.' },
     { title:'Van Gogh’un hayranlığı', sub:'Bunu biliyor muydun?', art:'aycicegi', surprise:true, text:'Düz renkler, cesur çizgiler, yağmurlu köprüler… Van Gogh Japon baskıları topladı ve 1887’de Hiroshige’nin iki eserini yağlı boyayla kopyaladı.' }
    ],
    words:[
     { a:'DALGA', clue:'Hokusai’nin ünlü baskısındaki', art:'dalga' },
     { a:'KABUKİ', clue:'Boyalı yüzlü tiyatro', art:'kabuki' },
     { a:'ALTIN', clue:'Kintsugi’nin parıltısı', art:'kintsugi' }
    ],
    cross:[['KİNTSUGİ','Altınla onarım sanatı'],['HOKUSAİ','Büyük Dalga’nın ustası'],['HİROSHİGE','Van Gogh’un kopyaladığı usta'],['MAKYAJ','Kabuki yüzündeki boya'],['KABUKİ','Japon tiyatrosu'],['SERAMİK','Kintsugi ile onarılır'],['BASKI','Ukiyo-e bir ahşap ... sanatıdır'],['DALGA','Denizde kabarır'],['ALTIN','Sarı değerli maden']],
    quiz:[
     { q:'Büyük Dalga’yı kim yaptı?', o:['Hiroshige','Hokusai','Van Gogh'], r:1, e:'Eser Hokusai’nindir.' },
     { q:'Kintsugi’de çatlaklar ne yapılır?', o:['Boyanıp gizlenir','Altınla belli edilir','Zımparalanır'], r:1, e:'Onarım izi özellikle görünür bırakılır.' },
     { q:'Kabuki’de bugün kadın rollerini kim oynar?', o:['Kuklalar','Kadın oyuncular','Erkek oyuncular'], r:2, e:'Kadın rollerini oynayan erkek oyunculara onnagata denir.' }
    ] }
 ]},
 { id:'it', name:'İtalya', art:'pizza', image:'gorseller/italya.jpg', topics:[
  { id:'yemek', name:'Yemek ve içecek', color:'#C8432B',
    cards:[
     { title:'Pizza', sub:'Napoli’nin hüneri', art:'pizza', image:'gorseller/pizza.jpg', text:'Odun fırınından kabarmış, yer yer is lekeli kenarla çıkar: ortası yumuşak, domates hafif ekşi, mozzarella uzar, fesleğen mis gibi kokar. Napoli ustalığı UNESCO listesinde.' },
     { title:'Makarna', sub:'Yüzlerce şekil', art:'makarna', image:'gorseller/makarna.jpg', text:'“Al dente” bir lokma dişine hafifçe direnir; sos kıvrımların içine dolar, üstüne rendelenen peynir tuzlu bir koku verir. Kuru makarna sert buğday irmiğinden yapılır.' },
     { title:'Espresso', sub:'Küçük fincan, yoğun tat', art:'espresso', image:'gorseller/espresso.jpg', text:'İki üç yudumluk, koyu ve kıvamlı; üstünde fındık rengi köpük. Tadı yoğun, acımsı, damakta uzun kalır. İtalyanlar onu çoğu zaman barda ayakta içer.' },
     { title:'Domatessiz İtalya', sub:'Bunu biliyor muydun?', surprise:true, art:'domates', text:'Domates soslu makarna olmayan bir İtalya düşün! Domates ancak 16. yüzyılda Amerika’dan geldi; Roma İmparatorluğu onun tadını hiç bilmedi.' }
    ],
    words:[
     { a:'PİZZA', clue:'Fırından çıkan yuvarlak lezzet', art:'pizza' },
     { a:'MAKARNA', clue:'Al dente sevilir', art:'makarna' },
     { a:'ESPRESSO', clue:'Basınçla demlenen kahve', art:'espresso' }
    ],
    cross:[['MOZZARELLA','Margherita’nın beyaz peyniri'],['FESLEĞEN','Pizzanın yeşil yaprağı'],['ESPRESSO','Küçük fincanda yoğun kahve'],['MAKARNA','Sert buğdaydan yapılır'],['DOMATES','Sosun kırmızısı'],['NAPOLİ','Pizzanın ünlü şehri'],['PİZZA','İnce hamurlu klasik'],['İRMİK','Sert buğdaydan elde edilen makarna malzemesi'],['FIRIN','Pizzayı pişirir']],
    quiz:[
     { q:'Pizza ustalığıyla UNESCO listesine giren şehir hangisi?', o:['Milano','Napoli','Venedik'], r:1, e:'Napolili “pizzaiuolo” sanatı 2017’de listeye girdi.' },
     { q:'“Al dente” ne demektir?', o:['Çok pişmiş','Dişe gelecek kıvamda','Soğuk'], r:1, e:'Makarnanın hafif diri kalmasıdır.' },
     { q:'Espresso nasıl hazırlanır?', o:['Basınçla','Kumda','Güneşte'], r:0, e:'Sıcak su kahveden basınçla geçirilir.' }
    ] },
  { id:'tarih', name:'Tarih ve mimari', color:'#1E3A8A',
    cards:[
     { title:'Kolezyum', sub:'Roma’nın dev arenası', art:'kolezyum', text:'Kat kat taş kemerlerin içinde on binlerce kişinin uğultusunu, kumun üstünde gladyatörlerin demir şakırtısını düşün. MS 80 yılında açıldı.' },
     { title:'Pisa Kulesi', sub:'Eğik ama ayakta', art:'pisa', text:'Sarmal merdivenden çıkarken bir duvara yaslanır, sonra öbürüne savrulursun: eğimi ayaklarınla hissedersin. 1173’te başlandı, yumuşak zemin yüzünden inşaatta eğildi.' },
     { title:'Venedik', sub:'Suyun üstünde şehir', art:'venedik', text:'Araba sesi yok: suyun duvarlara şıpırtısı, gondolcunun küreği, daracık sokaklar ve küçük köprüler. Şehir bir lagünde 118 adacığa yayılır.' },
     { title:'En eski üniversite', sub:'Bunu biliyor muydun?', surprise:true, art:'kitap', text:'Kırmızı tuğlalı uzun revakların altında neredeyse bin yıldır öğrenciler koşuşuyor. Bologna Üniversitesi’nin kuruluşu geleneksel olarak 1088 kabul edilir.' }
    ],
    words:[
     { a:'ROMA', clue:'Kolezyum’un şehri', art:'kolezyum' },
     { a:'GONDOL', clue:'Venedik’in ince teknesi', art:'venedik' },
     { a:'KULE', clue:'Pisa’da eğik duran', art:'pisa' }
    ],
    cross:[['GLADYATÖR','Arenada dövüşen'],['KOLEZYUM','Roma’daki amfitiyatro'],['BOLOGNA','En eski üniversitenin şehri'],['VENEDİK','Lagün şehri'],['GONDOL','Kanalda giden tekne'],['LAGÜN','Venedik’in kurulu olduğu sığ deniz alanı'],['KANAL','Venedik’in su yolu'],['ROMA','İtalya’nın başkenti'],['PİSA','Eğik kulenin şehri']],
    quiz:[
     { q:'Pisa Kulesi neden eğildi?', o:['Deprem yüzünden','Yumuşak zemin yüzünden','Bilerek eğik yapıldı'], r:1, e:'Zemin kulenin ağırlığını eşit taşıyamadı.' },
     { q:'Venedik yaklaşık kaç küçük adaya yayılır?', o:['12','118','1000'], r:1, e:'UNESCO 118 adadan söz eder.' },
     { q:'Kolezyum ne zaman açıldı?', o:['MS 80','1173','1088'], r:0, e:'İmparator Titus döneminde, MS 80’de açıldı.' }
    ] },
  { id:'sanat', name:'Sanat', color:'#14858A',
    cards:[
     { title:'Davut heykeli', sub:'Mermerden bir genç', art:'davut', text:'Beş metreyi aşan mermer genç: çatık kaşlar, gergin boyun, elinin üstündeki damarlar bile belli. Michelangelo 1501–1504’te yonttu; Floransa’daki Accademia’da.' },
     { title:'Mona Lisa', sub:'Gizemli gülümseme', art:'tablo', text:'Gözlerine bakınca gülümsüyor, dudaklarına bakınca gülüş kayboluyor gibi. Leonardo’nun sanıldığından küçük portresi Paris’teki Louvre’da.' },
     { title:'Opera', sub:'Sahnede şarkıyla hikâye', art:'opera', text:'Işıklar söner, orkestra yükselir; bir ses mikrofonsuz koca salonu doldurur, tüylerin diken diken olur. İtalyan opera şarkıcılığı 2023’te UNESCO listesine girdi.' },
     { title:'Yarım kalmış mermer', sub:'Bunu biliyor muydun?', art:'mermer', surprise:true, text:'Yıllarca açıkta bekleyen, başkalarının yarım bıraktığı dev bir taş blok… Michelangelo onun içinden Davut’u çıkardı.' }
    ],
    words:[
     { a:'DAVUT', clue:'Michelangelo’nun mermer genci', art:'davut' },
     { a:'OPERA', clue:'Şarkıyla oynanan sahne sanatı', art:'opera' },
     { a:'TABLO', clue:'Mona Lisa bir ...', art:'tablo' }
    ],
    cross:[['LEONARDO','Mona Lisa’nın ressamı'],['FLORANSA','Davut’un şehri'],['GÜLÜMSEME','Mona Lisa’nın gizemi'],['MERMER','Davut’un malzemesi'],['HEYKEL','Davut bir ...'],['PORTRE','Kişi resmi'],['OPERA','İtalya’da doğan sahne sanatı'],['SAHNE','Operacının durduğu yer'],['LOUVRE','Mona Lisa’nın müzesi']],
    quiz:[
     { q:'Davut heykelini kim yaptı?', o:['Leonardo','Raffaello','Michelangelo'], r:2, e:'Heykel Michelangelo’nundur.' },
     { q:'Mona Lisa hangi müzededir?', o:['Louvre','Uffizi','Accademia'], r:0, e:'Tablo Paris’teki Louvre’da sergilenir.' },
     { q:'Davut heykeli hangi şehirdedir?', o:['Roma','Floransa','Napoli'], r:1, e:'Aslı Accademia Galerisi’ndedir.' }
    ] },
  { id:'gelenek', name:'Gelenekler', color:'#E5A43A',
    cards:[
     { title:'Venedik Karnavalı', sub:'Maskeler sokakta', art:'maske', text:'Sisli meydanda kadife pelerinler, altın yaldızlı maskeler; kimin kim olduğu belli değil. Kızarmış tatlı kokusu eşliğinde kış sonuna doğru kutlanır.' },
     { title:'Siena Palio’su', sub:'Meydanda at yarışı', art:'palio', text:'Tıklım tıklım meydan, mahalle bayrakları, davullar… Sonra eyersiz atlar toprak pistte fırlar, yarış bir-iki dakikada biter. 2 Temmuz ve 16 Ağustos’ta yapılır.' },
     { title:'Cremona kemanları', sub:'Elde yapılan ses', art:'keman', text:'Atölye talaş ve vernik kokar; usta ince ahşabı parmağıyla tıklatıp sesini dinler. Stradivari’nin şehrinde kemanlar hâlâ elde yapılır. 2012’de UNESCO listesine girdi.' },
     { title:'Mantar avcıları', sub:'Bunu biliyor muydun?', art:'trufl', surprise:true, text:'Sisli ormanda köpek burnunu toprağa gömüp eşelemeye başlar: aşağıda sarımsak ve ıslak toprak kokulu trüf var. Bu gelenek 2021’de UNESCO listesine girdi.' }
    ],
    words:[
     { a:'MASKE', clue:'Karnavalda yüze takılır', art:'maske' },
     { a:'KEMAN', clue:'Cremona’nın ustalığı', art:'keman' },
     { a:'SİENA', clue:'Palio’nun şehri', art:'palio' }
    ],
    cross:[['KARNAVAL','Maskeli kutlama'],['CREMONA','Keman ustalarının şehri'],['MEYDAN','Palio burada koşulur'],['MAHALLE','Palio’da yarışan taraf'],['KÖPEK','Trüf avcısının yardımcısı'],['KEMAN','Yaylı çalgı'],['MASKE','Yüzü gizler'],['SİENA','Toskana’da bir şehir'],['TRÜF','Yer altında yetişen mantar']],
    quiz:[
     { q:'Siena Palio’su ne yarışıdır?', o:['Kayık','At','Bisiklet'], r:1, e:'Mahalleler atlarla yarışır.' },
     { q:'Cremona hangi ustalığıyla ünlüdür?', o:['Keman yapımı','Cam üfleme','Saat yapımı'], r:0, e:'Stradivari de Cremonalıydı.' },
     { q:'Trüf aramada kim yardım eder?', o:['Şahin','Kedi','Köpek'], r:2, e:'Eğitimli köpekler kokuyu bulur.' }
    ] }
 ]},
 { id:'mx', name:'Meksika', art:'tako', image:'gorseller/meksika.jpg', topics:[
  { id:'yemek', name:'Yemek ve içecek', color:'#C8432B',
    cards:[
     { title:'Tako', sub:'Elde yenen şölen', art:'tako', image:'gorseller/tako.jpg', text:'Sıcacık mısır tortillasında sulu et, çıtır soğan, taze kişniş ve bir sıkım misket limonu; salsa acıysa dudakların yanar. Meksika mutfağı 2010’da UNESCO listesine girdi.' },
     { title:'Avokado', sub:'Guacamole’nin kalbi', art:'avokado', image:'gorseller/avokado.jpg', text:'Tereyağı gibi yumuşak, hafif fındıksı. Misket limonu, soğan ve biberle ezilince ferah, kremamsı guacamole olur. Kökleri Aztek mutfağına uzanır.' },
     { title:'Kakao', sub:'Çikolatanın atası', art:'kakao', image:'gorseller/kakao.jpg', text:'Aztek kakaosu bildiğin tatlı çikolata değildi: köpüklü, acımsı, bazen acı biberli bir içecekti. Çekirdekler para yerine de kullanılırdı.' },
     { title:'Sezar Meksikalı', sub:'Bunu biliyor muydun?', surprise:true, art:'salata', text:'Çıtır marul, ekmek küpleri, peynirli sos… Sezar salatasının adı Roma’dan gelmez: 1924’te Tijuana’da, Caesar Cardini’nin lokantasında doğduğu kabul edilir.' }
    ],
    words:[
     { a:'TAKO', clue:'Katlanan tortillalı lezzet', art:'tako' },
     { a:'AVOKADO', clue:'Guacamole’nin meyvesi', art:'avokado' },
     { a:'KAKAO', clue:'Çikolatanın hammaddesi', art:'kakao' }
    ],
    cross:[['TORTİLLA','Takonun ince ekmeği'],['AVOKADO','Yağlı yeşil meyve'],['MISIR','Tortillanın geleneksel tahılı'],['SALSA','Takoya eklenen Meksika sosu'],['KAKAO','Aztekler bunu içerdi'],['AZTEK','Eski bir Meksika uygarlığı'],['SOĞAN','Guacamole’ye doğranır'],['BİBER','Acıyı veren'],['TAKO','Elde yenir']],
    quiz:[
     { q:'Geleneksel tortilla çoğunlukla neden yapılır?', o:['Mısır','Pirinç','Patates'], r:0, e:'Mısır, Meksika mutfağının temelidir.' },
     { q:'Guacamole’nin ana malzemesi nedir?', o:['Bezelye','Avokado','Kabak'], r:1, e:'Ezilmiş avokadoyla yapılır.' },
     { q:'Aztekler kakao çekirdeğini başka ne için kullanırdı?', o:['Para','Boya','İlaç kutusu'], r:0, e:'Çekirdekler değiş tokuşta para gibi kullanılırdı.' }
    ] },
  { id:'gelenek', name:'Gelenek ve tarih', color:'#5E2A6E',
    cards:[
     { title:'Ölüler Günü', sub:'Anmak bir şölen', art:'katrina', text:'Turuncu kadife çiçekleri, mum ışığı, şeker kafatasları ve sevilenlerin en sevdiği yemekler sunakta. Hüzün kadar neşe de vardır. 2008’de UNESCO listesine girdi.' },
     { title:'Chichén Itzá', sub:'Mayaların piramidi', art:'chichen', text:'Güneş alçalırken merdivenin kenarında ışık ve gölge kıvrılır; taş yılan aşağı iniyormuş gibi görünür. Ekinoks günlerindeki bu piramit Kukulkan’a adanmıştır.' },
     { title:'Mariachi', sub:'Telli, üflemeli, neşeli', art:'mariachi', text:'Parlak düğmeli takımlar, geniş şapkalar; trompet patlar, kemanlar ve gitarlar coşar, herkes nakarata katılır. 2011’de UNESCO listesine girdi.' },
     { title:'En büyük piramit', sub:'Bunu biliyor muydun?', surprise:true, art:'cholula', text:'Yemyeşil bir tepeye tırmanırsın, üstünde bir kilise… ayağının altındaki aslında piramittir. Guinness’e göre hacimce en büyüğü Meksika’daki Cholula.' }
    ],
    words:[
     { a:'MAYA', clue:'Chichén Itzá’yı kuran uygarlık', art:'chichen' },
     { a:'GİTAR', clue:'Telli bir mariachi çalgısı', art:'mariachi' },
     { a:'ÇİÇEK', clue:'Sunakları süsler', art:'katrina' }
    ],
    cross:[['KUKULKAN','El Castillo’nun adandığı tanrı'],['MARİACHİ','Meksika müzik topluluğu'],['PİRAMİT','Cholula’daki dev yapı'],['TROMPET','Üflemeli çalgı'],['CHOLULA','Hacimce en büyük piramidin yeri'],['SUNAK','Anma için hazırlanan köşe'],['KEMAN','Yaylı çalgı'],['GİTAR','Telli çalgı'],['MAYA','Eski uygarlık'],['ÇİÇEK','Sunaktaki süs']],
    quiz:[
     { q:'Chichén Itzá hangi uygarlığın kentidir?', o:['Maya','İnka','Roma'], r:0, e:'Bir Maya kentidir.' },
     { q:'Mariachi nedir?', o:['Bir yemek','Müzik topluluğu','Bir dans kostümü'], r:1, e:'Şarkı söyleyip çalan topluluklardır.' },
     { q:'Guinness’e göre hacimce en büyük piramit nerede?', o:['Giza','Cholula','Chichén Itzá'], r:1, e:'Cholula Piramidi’nin hacmi Giza’dakini aşar.' }
    ] },
  { id:'sanat', name:'Sanat', color:'#14858A',
    cards:[
     { title:'Frida Kahlo', sub:'Renkli otoportreler', art:'frida', text:'Birleşen kaşlar, saçta çiçekler, omuzda maymun ya da papağan: Frida tuvalden sana dimdik bakar. Coyoacán’daki Mavi Ev bugün onun müzesi.' },
     { title:'Duvar resimleri', sub:'Sokakta tarih', art:'mural', text:'Başını kaldırırsın, bina boyu bir duvar: işçiler, savaşçılar, mısır tarlaları, canlı renkler. Diego Rivera ve çağdaşları tarihi herkes görsün diye duvara resmetti.' },
     { title:'Talavera', sub:'Elde boyanan seramik', art:'talavera', text:'Kalın, parlak sırlı tabak elinde serin ve ağır; beyaz üstüne kobalt mavisi desenler fırçayla çizilir. Puebla ve Tlaxcala’nın ustalığı 2019’da UNESCO listesine girdi.' },
     { title:'Rüyadan çıkan hayvanlar', sub:'Bunu biliyor muydun?', art:'alebrije', surprise:true, text:'Boynuzlu, kanatlı, mor benekli yaratıklar! Sanatçı Pedro Linares’in ateşli bir hastalıkta gördüğü düşlerden alebrije’leri yaptığı anlatılır.' }
    ],
    words:[
     { a:'FRİDA', clue:'Mavi Ev’in ressamı', art:'frida' },
     { a:'DUVAR', clue:'Rivera’nın tuvali', art:'mural' },
     { a:'MAVİ', clue:'Frida’nın evinin rengi', art:'frida' }
    ],
    cross:[['ALEBRİJE','Renkli hayal yaratığı'],['TALAVERA','Puebla’nın seramiği'],['SERAMİK','Fırınlanmış toprak işi'],['RİVERA','Ünlü duvar ressamı'],['PORTRE','Kişi resmi'],['PUEBLA','Talavera’nın şehri'],['DUVAR','Mural buraya yapılır'],['FRİDA','Kahlo’nun adı'],['RÜYA','Alebrije’nin doğduğu yer']],
    quiz:[
     { q:'Frida Kahlo en çok neyiyle tanınır?', o:['Otoportreleriyle','Heykelleriyle','Şarkılarıyla'], r:0, e:'Kendini defalarca resmetti.' },
     { q:'Talavera nedir?', o:['Bir dans','Sırlı seramik','Bir çalgı'], r:1, e:'Elde biçimlenip boyanır.' },
     { q:'Diego Rivera hangi eserleriyle ünlüdür?', o:['Cam süslemeler','Halılar','Duvar resimleri'], r:2, e:'Muralizmin öncülerindendir.' }
    ] },
  { id:'doga', name:'Doğa ve tarih', color:'#3F7A3A',
    cards:[
     { title:'Teotihuacan', sub:'Güneş Piramidi', art:'teo', text:'Geniş taş yolda rüzgâr eser, dik basamakları tırmandıkça nefesin kesilir; karşında dev Güneş Piramidi. Kente bu adı yüzyıllar sonra Aztekler verdi.' },
     { title:'Gölün üstünde başkent', sub:'Tenochtitlan', art:'gol', text:'Kanallarda kanolar, suyun üstünde sebze bahçeleri: Aztek başkenti Tenochtitlan 1325’te bir göl adasında kuruldu. Bugünkü Mexico City onun üstünde.' },
     { title:'Kral kelebekleri', sub:'Milyonlarca kanat', art:'kelebek', text:'Ağaç dalları turuncu kanatlardan görünmez olur; hepsi havalanınca yağmur gibi bir hışırtı duyulur. Kışı geçirmek için binlerce kilometre uçarlar.' },
     { title:'Gülümseyen aksolotl', sub:'Bunu biliyor muydun?', art:'aksolotl', surprise:true, text:'Pembe tüylü solungaçları ve hep gülümser gibi ağzı var. Xochimilco kanallarındaki bu semender kopan bacağını yeniden çıkarabilir.' }
    ],
    words:[
     { a:'AZTEK', clue:'Tenochtitlan’ı kuran halk', art:'gol' },
     { a:'KELEBEK', clue:'Kışı Meksika’da geçirir', art:'kelebek' },
     { a:'GÜNEŞ', clue:'Teotihuacan piramidinin adı', art:'teo' }
    ],
    cross:[['KELEBEK','Kanatlı göçmen'],['AKSOLOTL','Bacağını yenileyen semender'],['SEMENDER','Aksolotl nasıl bir hayvan?'],['PİRAMİT','Teotihuacan’da yükselen'],['AZTEK','Eski bir uygarlık'],['ORMAN','Kelebekler burada kışlar'],['GÜNEŞ','Büyük piramidin adı'],['ADA','Tenochtitlan bunun üstünde kuruldu'],['GÖÇ','Kelebeklerin uzun yolculuğu']],
    quiz:[
     { q:'Tenochtitlan’ın üstünde bugün hangi şehir var?', o:['Cancún','Mexico City','Puebla'], r:1, e:'Başkent eski Aztek kentinin üstündedir.' },
     { q:'Aksolotl neyiyle ünlüdür?', o:['Kopan uzvunu yenilemesiyle','Uçmasıyla','Işık saçmasıyla'], r:0, e:'Bacaklarını yeniden çıkarabilir.' },
     { q:'Kral kelebekleri Meksika’ya ne zaman gelir?', o:['Yazın yumurtlamaya','Baharda beslenmeye','Kışı geçirmeye'], r:2, e:'Dağ ormanlarında kışlarlar.' }
    ] }
 ]}
];
// Bağlantı modu: her kelime yalnızca tek ülkeyle ilişkilendirilebilmeli.
window.GRUPLAR = {
 tr:['BAKLAVA','KARAGÖZ','EBRU','KIRKPINAR','EFES','CEZVE','KİLİM','HACİVAT'],
 jp:['SUŞİ','RAMEN','HANAMİ','KİMONO','ORİGAMİ','MAÇA','VASABİ','FUJİ','KABUKİ','KİNTSUGİ','HİMEJİ'],
 it:['PİZZA','ESPRESSO','KOLEZYUM','GONDOL','VENEDİK','BOLOGNA','MOZZARELLA','PALİO','CREMONA','FLORANSA','LEONARDO'],
 mx:['TAKO','MARİACHİ','KUKULKAN','CHOLULA','AVOKADO','TORTİLLA','SALSA','FRİDA','ALEBRİJE','TALAVERA','AKSOLOTL']
};
