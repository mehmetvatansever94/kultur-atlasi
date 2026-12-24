// Yeni ülke veya konu eklemek için yalnızca bu dosyayı düzenle.
// Hazır fotoğraf/çizim eklemek için dosyayı gorseller/ içine koy ve yolunu
// aşağıdaki GORSELLER listesine yaz. Listede yoksa art.js çizimi gösterilir.
window.GORSELLER = ['gorseller/cay.jpg','gorseller/baklava.jpg','gorseller/kahve.jpg'];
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
    ] },
  { id:'tarih', name:'Tarih ve doğa', color:'#1E3A8A',
    cards:[
     { title:'Fuji Dağı', sub:'Karlı zirve', art:'fuji', text:'Japonya’nın en yüksek dağı: 3776 metre. Uyuyan bir yanardağdır ve 2013’te UNESCO Dünya Mirası Listesi’ne girdi.' },
     { title:'Himeji Kalesi', sub:'Beyaz Balıkçıl', art:'himeji', text:'Bembeyaz duvarları yüzünden “Beyaz Balıkçıl Kalesi” denir. 1993’te UNESCO listesine alındı.' },
     { title:'Nara’nın Büyük Buda’sı', sub:'Tunçtan bir dev', art:'buda', text:'Todai-ji Tapınağı’ndaki dev tunç Buda heykelinin göz açma töreni 752 yılında yapıldı.' },
     { title:'Hızlı trenin öncüsü', sub:'Bunu biliyor muydun?', art:'tren', surprise:true, text:'İlk Shinkansen hattı 1964’te, Tokyo Olimpiyatları’ndan kısa süre önce Tokyo ile Osaka arasında açıldı.' }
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
     { title:'Büyük Dalga', sub:'Hokusai’nin baskısı', art:'dalga', text:'Katsushika Hokusai’nin “Kanagawa’nın Büyük Dalgası” adlı ahşap baskısı 1831 dolaylarında yapıldı. Dalganın ardında küçük Fuji görünür.' },
     { title:'Kabuki', sub:'Boyalı yüzler', art:'kabuki', text:'Müzik, dans ve gösterişli makyajla oynanan tiyatrodur. Bugün bütün rolleri erkekler oynar. UNESCO listesindedir.' },
     { title:'Kintsugi', sub:'Altınla onarım', art:'kintsugi', text:'Kırılan seramik, altın tozlu vernikle yapıştırılır. Çatlak gizlenmez, parçanın hikâyesi olur.' },
     { title:'Van Gogh’un hayranlığı', sub:'Bunu biliyor muydun?', art:'aycicegi', surprise:true, text:'Van Gogh Japon baskıları toplardı ve 1887’de Hiroshige’nin iki eserini yağlı boyayla kopyaladı.' }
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
    ] },
  { id:'sanat', name:'Sanat', color:'#14858A',
    cards:[
     { title:'Davut heykeli', sub:'Mermerden bir genç', art:'davut', text:'Michelangelo’nun 1501–1504 arasında yonttuğu heykel 5 metreyi aşar. Floransa’daki Accademia Galerisi’ndedir.' },
     { title:'Mona Lisa', sub:'Gizemli gülümseme', art:'tablo', text:'Leonardo da Vinci’nin ünlü portresi 16. yüzyıl başında yapıldı. Bugün Paris’teki Louvre Müzesi’ndedir.' },
     { title:'Opera', sub:'Sahnede şarkıyla hikâye', art:'opera', text:'Opera İtalya’da doğdu. İtalyan opera şarkıcılığı geleneği 2023’te UNESCO listesine girdi.' },
     { title:'Yarım kalmış mermer', sub:'Bunu biliyor muydun?', art:'mermer', surprise:true, text:'Michelangelo Davut’u, başka heykeltıraşların başlayıp bıraktığı, yıllarca açıkta bekleyen bir mermer bloktan çıkardı.' }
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
     { title:'Venedik Karnavalı', sub:'Maskeler sokakta', art:'maske', text:'Şubat dolaylarında kutlanır; süslü kostümler ve maskelerle ünlüdür.' },
     { title:'Siena Palio’su', sub:'Meydanda at yarışı', art:'palio', text:'Yılda iki kez, 2 Temmuz ve 16 Ağustos’ta yapılır. Mahalleler eyersiz atlarla şehir meydanında yarışır.' },
     { title:'Cremona kemanları', sub:'Elde yapılan ses', art:'keman', text:'Stradivari’nin şehri Cremona’da kemanlar hâlâ elde yapılır. Bu ustalık 2012’de UNESCO listesine girdi.' },
     { title:'Mantar avcıları', sub:'Bunu biliyor muydun?', art:'trufl', surprise:true, text:'İtalya’da eğitimli köpeklerle yer altındaki trüf mantarını arama geleneği 2021’de UNESCO listesine girdi.' }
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
    ] },
  { id:'sanat', name:'Sanat', color:'#14858A',
    cards:[
     { title:'Frida Kahlo', sub:'Renkli otoportreler', art:'frida', text:'Meksikalı ressam otoportreleriyle tanınır. Coyoacán’daki Mavi Ev bugün onun müzesidir.' },
     { title:'Duvar resimleri', sub:'Sokakta tarih', art:'mural', text:'Diego Rivera ve çağdaşları, ülkenin tarihini herkes görsün diye dev duvarlara resmetti.' },
     { title:'Talavera', sub:'Elde boyanan seramik', art:'talavera', text:'Puebla ve Tlaxcala’nın sırlı, mavi desenli seramiği. Yapım ustalığı 2019’da UNESCO listesine girdi.' },
     { title:'Rüyadan çıkan hayvanlar', sub:'Bunu biliyor muydun?', art:'alebrije', surprise:true, text:'Rengârenk hayal yaratıkları alebrije’leri, sanatçı Pedro Linares’in bir ateşli hastalıkta gördüğü düşlerden yola çıkarak yaptığı anlatılır.' }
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
     { title:'Teotihuacan', sub:'Güneş Piramidi', art:'teo', text:'Aztekler’den yüzyıllar önce kurulan bu kentin Güneş Piramidi bugün hâlâ yükselir. Adı Aztekler verdi.' },
     { title:'Gölün üstünde başkent', sub:'Tenochtitlan', art:'gol', text:'Aztek başkenti 1325’te bir gölün ortasındaki adada kuruldu. Bugünkü Mexico City onun üstünde durur.' },
     { title:'Kral kelebekleri', sub:'Milyonlarca kanat', art:'kelebek', text:'Kral kelebekleri kışı Meksika’nın dağ ormanlarında geçirmek için binlerce kilometre uçar. Koruma alanı 2008’de UNESCO listesine girdi.' },
     { title:'Gülümseyen aksolotl', sub:'Bunu biliyor muydun?', art:'aksolotl', surprise:true, text:'Xochimilco kanallarında yaşayan bu semender kopan bacağını yeniden çıkarabilir.' }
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
