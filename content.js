// Yeni ülke veya konu eklemek için yalnızca bu dosyayı düzenle.
// Hazır fotoğraf/çizim eklemek için dosyayı gorseller/ içine koy ve yolunu
// aşağıdaki GORSELLER listesine yaz. Listede yoksa art.js çizimi gösterilir.
window.GORSELLER = [];
window.CONTENT = [
 { id:'tr', name:'Türkiye', art:'cini', image:'gorseller/turkiye.jpg', topics:[
  { id:'yemek', name:'Yemek ve içecek', color:'#C8432B',
    cards:[
     { title:'Çay', sub:'Her anın eşlikçisi', art:'cay', image:'gorseller/cay.jpg', text:'İnce belli bardakta içilir. Çayın büyük bölümü Karadeniz kıyısında, özellikle Rize’de yetişir.' },
     { title:'Baklava', sub:'İncecik kat kat hamur', art:'baklava', image:'gorseller/baklava.jpg', text:'Antep fıstığı ve şerbetle yapılır. Gaziantep baklavası Avrupa Birliği’nde coğrafi işaretle korunur.' },
     { title:'Türk kahvesi', sub:'Bir fincan sohbet', art:'kahve', image:'gorseller/kahve.jpg', text:'Cezvede telvesiyle pişirilir. Kahve kültürü ve geleneği 2013’te UNESCO listesine girdi.' },
     { title:'Çay şampiyonu', sub:'Bunu biliyor muydun?', surprise:true, art:'bardaklar', text:'Türkiye, kişi başına çay tüketiminde dünyada ilk sırada gösterilir: kişi başına yılda 3 kilodan fazla.' }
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
     { title:'İznik çinisi', sub:'Ateşten çıkan bahçe', art:'cini', image:'gorseller/cini.jpg', text:'Lale ve karanfil motifleriyle süslenir. En parlak dönemini 16. yüzyılda yaşadı; mercan kırmızısıyla ünlüdür.' },
     { title:'Ebru', sub:'Suyun üstüne resim', art:'ebru', image:'gorseller/ebru.jpg', text:'Kitre ile kıvam verilen suya boya serpilir, desen kâğıda alınır. 2014’te UNESCO listesine girdi.' },
     { title:'Halı ve kilim', sub:'İlmek ilmek hikâye', art:'hali', image:'gorseller/hali.jpg', text:'Halı düğümle dokunur, kilim düz dokumadır. Hereke, ipek halılarıyla tanınır; motiflerin birçoğu bir anlam taşır.' },
     { title:'Lalenin yolculuğu', sub:'Bunu biliyor muydun?', surprise:true, art:'lale', text:'Hollanda’yla özdeşleşen lale, Batı Avrupa’ya 16. yüzyılda Osmanlı topraklarından ulaştı.' }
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
     { title:'Göbeklitepe', sub:'Taşa kazınan hayvanlar', art:'gobekli', text:'Şanlıurfa’daki T biçimli dikili taşlar yaklaşık 11 bin yıl öncesine uzanır. 2018’de UNESCO Dünya Mirası Listesi’ne girdi.' },
     { title:'Ayasofya', sub:'Dev bir kubbe', art:'ayasofya', text:'İstanbul’daki bu yapı, İmparator Justinianus döneminde 532–537 yılları arasında inşa edildi.' },
     { title:'Efes', sub:'Mermer sokaklar', art:'efes', text:'İzmir yakınındaki antik kent. Dünyanın Yedi Harikası’ndan Artemis Tapınağı buradaydı. Efes 2015’te UNESCO listesine girdi.' },
     { title:'İlk sikkeler', sub:'Bunu biliyor muydun?', surprise:true, art:'sikke', text:'Bilinen en eski sikkelerden bazılarını Batı Anadolu’daki Lidyalılar MÖ 7. yüzyılda, elektron denen altın-gümüş alaşımından bastı.' }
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
     { title:'Karagöz', sub:'Perdede gölge oyunu', art:'karagoz', text:'Tasvirlerin perdede oynatıldığı gölge oyununda Karagöz ile Hacivat atışır. 2009’da UNESCO listesine girdi.' },
     { title:'Kırkpınar', sub:'Yağlı güreş', art:'gures', text:'Edirne’de pehlivanlar yağlanarak güreşir ve altın kemer için yarışır. Festival 2010’da UNESCO listesine girdi.' },
     { title:'Hıdırellez', sub:'Bahar ve dilek', art:'hidirellez', text:'Mayıs başında baharın gelişi kutlanır, dilek tutulur. 2017’de Kuzey Makedonya ile ortak olarak UNESCO listesine girdi.' },
     { title:'Islıkla konuşmak', sub:'Bunu biliyor muydun?', surprise:true, art:'kusdili', text:'Giresun’un bazı köylerinde insanlar uzaktan ıslıkla anlaşır. “Kuş dili” denen bu gelenek UNESCO listesindedir.' }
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
     { title:'Suşi', sub:'Sirkeli pirincin zarafeti', art:'susi', image:'gorseller/susi.jpg', text:'Sirkeli pirinç, balık veya sebzeyle hazırlanır. Kimi türleri nori adlı yosuna sarılır, yanında vasabi sunulur.' },
     { title:'Ramen', sub:'Bir kâsede sıcaklık', art:'ramen', image:'gorseller/ramen.jpg', text:'Uzun erişte, yoğun bir et, tavuk veya balık suyunda sunulur. Çubuk ve kaşıkla yenir.' },
     { title:'Maça', sub:'Yeşil bir tören', art:'maca', image:'gorseller/maca.jpg', text:'Toz yeşil çay, bambu fırçayla köpürtülür ve çay seremonisinin merkezindedir. Geleneksel Japon yemek kültürü washoku 2013’te UNESCO listesine girdi.' },
     { title:'Vasabi sandığın şey', sub:'Bunu biliyor muydun?', surprise:true, art:'turp', text:'Japonya dışında vasabi diye sunulan yeşil ezme çoğunlukla yaban turpu karışımıdır. Gerçek vasabiyi yetiştirmek zordur.' }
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
     { title:'Hanami', sub:'Çiçek altında buluşma', art:'hanami', text:'İlkbaharda kiraz çiçeklerinin altında toplanıp piknik yapılır. Çiçeklenme tahminleri yakından izlenir.' },
     { title:'Origami', sub:'Kâğıttan dünya', art:'origami', text:'Kâğıdı katlayarak figür yapma sanatıdır. Turna kuşu en bilinen figürlerden biridir.' },
     { title:'Kimono', sub:'Kuşakla tamamlanır', art:'kimono', text:'Geleneksel Japon giysisidir; belde obi adlı geniş kuşakla bağlanır ve özel günlerde giyilir.' },
     { title:'1400 yıllık şirket', sub:'Bunu biliyor muydun?', surprise:true, art:'tapinak', text:'Tapınak yapımcısı Kongo Gumi’nin 578’de kurulduğu kabul edilir. Şirket 2006’da başka bir grubun çatısı altına girdi.' }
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
    ] }
 ]},
 { id:'it', name:'İtalya', art:'pizza', image:'gorseller/italya.jpg', topics:[
  { id:'yemek', name:'Yemek ve içecek', color:'#C8432B',
    cards:[
     { title:'Pizza', sub:'Napoli’nin hüneri', art:'pizza', image:'gorseller/pizza.jpg', text:'Margherita; domates, mozzarella ve fesleğenle yapılır. Napolili pizza ustalığı 2017’de UNESCO listesine girdi.' },
     { title:'Makarna', sub:'Yüzlerce şekil', art:'makarna', image:'gorseller/makarna.jpg', text:'Kuru makarna sert buğday irmiğinden yapılır. İtalyanlar onu “al dente”, yani dişe gelecek kıvamda sever.' },
     { title:'Espresso', sub:'Küçük fincan, yoğun tat', art:'espresso', image:'gorseller/espresso.jpg', text:'Sıcak su, ince çekilmiş kahveden basınçla geçirilir. Çoğu zaman barda ayakta içilir.' },
     { title:'Domatessiz İtalya', sub:'Bunu biliyor muydun?', surprise:true, art:'domates', text:'Domates İtalya’ya ancak 16. yüzyılda, Amerika kıtasından geldi. Roma İmparatorluğu domates görmedi.' }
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
     { title:'Kolezyum', sub:'Roma’nın dev arenası', art:'kolezyum', text:'Roma’daki büyük amfitiyatro MS 80 yılında açıldı ve gladyatör dövüşlerine sahne oldu.' },
     { title:'Pisa Kulesi', sub:'Eğik ama ayakta', art:'pisa', text:'Katedralin çan kulesi olarak 1173’te yapımına başlandı. Yumuşak zemin yüzünden daha inşaat sürerken eğildi.' },
     { title:'Venedik', sub:'Suyun üstünde şehir', art:'venedik', text:'Bir lagünde 118 küçük adaya yayılır. Kanalları ve gondollarıyla tanınır.' },
     { title:'En eski üniversite', sub:'Bunu biliyor muydun?', surprise:true, art:'kitap', text:'Bologna Üniversitesi’nin kuruluşu geleneksel olarak 1088 kabul edilir; kesintisiz açık kalan en eski üniversite sayılır.' }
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
    ] }
 ]},
 { id:'mx', name:'Meksika', art:'tako', image:'gorseller/meksika.jpg', topics:[
  { id:'yemek', name:'Yemek ve içecek', color:'#C8432B',
    cards:[
     { title:'Tako', sub:'Elde yenen şölen', art:'tako', image:'gorseller/tako.jpg', text:'Mısır veya buğday tortillasına et, sebze ve salsa konur. Geleneksel Meksika mutfağı 2010’da UNESCO listesine girdi.' },
     { title:'Avokado', sub:'Guacamole’nin kalbi', art:'avokado', image:'gorseller/avokado.jpg', text:'Ezilen avokado; misket limonu, soğan ve biberle guacamole olur. Kökleri Aztek mutfağına uzanır.' },
     { title:'Kakao', sub:'Çikolatanın atası', art:'kakao', image:'gorseller/kakao.jpg', text:'Mayalar ve Aztekler kakaoyu içecek olarak tüketirdi. Kakao çekirdeği para yerine de kullanılırdı.' },
     { title:'Sezar Meksikalı', sub:'Bunu biliyor muydun?', surprise:true, art:'salata', text:'Sezar salatasının adı Roma’dan gelmez. 1924’te Meksika’nın Tijuana kentinde, Caesar Cardini’nin lokantasında doğduğu kabul edilir.' }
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
     { title:'Ölüler Günü', sub:'Anmak bir şölen', art:'katrina', text:'Aileler yitirdiklerini sunaklar, çiçekler ve şeker kafataslarıyla anar. Bu gelenek 2008’de UNESCO listesine girdi.' },
     { title:'Chichén Itzá', sub:'Mayaların piramidi', art:'chichen', text:'Maya kentindeki El Castillo piramidi Kukulkan’a adanmıştır. Ekinoksta merdivende yılanı andıran bir gölge belirir.' },
     { title:'Mariachi', sub:'Telli, üflemeli, neşeli', art:'mariachi', text:'Gitar, keman ve trompet gibi çalgılarla çalan müzik topluluğudur. 2011’de UNESCO listesine girdi.' },
     { title:'En büyük piramit', sub:'Bunu biliyor muydun?', surprise:true, art:'cholula', text:'Guinness’e göre hacimce en büyük piramit Mısır’da değil, Meksika’daki Cholula’da. Üstü toprak kaplı olduğu için tepeye benzer.' }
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
    ] }
 ]}
];
// Bağlantı modu: her kelime yalnızca tek ülkeyle ilişkilendirilebilmeli.
window.GRUPLAR = {
 tr:['BAKLAVA','KARAGÖZ','EBRU','KIRKPINAR','EFES','CEZVE','KİLİM','HACİVAT'],
 jp:['SUŞİ','RAMEN','HANAMİ','KİMONO','ORİGAMİ','MAÇA','VASABİ'],
 it:['PİZZA','ESPRESSO','KOLEZYUM','GONDOL','VENEDİK','BOLOGNA','MOZZARELLA'],
 mx:['TAKO','MARİACHİ','KUKULKAN','CHOLULA','AVOKADO','TORTİLLA','SALSA']
};
