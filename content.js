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
     { title:'Çay şampiyonu', sub:'Bunu biliyor muydun?', surprise:true, art:'cay', text:'Türkiye, kişi başına çay tüketiminde dünyada ilk sırada gösterilir: kişi başına yılda 3 kilodan fazla.' }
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
     { title:'Lalenin yolculuğu', sub:'Bunu biliyor muydun?', surprise:true, art:'cini', text:'Hollanda’yla özdeşleşen lale, Batı Avrupa’ya 16. yüzyılda Osmanlı topraklarından ulaştı.' }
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
  { id:'tarih', name:'Tarih', color:'#1E3A8A' },
  { id:'gelenek', name:'Gelenekler', color:'#E5A43A' }
 ]},
 { id:'jp', name:'Japonya', art:'susi', image:'gorseller/japonya.jpg', topics:[
  { id:'yemek', name:'Yemek ve içecek', color:'#C8432B',
    cards:[
     { title:'Suşi', sub:'Sirkeli pirincin zarafeti', art:'susi', image:'gorseller/susi.jpg', text:'Sirkeli pirinç, balık veya sebzeyle hazırlanır. Kimi türleri nori adlı yosuna sarılır, yanında vasabi sunulur.' },
     { title:'Ramen', sub:'Bir kâsede sıcaklık', art:'ramen', image:'gorseller/ramen.jpg', text:'Uzun erişte, yoğun bir et, tavuk veya balık suyunda sunulur. Çubuk ve kaşıkla yenir.' },
     { title:'Maça', sub:'Yeşil bir tören', art:'maca', image:'gorseller/maca.jpg', text:'Toz yeşil çay, bambu fırçayla köpürtülür ve çay seremonisinin merkezindedir. Geleneksel Japon yemek kültürü washoku 2013’te UNESCO listesine girdi.' },
     { title:'Vasabi sandığın şey', sub:'Bunu biliyor muydun?', surprise:true, art:'susi', text:'Japonya dışında vasabi diye sunulan yeşil ezme çoğunlukla yaban turpu karışımıdır. Gerçek vasabiyi yetiştirmek zordur.' }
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
    ] }
 ]},
 { id:'it', name:'İtalya', art:'pizza', image:'gorseller/italya.jpg', topics:[
  { id:'yemek', name:'Yemek ve içecek', color:'#C8432B',
    cards:[
     { title:'Pizza', sub:'Napoli’nin hüneri', art:'pizza', image:'gorseller/pizza.jpg', text:'Margherita; domates, mozzarella ve fesleğenle yapılır. Napolili pizza ustalığı 2017’de UNESCO listesine girdi.' },
     { title:'Makarna', sub:'Yüzlerce şekil', art:'makarna', image:'gorseller/makarna.jpg', text:'Kuru makarna sert buğday irmiğinden yapılır. İtalyanlar onu “al dente”, yani dişe gelecek kıvamda sever.' },
     { title:'Espresso', sub:'Küçük fincan, yoğun tat', art:'espresso', image:'gorseller/espresso.jpg', text:'Sıcak su, ince çekilmiş kahveden basınçla geçirilir. Çoğu zaman barda ayakta içilir.' },
     { title:'Domatessiz İtalya', sub:'Bunu biliyor muydun?', surprise:true, art:'pizza', text:'Domates İtalya’ya ancak 16. yüzyılda, Amerika kıtasından geldi. Roma İmparatorluğu domates görmedi.' }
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
    ] }
 ]},
 { id:'mx', name:'Meksika', art:'tako', image:'gorseller/meksika.jpg', topics:[
  { id:'yemek', name:'Yemek ve içecek', color:'#C8432B',
    cards:[
     { title:'Tako', sub:'Elde yenen şölen', art:'tako', image:'gorseller/tako.jpg', text:'Mısır veya buğday tortillasına et, sebze ve salsa konur. Geleneksel Meksika mutfağı 2010’da UNESCO listesine girdi.' },
     { title:'Avokado', sub:'Guacamole’nin kalbi', art:'avokado', image:'gorseller/avokado.jpg', text:'Ezilen avokado; misket limonu, soğan ve biberle guacamole olur. Kökleri Aztek mutfağına uzanır.' },
     { title:'Kakao', sub:'Çikolatanın atası', art:'kakao', image:'gorseller/kakao.jpg', text:'Mayalar ve Aztekler kakaoyu içecek olarak tüketirdi. Kakao çekirdeği para yerine de kullanılırdı.' },
     { title:'Sezar Meksikalı', sub:'Bunu biliyor muydun?', surprise:true, art:'avokado', text:'Sezar salatasının adı Roma’dan gelmez. 1924’te Meksika’nın Tijuana kentinde, Caesar Cardini’nin lokantasında doğduğu kabul edilir.' }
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
    ] }
 ]}
];
