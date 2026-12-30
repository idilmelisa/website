(function(){
"use strict";
document.documentElement.classList.add('js');

/* ---------- Config: fill these in when the details are confirmed ---------- */
var CONTACT = { email: "", phone: "", whatsapp: "", instagram: "" };

/* ---------- Storage that never throws ---------- */
var store = {
  get: function(k, d){ try { var v = localStorage.getItem('rei.' + k); return v ? JSON.parse(v) : d; } catch(e){ return d; } },
  set: function(k, v){ try { localStorage.setItem('rei.' + k, JSON.stringify(v)); } catch(e){} }
};
var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var $ = function(s, r){ return (r || document).querySelector(s); };
var $$ = function(s, r){ return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
function el(tag, attrs, html){ var e = document.createElement(tag); if (attrs) for (var k in attrs){ if (k === 'class') e.className = attrs[k]; else if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); } if (html != null) e.innerHTML = html; return e; }
var T_IMG = function(id){ return 'img/t' + id + '.jpg'; };
var F_IMG = function(id){ return 'img/f' + id + '.jpg'; };
var ARROW = '<svg aria-hidden="true" style="width:18px;height:10px"><use href="#arrow"/></svg>';
var HEART = '<svg aria-hidden="true"><use href="#heart"/></svg>';

/* ---------- Copy ---------- */
var T = {
en: {
 'top.reach':'Reachable any time','saved':'Saved','close':'Close',
 'nav.about':'About','nav.services':'Services','nav.weddings':'Weddings','nav.venues':'Venues','nav.planner':'Planner','nav.enquire':'Enquire','nav.day':'The day','nav.faq':'FAQ',
 'motto.short':'Care in every detail, trust in every step.',
 'hero.eyebrow':'Wedding planners in Istanbul','hero.l1':'Care in every detail,','hero.l2':'trust in every step.','hero.cta1':'Start planning','hero.cta2':'See our weddings','hero.scroll':'Scroll',
 'about.eyebrow':'About us',
 'about.text':'Born in Istanbul and carrying its elegance to London, Royal Event Istanbul is an event planning company that designs luxury weddings and distinguished celebrations with a <em>timeless sense of beauty</em>. With an experienced team behind many prestigious weddings, we bring together refined aesthetics, original design and flawless execution. We turn luxury into a personal experience, bringing every celebration to life with the care to reflect the character and taste of its hosts.',
 'about.link':'What we do',
 'why.t':'Why do couples choose us?','why.1':'<b>Design made for you</b>Concepts shaped around each couple’s story and sense of style.','why.2':'<b>With you at every step</b>Continuous communication and support from the first meeting to the wedding day.','why.3':'<b>Transparent, reliable planning</b>A process where every service and the budget are clear from the very start.','why.4':'<b>An international perspective</b>An approach to celebrations based in Istanbul and London.','why.5':'<b>Tailored experiences at every scale</b>From intimate gatherings to grand celebrations, the same care in every detail.','stat1.k':'Guests','stat2.k':'Cities','stat3.k':'Availability','stat4.k':'Proposal','stat1.b':'1,000+','stat1.s':'at a single celebration','stat2.s':'the two cities we work from','stat3.b':'Any time','stat3.s':'no fixed hours or shifts','stat4.b':'One total price','stat4.s':'detailed and transparent, every item listed',
 'hm.svAll':'All services','hm.wdAll':'All weddings','hm.vnAll':'All venues','hm.cta':'Your day starts <em>with a date</em>','sv.eyebrow':'Services','sv.title':'Your story first, <em>then planning, design and production</em>','sv.lede':'Three parts of one plan, handled by one team. You can come to us for all three or start with one.',
 'sv.design':'Planning','sv.design.p':'We start with how you want the evening to feel. Then we turn it into a plan you can see: colour, flowers, light, tables and stage.','sv.design.l':['First Meeting and Wedding Vision','Concept and Creative Design','Budget and Event Management','Wedding Timeline and Coordination'],'sv.design.d':['We listen to your dreams and shape the vision for your wedding together.','We design an original concept that reflects the spirit of your wedding.','We manage the whole process with a transparent plan and make the most of your budget.','On your wedding day, we are by your side so everything runs flawlessly.'],
 'sv.decor':'Design','sv.decor.p':'We create a timeless aesthetic world that belongs to your story.','sv.decor.l':['Concept and Mood Board','Colour Palette and Floral Design','Spatial Design and Layout','Invitations, Menus and Graphic Design'],'sv.decor.d':['We shape the spirit of your wedding into a bespoke concept and mood board, inspired by your story.','We create a colour palette suited to your venue, season and style, and complete the atmosphere with floral design.','Working with the venue’s architecture and flow, we plan a flawless layout and spatial design.','From invitations and menus to the welcome board, every graphic detail carries your wedding’s aesthetic as one whole.'],
 'sv.prod':'Production','sv.prod.p':'We turn every designed detail into a flawless experience.','sv.prod.l':['Bespoke Décor and Fabrication','Stage, Sound and Lighting Design','Installation and Technical Delivery','Wedding Day Operations Management'],'sv.prod.d':['We bring original décor and venue designs to life, made for your wedding’s concept.','We provide professional stage, sound and lighting that strengthens the atmosphere of your celebration.','Our experienced team delivers every detail of the design on site, flawlessly.','We run every technical process in parallel so your wedding day flows smoothly from start to finish.'],
 'sv.cap.design':'Wedding car, Four Seasons Bosphorus','sv.cap.decor':'Ballroom, Swissôtel The Bosphorus','sv.cap.prod':'Dance floor, Sait Halim Paşa Yalısı',
 'promise.eyebrow':'Close to the date','promise.q':'Every love story <em>deserves a design of its own.</em>','promise.sig':'Inspired by your story, we design timeless weddings.',
 'wd.eyebrow':'Our weddings','wd.title':'Dreams <em>brought to life</em>','f.all':'All','set.waterside':'Bosphorus and Seafront','set.palace':'Palace or Yalı','set.ballroom':'Hotel Ballroom',
 'wd.view':'View the wedding','wd.showing':'Showing {n} of {t} weddings','wd.photos':'photographs','wd.venue':'Venue','wd.date':'Date','wd.setting':'Setting','wd.couple':'Couple','wd.next':'Next wedding',
 'vn.eyebrow':'Venues','vn.title':'Places <em>we know well</em>','vn.lede':'We have planned weddings at each of these venues. Tap a venue to see more, and save the ones you like for your enquiry.',
 'pl.eyebrow':'Planner','pl.title':'Towards the day you dream of, <em>step by step.</em>','pl.lede':'Pick a date and a few details. The plan below updates as you go and shows what happens when.',
 'pl.vpick':'Venue preference','pl.vpickPh':'Choose one or more venues','pl.vpickN':'{n} selected','pl.other':'Other','pl.otherPh':'Write the venue you have in mind','pl.done':'Done','su.eyebrow':'Sustainability','su.title':'Beautiful days, <em>a lighter footprint</em>','su.pol':'Sustainability policy','su.foot':'Reducing our footprint','su.intro':'In line with our purpose and values, and to ensure the best possible chance of achieving our objective of being fully committed to sustainable development, across all aspects of the business we will:','su.p':['Integrate sustainability considerations into all our business decisions.','Only work with businesses that have a sustainable policy in place.','Ensure that products and services are responsibly sourced.','Comply with, and exceed where practicable, all applicable legislation, regulations and codes of practice.','Encourage staff and contractors to be advocates of sustainability.'],'su.f':['Seasonal flowers from local growers wherever possible.','Decor, fabrics and structures reused from one wedding to the next.','Hired furniture and tableware in place of single use items.','Digital invitations and plans whenever couples prefer them.'],'ft.mail':'Email','ft.title':'Discover <em>the world of Royal Event.</em>','ft.sub':'Real love stories, original designs and inspiring celebrations.','ft.ist':'Istanbul','ft.lon':'London','pl.date':'Wedding date','pl.change':'Change','pl.togo':'{n} days to go','pl.sample':'This is an example date. Tap the box to choose yours.','pl.guests':'Guests','pl.setting':'Setting','pl.ceremony':'Ceremony','pl.civil':'Civil ceremony only','pl.both':'Civil and symbolic','pl.abroad':'Many of our guests travel from abroad','pl.uk':'One of us is a UK national',
 'pl.days':'Days','pl.hours':'Hours','pl.min':'Minutes','pl.sec':'Seconds','pl.tables':'{n} round tables of ten','pl.guestsN':'{n} guests',
 'pl.venues':'Venues that suit this setting and guest count','pl.cap':'up to {n} seated','pl.vnone':'No venue we list seats this many guests in this setting. Tell us your plans and we will suggest the right place.','pl.send':'Send this plan with my enquiry','pl.fine':'Dates are a guide. We confirm the exact plan with you after our first conversation.',
 'pl.past':'Please choose a date in the future.','pl.short':'Your date is close. The early steps are grouped together so we can start today. Talk to us as soon as you can.','pl.now':'Start now',
 'pl.legal1':'In Turkey only the civil ceremony is legally binding. A symbolic or religious ceremony takes place after it.','pl.legal2':'As a UK national, you will need an apostilled Affidavit for Marriage. We will go through the paperwork with you.',
 'm.first':'First conversation','m.first.d':'Your date, city, guest numbers and how you want the day to feel.',
 'm.venue':'Venue confirmed','m.venue.d':'Your detailed and transparent proposal is approved, with one total price.',
 'm.concept':'Design concept','m.concept.d':'Colour, flowers, light and the shape of the evening.',
 'm.std':'Save the dates abroad','m.std.d':'Guests who travel need time for flights and hotels.',
 'm.prod':'Production plan','m.prod.d':'Stage, sound, light and the floor plan.',
 'm.uk':'UK paperwork','m.uk.d':'Apply for the apostilled Affidavit for Marriage.',
 'm.civil':'Civil ceremony documents','m.civil.d':'We prepare the documents the marriage office asks for.',
 'm.sym':'Symbolic ceremony plan','m.sym.d':'Order of service, music and readings for the ceremony after the civil one.',
 'm.inv':'Invitations and replies','m.inv.d':'Invitations go out and we keep track of every reply.',
 'm.seat':'Seating and run of show','m.seat.d':'Final seating plan and the minute by minute schedule.',
 'm.walk':'Final walkthrough','m.walk.d':'We walk the venue with every supplier.',
 'm.day':'Your wedding day','m.day.d':'Everything is on track. We manage the flow.',
 'day.eyebrow':'The day','day.title':'Hour by hour, <em>on the Bosphorus</em>','day.lede':'A sample summer wedding by the water, shown in real photographs of the Bosphorus as the light changes. Drag through the day or press play.','day.sample':'Sample day',
 'e.ready':'Getting ready','e.ready.p':'Hair, makeup and a quiet lunch. We check the venue while you rest.',
 'e.port':'Portraits','e.port.p':'First look and portraits while the light is soft.',
 'e.arr':'Guests arrive','e.arr.p':'Welcome drinks on the terrace, seating cards at hand, a calm entrance.',
 'e.cer':'Ceremony','e.cer.p':'The ceremony by the water, timed for the evening light.',
 'e.sun':'Sunset cocktail','e.sun.p':'The light turns gold and then blue. Music moves to the terrace.',
 'e.din':'Dinner','e.din.p':'Course by course, with the kitchen and the stage working to one schedule.',
 'e.dance':'First dance','e.dance.p':'Lights down, one song, everyone watching.',
 'e.party':'Party','e.party.p':'The band takes over. We keep an eye on the time so you do not have to.',
 'e.bye':'Farewell','e.bye.p':'Last song, cars at the door, and a team that stays until the last guest leaves.',
 'pr.eyebrow':'How we work','pr.title':'How the process <em>unfolds</em>',
 's1.h':'First meeting','s1.p':'We take time to get to know you and to understand your dreams, expectations and priorities. Together we shape the essential framework of the celebration.','s2.h':'Venue selection','s2.p':'We identify venues that suit the character of your celebration, your guest count and your budget, and guide you through the choice.','s3.h':'Design and concept','s3.p':'From colour palette and flowers to lighting and stage design, we bring every detail together into a concept that is entirely yours.','s4.h':'Seating plan','s4.p':'We prepare the ideal seating layout around the venue’s architecture, your guest count and the comfort of your guests.','s5.h':'Production and entertainment','s5.p':'We plan the technical setup, sound and lighting, stage build and delivery schedule with care. From choosing soloists, orchestras, trios and folk dance groups to the flow of performances, we shape the entire entertainment programme around the atmosphere of your celebration and your taste in music.','s6.h':'Invitations and RSVP management','s6.p':'From designing invitations that match your concept to tracking guest replies, we manage the whole process.','s7.h':'Venue coordination meeting','s7.p':'We meet the venue management and every service team to confirm the running order, responsibilities and final details.',
 'mq.eyebrow':'Each one <em>a different love story</em>',
 'faq.eyebrow':'Questions','faq.title':'What couples <em>ask us first</em>',
 'q1':'How far before our wedding date should we contact you?','a1':'We recommend contacting us at least three months before your wedding date. For summer dates and the finest venues along the Bosphorus in particular, starting early gives you a real advantage in choosing a venue and securing the service teams you prefer. If your date is close, you can still reach out and we will look at the available options together.',
 'q2':'Is a wedding in Turkey legally recognised?','a2':'Only the civil ceremony is legally binding in Turkey, and a symbolic or religious ceremony follows it. UK nationals need an apostilled Affidavit for Marriage. We go through the paperwork with you.',
 'q3':'How many guests can you plan for?','a3':'For us there is no limit! We have already delivered weddings hosting more than 1,000 guests. So, how many guests would you like to welcome?',
 'q4':'How does your proposal work?','a4':'First, we talk through your expectations, your preferences and every detail of your celebration together. Then we prepare a detailed proposal made for you, setting out clearly the content, scope and quantity of every service we will provide. It is a transparent process in which you can see your total budget clearly from the very start.',
 'q5':'When can we reach you?','a5':'Whenever you like! :) For us, planning is not limited to office hours. When a question comes to mind, when you have an idea to share or when there is a last minute change, we are always by your side.',
 'q6':'Do you only work in Istanbul?','a6':'Not at all! :) Our journey began in Istanbul and today reaches much further. We plan weddings in Turkey’s most sought after destinations, such as Bodrum, Cappadocia, Antalya and Izmir. For our couples in London, we also design fully bespoke wedding experiences in Istanbul and at distinguished locations across Europe.','q7':'We live in London. How can we plan our wedding in Turkey? Do we need to travel to Turkey for the planning?','a7':'Not at all, we come to you first! :) We hold our first meeting at our office in Mayfair, London, and explore your dreams and expectations together. If you wish, we can also arrange a meeting in Istanbul at a later stage. We manage the whole process so that you can follow it comfortably from where you are, without needing to travel to Turkey.','q8':'Do you arrange accommodation and transfers for guests travelling from abroad?','a8':'Of course. Accommodation and transfer arrangements for your guests are part of our service packages. From choosing hotels to airport transfers, we plan every detail, caring for your guests’ comfort and your peace of mind.','q9':'Do you design weddings for couples from different cultures and traditions?','a9':'Yes. We have experience with the wedding traditions of many cultures, especially those of India, Pakistan, Iran, Lebanon, Azerbaijan and the Gulf countries. We place each couple’s cultural values, family traditions and personal preferences at the heart of our design process, bringing traditional rituals together with a refined aesthetic to create weddings that are entirely yours.',
 'eq.eyebrow':'Enquire','eq.title':'Every beautiful story <em>begins with a hello.</em>','eq.lede':'We can’t wait to hear about the wedding of your dreams and bring it to life.',
 'eq.s1':'You','eq.s2':'Your day','eq.s3':'Details','eq.s4':'Send',
 'eq.s1h':'About you','eq.name':'Your name','eq.partner':"Partner's name",'eq.email':'Email','eq.phone':'Phone or WhatsApp','eq.optional':'(optional)','eq.country':'Where you live',
 'eq.s2h':'Your day','eq.date':'Wedding date','eq.guests':'Guests','eq.undecided':'We have not chosen a date yet','eq.setting':'Setting','eq.venue':'Venue in mind',
 'eq.s3h':'Anything else','eq.msg':'How do you picture the day?','eq.heard':'How did you hear about us?','eq.consent':'You may contact us about this enquiry.',
 'eq.s4h':'Check and send','eq.back':'Back','eq.next':'Continue','eq.send':'Send enquiry',
 'eq.attached':'Attached from your saved list','eq.attachedNone':'Nothing saved yet. Tap the heart on any wedding, venue or photo to attach it here.','eq.plan':'Attached plan','eq.services':'Services you are interested in','r.services':'Services','sv.tap':'Tap anything you would like us to include in your enquiry.','sv.addShort':'Add','sv.added':'Added','t.svAdded':'Added to your enquiry','t.svRemoved':'Removed from your enquiry',
 'eq.doneH':'Thank you, {name}.','eq.doneP':'We have your details. Expect a reply from our team with a time to talk.','eq.preview':'Preview build: this form is not connected yet. On the live site it goes straight to the Royal Event team.','eq.again':'Start a new enquiry',
 'eq.draft':'Draft saved on this device',
 'err.name':'Please tell us your name.','err.email':'Please enter an email address we can reply to.','err.date':'Choose a date or tick that you have not chosen one.','err.guests':'Choose a guest number.','err.consent':'Please confirm we may contact you.',
 'g.0':'Choose','g.1':'Under 100','g.2':'100 to 250','g.3':'250 to 500','g.4':'500 to 1,000','g.5':'1,000+',
 'h.0':'Choose','h.1':'Instagram','h.2':'A friend or family','h.3':'A venue','h.4':'Google','h.5':'Somewhere else',
 'r.name':'Names','r.email':'Email','r.phone':'Phone','r.country':'Lives in','r.date':'Date','r.guests':'Guests','r.setting':'Setting','r.venue':'Venue','r.msg':'Message','r.heard':'Heard from','r.saved':'Saved','r.plan':'Plan','r.none':'Not given','r.undecided':'Not chosen yet',
 'saved.title':'Your saved list','saved.note':'Saved weddings, venues and photos are attached to your enquiry.','saved.go':'Add to my enquiry','saved.empty':'Nothing here yet. Tap the heart on a wedding, a venue or a photo to keep it.','saved.remove':'Remove',
 't.saved':'Saved to your list','t.removed':'Removed from your list','t.plan':'Plan attached to your enquiry',
 'k.wedding':'Wedding','k.venue':'Venue','k.photo':'Photo',
 'f.explore':'Explore','f.plan':'Plan','f.lang':'Language','f.family':'Family around business',
 'c.email':'Email','c.phone':'Phone','c.whatsapp':'WhatsApp','c.instagram':'Instagram','c.based':'Based in','c.based.v':'Istanbul and London','c.hours':'Hours','c.hours.v':'Reachable any time',
 'cursor':'View','photoOf':'Photograph from {v}',
 'stat2.b':'Istanbul · London','lang.label':'Language',
 'vn.open':'View venue','vn.weddings':'Our weddings here','vn.none':'Ask us about the weddings we have planned here.','vn.ask':'Ask about this venue','vn.map':'Open in Google Maps','t.venue':'Venue added to your enquiry',
 'vd.sh':'A nineteenth century waterside mansion in Yeniköy, on the European shore. Ceremonies on the quay, and dinner on the terrace a few steps from the water.',
 'vd.as':'An Ottoman palace in Kandilli, on the Asian shore, with gardens high above the Bosphorus. A garden ceremony with the whole strait behind you.',
 'vd.fs':'A hotel on the European waterfront in Beşiktaş, set around a restored nineteenth century Ottoman palace. A marble terrace on the water for ceremonies and tented dinners.',
 'vd.cs':'A former Ottoman palace on the European shore of the Bosphorus, now a hotel. Grand halls and a long terrace along the water.',
 'vd.sw':'A hotel on the hill in Maçka with wide views over the Bosphorus. Its ballroom suits large celebrations with a full stage and production.',
 'vd.lm':'A hotel in Etiler with a ballroom that takes long tables, candelabra and a full production.',
 'vd.pp':'A historic hotel in Tepebaşı, opened in 1892 for travellers arriving on the Orient Express. Period halls in the heart of Beyoğlu.',
 'vd.fq':'A modern hotel in Mecidiyeköy, at the centre of the city, with ballrooms suited to large weddings.',
 'credits':'Photo credits','credits.own':'Wedding photographs are from weddings planned by Royal Event Istanbul.','credits.wm':'Bosphorus and some venue photographs come from Wikimedia Commons and are used under their Creative Commons licences.'
},
tr: {
 'top.reach':'Her an ulaşılabilir','saved':'Kaydedilenler','close':'Kapat',
 'nav.about':'Hakkımızda','nav.services':'Hizmetler','nav.weddings':'Düğünler','nav.venues':'Mekanlar','nav.planner':'Planlayıcı','nav.enquire':'İletişim','nav.day':'Düğün günü','nav.faq':'SSS',
 'motto.short':'Her detayda özen, her adımda güven.',
 'hero.eyebrow':'İstanbul’da düğün organizasyon firması','hero.l1':'Her detayda özen,','hero.l2':'her adımda güven.','hero.cta1':'Planlamaya başlayın','hero.cta2':'Düğünlerimizi görün','hero.scroll':'Kaydırın',
 'about.eyebrow':'Hakkımızda',
 'about.text':'İstanbul’da doğan ve zarafetini Londra’ya taşıyan Royal Event Istanbul, <em>zamansız bir estetik anlayışıyla</em> lüks düğünler ve seçkin davetler tasarlayan bir organizasyon firmasıdır. Bugüne kadar çok sayıda prestijli düğüne imza atmış deneyimli ekibimizle rafine estetiği, özgün tasarımları ve kusursuz uygulama disiplinini bir araya getiriyoruz. Lüksü kişisel bir deneyime dönüştürüyor, her daveti ev sahiplerinin karakterini ve zevkini yansıtacak incelikle hayata geçiriyoruz.',
 'about.link':'Neler yapıyoruz',
 'why.t':'Çiftler neden bizi seçiyor?','why.1':'<b>Kişiye özel tasarım</b>Her çiftin hikâyesine ve estetik anlayışına özgü konseptler.','why.2':'<b>Her adımda yanınızdayız</b>İlk görüşmeden düğün gününe kadar kesintisiz iletişim ve destek.','why.3':'<b>Şeffaf ve güvenilir planlama</b>Tüm hizmetlerin ve bütçenin en başından net olduğu bir süreç.','why.4':'<b>Uluslararası bakış açısı</b>İstanbul ve Londra merkezli organizasyon anlayışı.','why.5':'<b>Her ölçekte, size özel deneyimler</b>Küçük davetlerden büyük organizasyonlara, her detayda aynı özen.','stat1.k':'Davetli','stat2.k':'Şehirler','stat3.k':'Ulaşılabilirlik','stat4.k':'Teklif','stat1.b':'1.000+','stat1.s':'tek bir kutlamada','stat2.s':'çalıştığımız iki şehir','stat3.b':'Her an','stat3.s':'saat ve vardiya sınırı yok','stat4.b':'Tek toplam fiyat','stat4.s':'detaylı ve şeffaf teklif, tüm hizmetler yazılı',
 'hm.svAll':'Tüm hizmetler','hm.wdAll':'Tüm düğünler','hm.vnAll':'Tüm mekanlar','hm.cta':'Gününüz <em>bir tarihle başlar</em>','sv.eyebrow':'Hizmetler','sv.title':'Önce sizin hikayeniz, <em>sonra planlama, tasarım ve prodüksiyon</em>','sv.lede':'Tek bir planın üç parçası, tek bir ekip tarafından yürütülür. Üçü için de gelebilir ya da birinden başlayabilirsiniz.',
 'sv.design':'Planlama','sv.design.p':'İşe o akşamın nasıl hissettirmesini istediğinizle başlıyoruz. Sonra bunu görebileceğiniz bir plana dönüştürüyoruz: renk, çiçek, ışık, masalar ve sahne.','sv.design.l':['Tanışma ve Düğün Vizyonu','Konsept ve Kreatif Tasarım','Bütçe ve Organizasyon Yönetimi','Düğün Akışı ve Koordinasyon'],'sv.design.d':['Hayallerinizi dinliyor, düğününüz için en özel vizyonu birlikte oluşturuyoruz.','Düğününüzün ruhunu yansıtan, özgün bir konsept tasarlıyoruz.','Tüm süreci şeffaf bir planla yönetiyor, bütçenizi en verimli şekilde kullanıyoruz.','Düğün gününüzde her şeyin kusursuz ilerlemesi için yanınızdayız.'],
 'sv.decor':'Tasarım','sv.decor.p':'Hikâyenize özgü, zamansız bir estetik dünya yaratıyoruz.','sv.decor.l':['Konsept ve Moodboard','Renk Paleti ve Çiçek Tasarımı','Mekânsal Tasarım ve Yerleşim','Davetiye, Menü ve Grafik Tasarım'],'sv.decor.d':['Düğünün ruhunu, sizin hikâyenizden ilham alarak özel bir konsept ve moodboard ile şekillendiriyoruz.','Mekân, mevsim ve tarzınıza uygun renk paleti oluşturuyor, çiçek tasarımıyla atmosferi tamamlıyoruz.','Mekânın mimarisini ve akışını dikkate alarak, kusursuz bir yerleşim ve mekânsal tasarım kurguluyoruz.','Davetiye, menü, karşılama panosu ve tüm grafik detaylarda düğününüzün estetik dilini bütüncül bir şekilde yansıtıyoruz.'],
 'sv.prod':'Prodüksiyon','sv.prod.p':'Tasarlanan her detayı, kusursuz bir deneyime dönüştürüyoruz.','sv.prod.l':['Özel Dekor ve İmalat','Sahne, Ses ve Işık Tasarımı','Kurulum ve Teknik Uygulama','Düğün Günü Operasyon Yönetimi'],'sv.prod.d':['Düğününüzün konseptine özel, özgün dekor ve mekân tasarımlarını hayata geçiriyoruz.','Etkinliğinizin atmosferini güçlendiren profesyonel sahne, ses ve ışık çözümleri sunuyoruz.','Tasarımın tüm detaylarını, deneyimli ekibimizle sahada kusursuzca uyguluyoruz.','Tüm teknik süreçleri eş zamanlı yöneterek, düğün gününüzün sorunsuz ve akıcı geçmesini sağlıyoruz.'],
 'sv.cap.design':'Gelin arabası, Four Seasons Bosphorus','sv.cap.decor':'Balo salonu, Swissôtel The Bosphorus','sv.cap.prod':'Dans pisti, Sait Halim Paşa Yalısı',
 'promise.eyebrow':'Tarih yaklaştığında','promise.q':'Her aşk, <em>eşsiz bir tasarımı hak eder.</em>','promise.sig':'Hikâyenizden ilham alıyor, zamansız düğünler tasarlıyoruz.',
 'wd.eyebrow':'Düğünlerimiz','wd.title':'Gerçeğe dönüşen <em>hayaller</em>','f.all':'Tümü','set.waterside':'Boğaz ve Sahil Hattı','set.palace':'Saray veya Yalı','set.ballroom':'Otel Balo Salonu',
 'wd.view':'Düğünü görün','wd.showing':'{t} düğünün {n} tanesi gösteriliyor','wd.photos':'fotoğraf','wd.venue':'Mekan','wd.date':'Tarih','wd.setting':'Mekan tipi','wd.couple':'Çift','wd.next':'Sıradaki düğün',
 'vn.eyebrow':'Mekanlar','vn.title':'İyi tanıdığımız <em>mekanlar</em>','vn.lede':'Bu mekanların her birinde düğün düzenledik. Ayrıntılar için bir mekana dokunun, beğendiklerinizi talebiniz için kaydedin.',
 'pl.eyebrow':'Planlayıcı','pl.title':'Hayalinizdeki güne, <em>adım adım.</em>','pl.lede':'Bir tarih ve birkaç ayrıntı seçin. Aşağıdaki plan siz seçtikçe güncellenir ve neyin ne zaman yapılacağını gösterir.',
 'pl.vpick':'Mekan tercihi','pl.vpickPh':'Bir ya da birkaç mekan seçin','pl.vpickN':'{n} mekan seçildi','pl.other':'Diğer','pl.otherPh':'Aklınızdaki mekanı yazın','pl.done':'Tamam','su.eyebrow':'Sürdürülebilirlik','su.title':'Zarif günler, <em>daha hafif bir iz</em>','su.pol':'Sürdürülebilirlik politikamız','su.foot':'Çevresel izimizi azaltıyoruz','su.intro':'Amacımız ve değerlerimiz doğrultusunda, sürdürülebilir kalkınmaya tam bağlılık hedefimize ulaşmak için işimizin her alanında şu ilkeleri benimseriz:','su.p':['Sürdürülebilirliği tüm iş kararlarımızın bir parçası yaparız.','Yalnızca sürdürülebilirlik politikası olan işletmelerle çalışırız.','Ürün ve hizmetlerin sorumlu kaynaklardan sağlanmasını güvence altına alırız.','Yürürlükteki tüm mevzuata, yönetmeliklere ve uygulama kurallarına uyar, mümkün olduğunda bunların ötesine geçeriz.','Çalışanlarımızı ve iş ortaklarımızı sürdürülebilirliğin savunucusu olmaya teşvik ederiz.'],'su.f':['Mümkün olan her yerde yerel üreticilerden mevsim çiçekleri.','Dekor, kumaş ve yapıları bir düğünden diğerine yeniden kullanırız.','Tek kullanımlık ürünler yerine kiralık mobilya ve sofra takımları.','Çiftler tercih ettiğinde dijital davetiye ve planlar.'],'ft.mail':'E-posta','ft.title':'Royal Event <em>dünyasını keşfedin.</em>','ft.sub':'Gerçek aşk hikâyeleri, özgün tasarımlar ve ilham veren kutlamalar.','ft.ist':'İstanbul','ft.lon':'Londra','pl.date':'Düğün tarihi','pl.change':'Değiştir','pl.togo':'Düğüne {n} gün kaldı','pl.sample':'Bu örnek bir tarih. Kendi tarihinizi seçmek için kutuya dokunun.','pl.guests':'Davetli sayısı','pl.setting':'Mekan tipi','pl.ceremony':'Tören','pl.civil':'Yalnızca resmi nikah','pl.both':'Resmi nikah ve sembolik tören','pl.abroad':'Davetlilerimizin çoğu yurt dışından geliyor','pl.uk':'Birimiz Birleşik Krallık vatandaşı',
 'pl.days':'Gün','pl.hours':'Saat','pl.min':'Dakika','pl.sec':'Saniye','pl.tables':'10 kişilik {n} yuvarlak masa','pl.guestsN':'{n} davetli',
 'pl.venues':'Bu mekan tipine ve davetli sayısına uygun yerler','pl.cap':'en fazla {n} kişi oturmalı','pl.vnone':'Listemizdeki mekanlardan hiçbiri bu mekan tipinde bu kadar davetliyi oturmalı ağırlamıyor. Planınızı bize anlatın, size uygun yeri birlikte bulalım.','pl.send':'Bu planı talebime ekle','pl.fine':'Tarihler yol göstermek içindir. Kesin planı ilk görüşmemizden sonra sizinle birlikte netleştiririz.',
 'pl.past':'Lütfen ileri bir tarih seçin.','pl.short':'Tarihiniz yakın. İlk adımları bir araya topladık, bugünden başlayabiliriz. Bize en kısa sürede yazın.','pl.now':'Hemen başlayın',
 'pl.legal1':'Türkiye’de yalnızca resmi nikah yasal olarak geçerlidir. Sembolik ya da dini tören resmi nikahtan sonra yapılır.','pl.legal2':'Birleşik Krallık vatandaşı olarak apostilli Affidavit for Marriage belgesine ihtiyacınız olacak. Evrak sürecini sizinle birlikte yürütürüz.',
 'm.first':'İlk görüşme','m.first.d':'Tarihiniz, şehriniz, davetli sayınız ve günün nasıl hissettirmesini istediğiniz.',
 'm.venue':'Mekan kesinleşir','m.venue.d':'Detaylı ve şeffaf teklifiniz tek bir toplam fiyatla onaylanır.',
 'm.concept':'Tasarım konsepti','m.concept.d':'Renk, çiçek, ışık ve akşamın genel kurgusu.',
 'm.std':'Yurt dışına save the date','m.std.d':'Seyahat edecek misafirlerin uçuş ve otel için zamana ihtiyacı var.',
 'm.prod':'Prodüksiyon planı','m.prod.d':'Sahne, ses, ışık ve yerleşim planı.',
 'm.uk':'Birleşik Krallık evrakları','m.uk.d':'Apostilli Affidavit for Marriage başvurusu.',
 'm.civil':'Resmi nikah evrakları','m.civil.d':'Evlendirme dairesinin istediği belgeleri birlikte hazırlarız.',
 'm.sym':'Sembolik tören planı','m.sym.d':'Resmi nikahtan sonraki tören için sıralama, müzik ve okumalar.',
 'm.inv':'Davetiyeler ve yanıtlar','m.inv.d':'Davetiyeler gönderilir, her yanıtı biz takip ederiz.',
 'm.seat':'Oturma planı ve gün akışı','m.seat.d':'Son oturma planı ve dakika dakika program.',
 'm.walk':'Son mekan turu','m.walk.d':'Mekanı tüm tedarikçilerle birlikte geziyoruz.',
 'm.day':'Düğün gününüz','m.day.d':'Her şey yolunda. Akışı biz yönetiriz.',
 'day.eyebrow':'Düğün günü','day.title':'Saat saat, <em>Boğaz’da bir gün</em>','day.lede':'Su kenarında örnek bir yaz düğünü; ışık değiştikçe Boğaz’ın gerçek fotoğraflarıyla. Günü sürükleyerek gezin ya da oynat tuşuna basın.','day.sample':'Örnek gün',
 'e.ready':'Hazırlık','e.ready.p':'Saç, makyaj ve sakin bir öğle yemeği. Siz dinlenirken biz mekanı kontrol ederiz.',
 'e.port':'Çekimler','e.port.p':'Işık yumuşakken ilk karşılaşma ve portreler.',
 'e.arr':'Misafir karşılama','e.arr.p':'Terasta karşılama içecekleri, oturma kartları hazır, sakin bir giriş.',
 'e.cer':'Tören','e.cer.p':'Akşam ışığına göre zamanlanmış, su kenarında tören.',
 'e.sun':'Gün batımı kokteyli','e.sun.p':'Işık önce altın rengine, sonra maviye döner. Müzik terasa taşınır.',
 'e.din':'Akşam yemeği','e.din.p':'Mutfak ve sahne aynı programla çalışır, servis tabak tabak ilerler.',
 'e.dance':'İlk dans','e.dance.p':'Işıklar kısılır, tek bir şarkı, bütün gözler sizde.',
 'e.party':'Parti','e.party.p':'Sahne orkestranın. Saati biz takip ederiz, siz değil.',
 'e.bye':'Uğurlama','e.bye.p':'Son şarkı, kapıda araçlar ve son misafir ayrılana kadar kalan bir ekip.',
 'pr.eyebrow':'Nasıl çalışıyoruz','pr.title':'Süreç Nasıl <em>İlerliyor?</em>',
 's1.h':'İlk Tanışma Toplantısı','s1.p':'Sizi tanımaya, hayallerinizi, beklentilerinizi ve önceliklerinizi anlamaya zaman ayırıyoruz. Organizasyonun temel çerçevesini birlikte oluşturuyoruz.','s2.h':'Mekân Seçimi','s2.p':'Davetinizin karakterine, konuk sayısına ve bütçenize uygun mekânları belirliyor, seçim sürecinde size rehberlik ediyoruz.','s3.h':'Tasarım ve Konsept','s3.p':'Renk paletinden çiçeklere, aydınlatmadan sahne tasarımına kadar tüm detayları bütünlük içinde ele alarak size özgü bir konsept oluşturuyoruz.','s4.h':'Oturma Planı','s4.p':'Mekânın mimarisini, davetli sayısını ve misafirlerinizin konforunu gözeterek ideal yerleşim planını hazırlıyoruz.','s5.h':'Prodüksiyon ve Eğlence','s5.p':'Teknik altyapı, ses ve ışık sistemleri, sahne kurulumu ve uygulama takvimini titizlikle planlıyoruz. Solist, orkestra, trio ve yöresel dans ekiplerinin seçiminden performans akışına kadar tüm eğlence programını davetinizin atmosferine ve müzik zevkinize uygun olarak şekillendiriyoruz.','s6.h':'Davetiye ve LCV Yönetimi','s6.p':'Konseptinizle uyumlu davetiyelerin tasarımından misafir katılım takibine kadar tüm süreci yönetiyoruz.','s7.h':'Mekân Koordinasyon Toplantısı','s7.p':'Mekân yönetimi ve tüm hizmet ekipleriyle bir araya gelerek organizasyonun akışını, görev dağılımını ve son detaylarını netleştiriyoruz.',
 'mq.eyebrow':'Her biri <em>başka bir aşk hikâyesi</em>',
 'faq.eyebrow':'Sorular','faq.title':'Çiftlerin bize <em>ilk sordukları</em>',
 'q1':'Düğün tarihimizden ne kadar önce sizinle iletişime geçmeliyiz?','a1':'Düğün tarihinizden en az 3 ay önce bizimle iletişime geçmenizi tavsiye ediyoruz. Özellikle yaz sezonu ve Boğaz hattındaki seçkin mekânlar için planlama sürecine mümkün olduğunca erken başlamak, mekân seçimi ve tercih ettiğiniz hizmet ekiplerinin müsaitliği açısından önemli bir avantaj sağlar. Düğün tarihiniz yakın olsa da bizimle iletişime geçebilir, mevcut alternatifleri birlikte değerlendirebilirsiniz.',
 'q2':'Türkiye’de yapılan nikah yasal olarak geçerli mi?','a2':'Türkiye’de yalnızca resmi nikah yasal olarak geçerlidir; sembolik ya da dini tören resmi nikahtan sonra yapılır. Birleşik Krallık vatandaşlarının apostilli Affidavit for Marriage belgesine ihtiyacı vardır. Evrak sürecini sizinle birlikte yürütürüz.',
 'q3':'Kaç davetliye kadar organizasyon gerçekleştiriyorsunuz?','a3':'Bizim için bunun bir sınırı yok! Bugüne kadar 1.000’in üzerinde davetlinin ağırlandığı organizasyonlara imza attık. Peki, siz kaç misafir ağırlamak istersiniz?',
 'q4':'Teklifiniz nasıl hazırlanıyor?','a4':'Öncelikle beklentilerinizi, tercihlerinizi ve organizasyonunuzun tüm detaylarını birlikte konuşuyoruz. Ardından sunacağımız her hizmetin içeriğini, kapsamını ve miktarını açıkça belirttiğimiz, size özel detaylı bir teklif hazırlıyoruz. Toplam bütçenizi en başından net bir şekilde görebileceğiniz şeffaf bir teklif süreci sunuyoruz.',
 'q5':'Size ne zaman ulaşabiliriz?','a5':'İstediğiniz her zaman! :) Bizim için organizasyon süreci mesai saatleriyle sınırlı değil. Aklınıza takılan bir soru, paylaşmak istediğiniz bir fikir ya da son dakika değişikliği olduğunda da her daim yanınızdayız.',
 'q6':'Yalnızca İstanbul’da mı çalışıyorsunuz?','a6':'Elbette hayır! :) İstanbul’dan başlayan yolculuğumuz bugün çok daha geniş bir coğrafyaya uzanıyor. Bodrum, Kapadokya, Antalya ve İzmir gibi Türkiye’nin gözde destinasyonlarında düğünler gerçekleştiriyoruz. Londra’daki çiftlerimiz için de İstanbul ve Avrupa’nın seçkin lokasyonlarında, baştan sona kişiye özel düğün deneyimleri tasarlıyoruz.','q7':'Londra’da yaşarken Türkiye’deki düğünümüzü nasıl planlayabiliriz? Planlama için Türkiye’ye gelmemiz gerekiyor mu?','a7':'Elbette hayır, önce biz size geliyoruz! :) İlk tanışma toplantımızı Londra Mayfair’deki ofisimizde gerçekleştiriyor, hayallerinizi ve beklentilerinizi birlikte değerlendiriyoruz. Dilerseniz sonraki aşamalarda İstanbul’da da bir görüşme planlayabiliriz. Tüm organizasyon sürecini, Türkiye’ye gelmenize gerek kalmadan, bulunduğunuz şehirden rahatlıkla takip edebileceğiniz şekilde yönetiyoruz.','q8':'Yurt dışından gelen misafirlerimizin konaklama ve transferlerini organize ediyor musunuz?','a8':'Elbette, misafirlerinizin konaklama ve transfer organizasyonları da hizmet paketlerimiz arasında yer alıyor. Otel seçiminden havalimanı transferlerine kadar tüm detayları planlıyor, misafirlerinizin konforunu ve sizin rahatlığınızı önemsiyoruz.','q9':'Farklı kültür ve geleneklere sahip çiftler için düğün tasarlıyor musunuz?','a9':'Evet. Hindistan, Pakistan, İran, Lübnan, Azerbaycan ve Körfez ülkeleri başta olmak üzere farklı kültürlerin düğün gelenekleri konusunda deneyim sahibiyiz. Her çiftin kültürel değerlerini, aile geleneklerini ve kişisel tercihlerini tasarım sürecimizin merkezine alıyor; geleneksel ritüelleri rafine bir estetik anlayışıyla buluşturarak size özgü düğünler tasarlıyoruz.',
 'eq.eyebrow':'İletişim','eq.title':'Her güzel hikâye <em>bir merhabayla başlar.</em>','eq.lede':'Hayalinizdeki düğünü dinlemek ve onu gerçeğe dönüştürmek için sabırsızlanıyoruz.',
 'eq.s1':'Siz','eq.s2':'Gününüz','eq.s3':'Ayrıntılar','eq.s4':'Gönder',
 'eq.s1h':'Sizi tanıyalım','eq.name':'Adınız','eq.partner':'Eşinizin adı','eq.email':'Mail adresiniz','eq.phone':'Telefon ya da WhatsApp','eq.optional':'(isteğe bağlı)','eq.country':'Yaşadığınız yer',
 'eq.s2h':'Düğününüz','eq.date':'Düğün tarihi','eq.guests':'Davetli sayısı','eq.undecided':'Henüz bir tarih seçmedik','eq.setting':'Mekan tipi','eq.venue':'Aklınızdaki mekan',
 'eq.s3h':'Eklemek istedikleriniz','eq.msg':'Gününüzü nasıl hayal ediyorsunuz?','eq.heard':'Bizi nereden duydunuz?','eq.consent':'Bu talep hakkında benimle iletişime geçebilirsiniz.',
 'eq.s4h':'Kontrol edin ve gönderin','eq.back':'Geri','eq.next':'Devam','eq.send':'Talebi gönder',
 'eq.attached':'Kaydedilenlerden eklenenler','eq.attachedNone':'Henüz bir şey kaydetmediniz. Bir düğün, mekan ya da fotoğraftaki kalbe dokunarak buraya ekleyebilirsiniz.','eq.plan':'Eklenen plan','eq.services':'İlgilendiğiniz hizmetler','r.services':'Hizmetler','sv.tap':'Talebinize eklemek istediklerinize dokunun.','sv.addShort':'Ekle','sv.added':'Eklendi','t.svAdded':'Talebinize eklendi','t.svRemoved':'Talebinizden çıkarıldı',
 'eq.doneH':'Teşekkürler, {name}.','eq.doneP':'Bilgileriniz bize ulaştı. Ekibimiz konuşmak için bir zaman önererek size dönecek.','eq.preview':'Önizleme sürümü: bu form henüz bağlı değil. Canlı sitede doğrudan Royal Event ekibine gider.','eq.again':'Yeni bir talep başlatın',
 'eq.draft':'Taslak bu cihazda kaydedildi',
 'err.name':'Lütfen adınızı yazın.','err.email':'Size dönebileceğimiz bir mail adresi yazın.','err.date':'Bir tarih seçin ya da henüz seçmediğinizi işaretleyin.','err.guests':'Davetli sayısını seçin.','err.consent':'Lütfen sizinle iletişime geçmemizi onaylayın.',
 'g.0':'Seçin','g.1':'100’ün altında','g.2':'100 ile 250 arası','g.3':'250 ile 500 arası','g.4':'500 ile 1.000 arası','g.5':'1.000+',
 'h.0':'Seçin','h.1':'Instagram','h.2':'Bir arkadaş ya da aile','h.3':'Bir mekan','h.4':'Google','h.5':'Başka bir yerden',
 'r.name':'İsimler','r.email':'Mail','r.phone':'Telefon','r.country':'Yaşadığı yer','r.date':'Tarih','r.guests':'Davetli','r.setting':'Mekan tipi','r.venue':'Mekan','r.msg':'Mesaj','r.heard':'Kaynak','r.saved':'Kaydedilenler','r.plan':'Plan','r.none':'Belirtilmedi','r.undecided':'Henüz seçilmedi',
 'saved.title':'Kaydettikleriniz','saved.note':'Kaydettiğiniz düğünler, mekanlar ve fotoğraflar talebinize eklenir.','saved.go':'Talebime ekle','saved.empty':'Henüz bir şey yok. Saklamak için bir düğün, mekan ya da fotoğraftaki kalbe dokunun.','saved.remove':'Kaldır',
 't.saved':'Listenize eklendi','t.removed':'Listenizden çıkarıldı','t.plan':'Plan talebinize eklendi',
 'k.wedding':'Düğün','k.venue':'Mekan','k.photo':'Fotoğraf',
 'f.explore':'Keşfedin','f.plan':'Planlayın','f.lang':'Dil','f.family':'Family around business',
 'c.email':'Mail','c.phone':'Telefon','c.whatsapp':'WhatsApp','c.instagram':'Instagram','c.based':'Şehirler','c.based.v':'İstanbul ve Londra','c.hours':'Saatler','c.hours.v':'Her an ulaşılabilir',
 'cursor':'İncele','photoOf':'{v} fotoğrafı',
 'stat2.b':'İstanbul · Londra','lang.label':'Dil',
 'vn.open':'Mekanı görün','vn.weddings':'Burada düzenlediğimiz düğünler','vn.none':'Burada düzenlediğimiz düğünleri bize sorun.','vn.ask':'Bu mekanı sorun','vn.map':'Google Haritalar’da açın','t.venue':'Mekan talebinize eklendi',
 'vd.sh':'Avrupa yakasında, Yeniköy’de on dokuzuncu yüzyıldan kalma bir yalı. Tören rıhtımda yapılır, akşam yemeği suya birkaç adım uzaklıktaki terasta servis edilir.',
 'vd.as':'Anadolu yakasında, Kandilli’de, Boğaz’a yukarıdan bakan bahçeleriyle bir Osmanlı sarayı. Arkanızda bütün Boğaz’la bir bahçe töreni.',
 'vd.fs':'Beşiktaş’ta, Avrupa yakasının kıyısında, restore edilmiş on dokuzuncu yüzyıl Osmanlı sarayının çevresinde kurulmuş bir otel. Törenler ve çadırda akşam yemekleri için su kenarında mermer bir teras.',
 'vd.cs':'Boğaz’ın Avrupa yakasında, bugün otel olarak hizmet veren eski bir Osmanlı sarayı. Görkemli salonlar ve su boyunca uzanan bir teras.',
 'vd.sw':'Maçka’da, Boğaz’a geniş bir manzarayla bakan tepedeki otel. Balo salonu, sahne ve tam prodüksiyonlu kalabalık kutlamalara uygun.',
 'vd.lm':'Etiler’de, uzun masalara, şamdanlara ve tam bir prodüksiyona elverişli balo salonuyla bir otel.',
 'vd.pp':'Tepebaşı’nda, 1892’de Orient Express yolcuları için açılmış tarihi bir otel. Beyoğlu’nun kalbinde dönem salonları.',
 'vd.fq':'Şehrin merkezinde, Mecidiyeköy’de, kalabalık düğünlere uygun balo salonlarıyla modern bir otel.',
 'credits':'Fotoğraf kaynakları','credits.own':'Düğün fotoğrafları Royal Event Istanbul’un düzenlediği düğünlerden.','credits.wm':'Boğaz ve bazı mekan fotoğrafları Wikimedia Commons’tan alınmış olup Creative Commons lisanslarıyla kullanılmaktadır.'
},
ar: {
 'top.reach':'متاحون في أي وقت','saved':'المحفوظات','close':'إغلاق','lang.label':'اللغة',
 'nav.about':'من نحن','nav.services':'خدماتنا','nav.weddings':'حفلات الزفاف','nav.venues':'الأماكن','nav.planner':'المخطط','nav.enquire':'تواصل معنا','nav.day':'يوم الزفاف','nav.faq':'الأسئلة',
 'motto.short':'عنايةٌ في كل تفصيل، وثقةٌ في كل خطوة.',
 'hero.eyebrow':'منظمو حفلات الزفاف في إسطنبول','hero.l1':'عنايةٌ في كل تفصيل،','hero.l2':'وثقةٌ في كل خطوة.','hero.cta1':'ابدأوا التخطيط','hero.cta2':'شاهدوا حفلاتنا','hero.scroll':'مرّروا',
 'about.eyebrow':'من نحن',
 'about.text':'وُلدت Royal Event Istanbul في إسطنبول وحملت أناقتها إلى لندن، وهي شركة تنظيم فعاليات تصمّم حفلات زفاف فاخرة ومناسبات راقية <em>بحسّ جمالي خالد</em>. يجمع فريقنا الخبير، الذي نظّم العديد من حفلات الزفاف المرموقة، بين الذوق الرفيع والتصاميم الأصيلة والتنفيذ المتقن. نحوّل الفخامة إلى تجربة شخصية، ونحيي كل مناسبة بعناية تعكس شخصية أصحابها وذوقهم.',
 'about.link':'ماذا نقدّم',
 'why.t':'لماذا يختارنا العرسان؟','why.1':'<b>تصميم خاص بكم</b>مفاهيم مستوحاة من قصة كل عروسين وذوقهما الجمالي.','why.2':'<b>معكم في كل خطوة</b>تواصل ودعم متواصلان من اللقاء الأول حتى يوم الزفاف.','why.3':'<b>تخطيط شفاف وموثوق</b>عملية تتضح فيها جميع الخدمات والميزانية منذ البداية.','why.4':'<b>رؤية دولية</b>أسلوب في تنظيم المناسبات انطلاقًا من إسطنبول ولندن.','why.5':'<b>تجارب خاصة بكم بكل الأحجام</b>من الحفلات الصغيرة إلى المناسبات الكبرى، العناية نفسها بكل تفصيل.','stat1.k':'الضيوف','stat2.k':'المدن','stat3.k':'التواصل','stat4.k':'العرض','stat1.b':'+1,000','stat1.s':'ضيف في احتفال واحد','stat2.b':'إسطنبول · لندن','stat2.s':'المدينتان اللتان نعمل منهما','stat3.b':'في أي وقت','stat3.s':'دون ساعات عمل أو مناوبات محددة','stat4.b':'سعر إجمالي واحد','stat4.s':'عرض مفصّل وشفاف يذكر كل الخدمات',
 'hm.svAll':'كل الخدمات','hm.wdAll':'كل حفلات الزفاف','hm.vnAll':'كل الأماكن','hm.cta':'يبدأ يومكم <em>بتاريخ</em>','sv.eyebrow':'خدماتنا','sv.title':'قصتكم أولًا، <em>ثم التخطيط والتصميم والإنتاج</em>','sv.lede':'ثلاثة أجزاء من خطة واحدة يتولاها فريق واحد. يمكنكم الاستعانة بنا في الثلاثة معًا أو البدء بواحد منها.',
 'sv.design':'التخطيط','sv.design.p':'نبدأ بالإحساس الذي تريدونه لتلك الأمسية، ثم نحوّله إلى خطة يمكنكم رؤيتها: الألوان والزهور والإضاءة والطاولات والمسرح.','sv.design.l':['التعارف ورؤية الزفاف','الفكرة والتصميم الإبداعي','إدارة الميزانية والتنظيم','برنامج الزفاف والتنسيق'],'sv.design.d':['نصغي إلى أحلامكم ونرسم معكم أجمل رؤية لحفل زفافكم.','نصمم فكرة فريدة تعكس روح حفل زفافكم.','ندير المراحل كلها وفق خطة واضحة، ونستثمر ميزانيتكم على أفضل وجه.','نكون إلى جانبكم يوم الزفاف ليمضي كل شيء بلا أي خلل.'],
 'sv.decor':'التصميم','sv.decor.p':'نصنع عالمًا جماليًا خالدًا يليق بقصتكم.','sv.decor.l':['الفكرة ولوحة الإلهام','لوحة الألوان وتصميم الزهور','تصميم المساحات والتوزيع','الدعوات والقوائم والتصميم الجرافيكي'],'sv.decor.d':['نستلهم من قصتكم روح حفل زفافكم، ونصوغها في فكرة خاصة ولوحة إلهام.','نختار لوحة ألوان تناسب المكان والموسم وذوقكم، ونكمل الأجواء بتصميم الزهور.','نراعي عمارة المكان وحركة الضيوف فيه، ونخطط توزيعًا متقنًا وتصميمًا مدروسًا للمساحات.','من الدعوات والقوائم إلى لوحة الاستقبال، تحمل كل التفاصيل الجرافيكية الطابع الجمالي لحفل زفافكم بانسجام تام.'],
 'sv.prod':'الإنتاج','sv.prod.p':'نحوّل كل تفصيل صممناه إلى تجربة متقنة.','sv.prod.l':['ديكور خاص وتصنيع','تصميم المسرح والصوت والإضاءة','التركيب والتنفيذ الفني','إدارة عمليات يوم الزفاف'],'sv.prod.d':['نحوّل إلى واقع ديكورات وتصاميم مساحات فريدة، مخصصة لفكرة حفل زفافكم.','نقدم حلولًا احترافية للمسرح والصوت والإضاءة تعزز أجواء مناسبتكم.','ينفّذ فريقنا المتمرس كل تفاصيل التصميم في الموقع بإتقان تام.','ندير جميع العمليات الفنية في وقت واحد، ليمضي يوم زفافكم بسلاسة ودون أي عوائق.'],
 'sv.cap.design':'سيارة الزفاف، Four Seasons Bosphorus','sv.cap.decor':'قاعة الاحتفالات، Swissôtel The Bosphorus','sv.cap.prod':'حلبة الرقص، Sait Halim Paşa Yalısı',
 'promise.eyebrow':'مع اقتراب الموعد','promise.q':'كل حب <em>يستحق تصميمًا فريدًا.</em>','promise.sig':'نستلهم من قصتكم ونصمم حفلات زفاف خالدة.',
 'wd.eyebrow':'حفلاتنا','wd.title':'أحلام <em>تحوّلت إلى حقيقة</em>','f.all':'الكل','set.waterside':'البوسفور والواجهة البحرية','set.palace':'قصر أو يالي','set.ballroom':'قاعة احتفالات في فندق',
 'wd.view':'شاهدوا الحفل','wd.showing':'عرض {n} من أصل {t} حفلات','wd.photos':'صورة','wd.venue':'المكان','wd.date':'التاريخ','wd.setting':'نوع المكان','wd.couple':'العروسان','wd.next':'الحفل التالي',
 'vn.eyebrow':'الأماكن','vn.title':'أماكن <em>نعرفها جيدًا</em>','vn.lede':'نظّمنا حفلات زفاف في كل واحد من هذه الأماكن. اضغطوا على أي مكان لمعرفة المزيد، واحفظوا ما يعجبكم لنضيفه إلى طلبكم.',
 'vn.open':'عرض المكان','vn.weddings':'حفلاتنا هنا','vn.none':'اسألونا عن حفلات الزفاف التي نظّمناها هنا.','vn.ask':'اسألوا عن هذا المكان','vn.map':'افتحوا في خرائط Google','t.venue':'أُضيف المكان إلى طلبكم',
 'vd.sh':'يالي من القرن التاسع عشر على الماء في يني كوي على الضفة الأوروبية. تُقام المراسم على الرصيف، ويُقدَّم العشاء على التراس على بُعد خطوات من الماء.',
 'vd.as':'قصر عثماني في قانديلي على الضفة الآسيوية، تطل حدائقه من علٍ على البوسفور. مراسم في الحديقة والمضيق كله خلفكم.',
 'vd.fs':'فندق على الواجهة المائية الأوروبية في بشكتاش، يضم قصرًا عثمانيًا من القرن التاسع عشر جرى ترميمه. تراس رخامي على الماء للمراسم وللعشاء تحت الخيام.',
 'vd.cs':'قصر عثماني سابق على الضفة الأوروبية للبوسفور، وهو اليوم فندق. قاعات فخمة وتراس طويل على الماء.',
 'vd.sw':'فندق على تلة في ماتشكا يطل على البوسفور بإطلالة واسعة. قاعته تناسب الاحتفالات الكبيرة مع مسرح وإنتاج كامل.',
 'vd.lm':'فندق في إتيلر بقاعة احتفالات تتسع للطاولات الطويلة والشمعدانات والإنتاج الكامل.',
 'vd.pp':'فندق تاريخي في تبه باشي افتُتح عام 1892 لاستقبال مسافري قطار الشرق السريع. قاعات تحمل طابع تلك الحقبة في قلب بيوغلو.',
 'vd.fq':'فندق حديث في مجيدية كوي في قلب المدينة، بقاعات احتفالات تناسب حفلات الزفاف الكبيرة.',
 'pl.eyebrow':'المخطط','pl.title':'نحو اليوم الذي تحلمون به، <em>خطوة بخطوة.</em>','pl.lede':'اختاروا تاريخًا وبعض التفاصيل. تتحدّث الخطة أدناه مع كل اختيار وتبيّن ما يحدث ومتى.',
 'pl.vpick':'المكان المفضل','pl.vpickPh':'اختاروا مكانًا أو أكثر','pl.vpickN':'تم اختيار {n}','pl.other':'أخرى','pl.otherPh':'اكتبوا اسم المكان الذي تفكرون فيه','pl.done':'تم','su.eyebrow':'الاستدامة','su.title':'أيام أنيقة <em>بأثر أخف</em>','su.pol':'سياسة الاستدامة','su.foot':'نقلل أثرنا البيئي','su.intro':'انسجامًا مع رسالتنا وقيمنا، وسعيًا لتحقيق هدفنا في الالتزام الكامل بالتنمية المستدامة، نلتزم في جميع جوانب عملنا بما يلي:','su.p':['دمج اعتبارات الاستدامة في جميع قراراتنا التجارية.','التعامل فقط مع الشركات التي لديها سياسة استدامة معتمدة.','ضمان أن تكون المنتجات والخدمات من مصادر مسؤولة.','الالتزام بجميع التشريعات واللوائح وقواعد الممارسة المعمول بها، وتجاوزها حيثما أمكن.','تشجيع موظفينا والمتعاقدين معنا على أن يكونوا دعاةً للاستدامة.'],'su.f':['زهور موسمية من مزارعين محليين حيثما أمكن.','نعيد استخدام الديكور والأقمشة والهياكل من حفل إلى آخر.','أثاث وأدوات مائدة مستأجرة بدلًا من المنتجات ذات الاستخدام الواحد.','دعوات وخطط رقمية كلما فضّلها العروسان.'],'ft.mail':'البريد الإلكتروني','ft.title':'اكتشفوا <em>عالم Royal Event.</em>','ft.sub':'قصص حب حقيقية وتصاميم أصيلة واحتفالات ملهمة.','ft.ist':'إسطنبول','ft.lon':'لندن','pl.date':'تاريخ الزفاف','pl.change':'تغيير','pl.togo':'المتبقي {n} يوم','pl.sample':'هذا تاريخ على سبيل المثال. اضغطوا على المربع لاختيار تاريخكم.','pl.guests':'عدد الضيوف','pl.setting':'نوع المكان','pl.ceremony':'المراسم','pl.civil':'عقد مدني فقط','pl.both':'عقد مدني ومراسم رمزية','pl.abroad':'كثير من ضيوفنا قادمون من الخارج','pl.uk':'أحدنا مواطن بريطاني',
 'pl.days':'يوم','pl.hours':'ساعة','pl.min':'دقيقة','pl.sec':'ثانية','pl.tables':'{n} طاولة مستديرة لعشرة أشخاص','pl.guestsN':'{n} ضيف',
 'pl.venues':'أماكن تناسب هذا النوع وعدد الضيوف','pl.cap':'حتى {n} ضيف جلوسًا','pl.vnone':'لا يتسع أي من الأماكن في قائمتنا لهذا العدد من الضيوف جلوسًا في هذا النوع. أخبرونا بخطتكم وسنقترح عليكم المكان المناسب.','pl.send':'أرسلوا هذه الخطة مع طلبي','pl.fine':'التواريخ إرشادية. نؤكد الخطة النهائية معكم بعد محادثتنا الأولى.',
 'pl.past':'يرجى اختيار تاريخ في المستقبل.','pl.short':'موعدكم قريب. جمعنا الخطوات الأولى معًا لنبدأ اليوم. تواصلوا معنا في أقرب وقت.','pl.now':'ابدأوا الآن',
 'pl.legal1':'في تركيا، العقد المدني وحده هو الملزم قانونيًا، وتُقام المراسم الرمزية أو الدينية بعده.','pl.legal2':'بما أن أحدكما مواطن بريطاني، ستحتاجان إلى وثيقة Affidavit for Marriage مصدّقة بالأبوستيل. نتابع معكما الأوراق خطوة بخطوة.',
 'm.first':'المحادثة الأولى','m.first.d':'تاريخكم ومدينتكم وعدد الضيوف والإحساس الذي تريدونه لليوم.',
 'm.venue':'تأكيد المكان','m.venue.d':'الموافقة على عرضكم المفصّل والشفاف بسعر إجمالي واحد.',
 'm.concept':'فكرة التصميم','m.concept.d':'الألوان والزهور والإضاءة والإطار العام للأمسية.',
 'm.std':'إشعار بالموعد للضيوف في الخارج','m.std.d':'يحتاج الضيوف المسافرون إلى وقت لحجز الرحلات والفنادق.',
 'm.prod':'خطة الإنتاج','m.prod.d':'المسرح والصوت والإضاءة ومخطط القاعة.',
 'm.uk':'أوراق المملكة المتحدة','m.uk.d':'التقديم على وثيقة Affidavit for Marriage المصدّقة بالأبوستيل.',
 'm.civil':'وثائق العقد المدني','m.civil.d':'نحضّر معكم الوثائق التي يطلبها مكتب الزواج.',
 'm.sym':'خطة المراسم الرمزية','m.sym.d':'الترتيب والموسيقى والكلمات للمراسم التي تلي العقد المدني.',
 'm.inv':'الدعوات والردود','m.inv.d':'تُرسل الدعوات ونتابع كل رد.',
 'm.seat':'مخطط الجلوس وبرنامج اليوم','m.seat.d':'مخطط الجلوس النهائي والبرنامج دقيقة بدقيقة.',
 'm.walk':'الجولة الأخيرة','m.walk.d':'نتجوّل في المكان مع جميع الموردين.',
 'm.day':'يوم زفافكم','m.day.d':'كل شيء يسير كما يجب. ونحن ندير سير اليوم.',
 'day.eyebrow':'يوم الزفاف','day.title':'ساعة بساعة <em>على البوسفور</em>','day.lede':'عرس صيفي نموذجي على الماء، بصور حقيقية للبوسفور مع تغيّر الضوء. اسحبوا عبر اليوم أو اضغطوا زر التشغيل.','day.sample':'يوم نموذجي',
 'e.ready':'التحضير','e.ready.p':'الشعر والمكياج وغداء هادئ. نتفقد المكان بينما ترتاحون.',
 'e.port':'جلسة التصوير','e.port.p':'اللقاء الأول والصور الشخصية والضوء ما زال ناعمًا.',
 'e.arr':'وصول الضيوف','e.arr.p':'مشروبات الترحيب على التراس، وبطاقات الجلوس جاهزة، ودخول هادئ.',
 'e.cer':'المراسم','e.cer.p':'المراسم على الماء، في توقيت يناسب ضوء المساء.',
 'e.sun':'كوكتيل الغروب','e.sun.p':'يتحول الضوء إلى الذهبي ثم الأزرق، وتنتقل الموسيقى إلى التراس.',
 'e.din':'العشاء','e.din.p':'طبقًا بعد طبق، والمطبخ والمسرح يعملان وفق جدول واحد.',
 'e.dance':'الرقصة الأولى','e.dance.p':'تخفت الأضواء، أغنية واحدة، وكل الأنظار عليكما.',
 'e.party':'السهرة','e.party.p':'تتولى الفرقة الموسيقية المسرح. نحن نراقب الوقت، لا أنتم.',
 'e.bye':'الوداع','e.bye.p':'الأغنية الأخيرة، والسيارات عند الباب، وفريق يبقى حتى يغادر آخر ضيف.',
 'pr.eyebrow':'كيف نعمل','pr.title':'كيف <em>تسير المراحل؟</em>',
 's1.h':'اللقاء التعريفي الأول','s1.p':'نخصص الوقت للتعرف عليكم وفهم أحلامكم وتوقعاتكم وأولوياتكم، ونضع معًا الإطار الأساسي للحفل.','s2.h':'اختيار المكان','s2.p':'نحدد الأماكن التي تناسب طابع حفلكم وعدد ضيوفكم وميزانيتكم، ونرافقكم في مرحلة الاختيار.','s3.h':'التصميم والمفهوم','s3.p':'من لوحة الألوان والزهور إلى الإضاءة وتصميم المسرح، نتناول كل التفاصيل في انسجام تام لنصنع مفهومًا خاصًا بكم.','s4.h':'مخطط الجلوس','s4.p':'نُعد مخطط الجلوس المثالي مع مراعاة طابع المكان وعدد الضيوف وراحة ضيوفكم.','s5.h':'الإنتاج والترفيه','s5.p':'نخطط بعناية للبنية التقنية وأنظمة الصوت والإضاءة وتركيب المسرح وجدول التنفيذ. ومن اختيار المطربين والأوركسترا والفرق الثلاثية وفرق الرقص الشعبي إلى تسلسل العروض، نصوغ برنامج الترفيه بالكامل بما يناسب أجواء حفلكم وذوقكم الموسيقي.','s6.h':'الدعوات وإدارة تأكيد الحضور','s6.p':'ندير العملية كاملة، من تصميم دعوات تنسجم مع مفهومكم إلى متابعة تأكيدات حضور الضيوف.','s7.h':'اجتماع التنسيق مع المكان','s7.p':'نجتمع مع إدارة المكان وجميع فرق الخدمة لنحدد تسلسل الحفل وتوزيع المهام واللمسات الأخيرة.',
 'mq.eyebrow':'كلّ منها <em>قصة حب مختلفة</em>',
 'faq.eyebrow':'الأسئلة','faq.title':'أول ما <em>يسألنا عنه العرسان</em>',
 'q1':'قبل كم من الوقت من موعد زفافنا يجب أن نتواصل معكم؟','a1':'ننصحكم بالتواصل معنا قبل موعد زفافكم بثلاثة أشهر على الأقل. وخاصة لمواعيد الصيف والأماكن المميزة على البوسفور، فإن البدء المبكر في التخطيط يمنحكم ميزة كبيرة في اختيار المكان وضمان توفر فرق الخدمة التي تفضلونها. وإن كان موعدكم قريبًا، يمكنكم التواصل معنا لنبحث معًا في الخيارات المتاحة.',
 'q2':'هل الزواج في تركيا معترف به قانونيًا؟','a2':'في تركيا، العقد المدني وحده هو الملزم قانونيًا، وتليه المراسم الرمزية أو الدينية. يحتاج المواطنون البريطانيون إلى وثيقة Affidavit for Marriage مصدّقة بالأبوستيل. نتابع معكم الأوراق خطوة بخطوة.',
 'q3':'كم عدد الضيوف الذي يمكنكم تنظيم حفل له؟','a3':'لا يوجد حد لذلك بالنسبة لنا! فقد نظمنا حتى اليوم حفلات استقبلت أكثر من 1,000 ضيف. فكم ضيفًا تودون استقبالهم؟',
 'q4':'كيف يُعدّ عرض الأسعار لديكم؟','a4':'نتحدث معًا أولًا عن توقعاتكم وتفضيلاتكم وجميع تفاصيل حفلكم. ثم نُعد لكم عرضًا مفصّلًا خاصًا بكم، نوضح فيه محتوى كل خدمة نقدمها ونطاقها وكميتها. إنها عملية شفافة ترون فيها ميزانيتكم الإجمالية بوضوح منذ البداية.',
 'q5':'متى يمكننا التواصل معكم؟','a5':'في أي وقت تشاؤون! :) بالنسبة لنا، لا تقتصر عملية التنظيم على ساعات العمل. عندما يخطر لكم سؤال، أو تودون مشاركة فكرة، أو يطرأ تغيير في اللحظة الأخيرة، نحن دائمًا إلى جانبكم.',
 'q6':'هل تعملون في إسطنبول فقط؟','a6':'بالطبع لا! :) رحلتنا التي بدأت في إسطنبول تمتد اليوم إلى نطاق أوسع بكثير. ننظم حفلات الزفاف في أبرز الوجهات في تركيا مثل بودروم وكابادوكيا وأنطاليا وإزمير. ولعرساننا في لندن، نصمم أيضًا تجارب زفاف خاصة بالكامل في إسطنبول وفي أرقى المواقع في أوروبا.','q7':'نعيش في لندن، فكيف يمكننا التخطيط لزفافنا في تركيا؟ هل نحتاج إلى السفر إلى تركيا من أجل التخطيط؟','a7':'بالطبع لا، فنحن من يأتي إليكم أولًا! :) نعقد لقاءنا التعريفي الأول في مكتبنا في مايفير بلندن، ونستعرض معًا أحلامكم وتوقعاتكم. ويمكننا، إن رغبتم، ترتيب لقاء في إسطنبول في مراحل لاحقة. ندير عملية التنظيم بأكملها بحيث تتابعونها بسهولة من مدينتكم دون الحاجة إلى السفر إلى تركيا.','q8':'هل تنظمون الإقامة والتنقلات لضيوفنا القادمين من الخارج؟','a8':'بالطبع، فتنظيم إقامة ضيوفكم وتنقلاتهم جزء من باقات خدماتنا. نخطط لكل التفاصيل من اختيار الفنادق إلى التنقل من المطار وإليه، حرصًا على راحة ضيوفكم وراحة بالكم.','q9':'هل تصممون حفلات زفاف لأزواج من ثقافات وتقاليد مختلفة؟','a9':'نعم. لدينا خبرة في تقاليد الزفاف لدى ثقافات متعددة، وفي مقدمتها الهند وباكستان وإيران ولبنان وأذربيجان ودول الخليج. نضع القيم الثقافية لكل عروسين وتقاليد عائلتيهما وتفضيلاتهما الشخصية في قلب عملية التصميم، ونجمع الطقوس التقليدية مع ذوق جمالي راقٍ لنصمم حفلات زفاف خاصة بكم.',
 'eq.eyebrow':'تواصل معنا','eq.title':'كل قصة جميلة <em>تبدأ بتحية.</em>','eq.lede':'نتشوّق لسماع تفاصيل زفاف أحلامكم وتحويله إلى حقيقة.',
 'eq.s1':'أنتم','eq.s2':'يومكم','eq.s3':'التفاصيل','eq.s4':'الإرسال',
 'eq.s1h':'تعريف بكم','eq.name':'الاسم','eq.partner':'اسم الشريك','eq.email':'البريد الإلكتروني','eq.phone':'الهاتف أو واتساب','eq.optional':'(اختياري)','eq.country':'بلد الإقامة',
 'eq.s2h':'يومكم','eq.date':'تاريخ الزفاف','eq.guests':'عدد الضيوف','eq.undecided':'لم نحدد تاريخًا بعد','eq.setting':'نوع المكان','eq.venue':'مكان في بالكم',
 'eq.s3h':'تفاصيل أخرى','eq.msg':'كيف تتخيلون يومكم؟','eq.heard':'كيف سمعتم عنا؟','eq.consent':'أوافق على تواصلكم معي بخصوص هذا الطلب.',
 'eq.s4h':'راجعوا وأرسلوا','eq.back':'رجوع','eq.next':'متابعة','eq.send':'إرسال الطلب',
 'eq.attached':'مرفق من محفوظاتكم','eq.attachedNone':'لم تحفظوا شيئًا بعد. اضغطوا على القلب في أي حفل أو مكان أو صورة لإرفاقه هنا.','eq.plan':'الخطة المرفقة','eq.services':'الخدمات التي تهمكم','r.services':'الخدمات','sv.tap':'اضغطوا على ما تودّون إضافته إلى طلبكم.','sv.addShort':'أضف','sv.added':'أُضيف','t.svAdded':'أُضيف إلى طلبكم','t.svRemoved':'أُزيل من طلبكم',
 'eq.doneH':'شكرًا لكم، {name}.','eq.doneP':'وصلتنا بياناتكم. سيتواصل معكم فريقنا ويقترح موعدًا للحديث.','eq.preview':'نسخة تجريبية: هذا النموذج غير مربوط بعد. في الموقع الفعلي يصل مباشرة إلى فريق Royal Event.','eq.again':'ابدأوا طلبًا جديدًا',
 'eq.draft':'حُفظت المسودة على هذا الجهاز',
 'err.name':'يرجى كتابة اسمكم.','err.email':'يرجى إدخال بريد إلكتروني يمكننا الرد عليه.','err.date':'اختاروا تاريخًا أو حدّدوا أنكم لم تختاروا بعد.','err.guests':'اختاروا عدد الضيوف.','err.consent':'يرجى الموافقة على تواصلنا معكم.',
 'g.0':'اختاروا','g.1':'أقل من 100','g.2':'من 100 إلى 250','g.3':'من 250 إلى 500','g.4':'من 500 إلى 1,000','g.5':'أكثر من 1,000',
 'h.0':'اختاروا','h.1':'إنستغرام','h.2':'صديق أو أحد أفراد العائلة','h.3':'أحد الأماكن','h.4':'جوجل','h.5':'مصدر آخر',
 'r.name':'الأسماء','r.email':'البريد الإلكتروني','r.phone':'الهاتف','r.country':'مكان الإقامة','r.date':'التاريخ','r.guests':'الضيوف','r.setting':'نوع المكان','r.venue':'المكان','r.msg':'الرسالة','r.heard':'المصدر','r.saved':'المحفوظات','r.plan':'الخطة','r.none':'غير محدد','r.undecided':'لم يُحدد بعد',
 'saved.title':'قائمتكم المحفوظة','saved.note':'تُرفق الحفلات والأماكن والصور المحفوظة بطلبكم.','saved.go':'أضيفوها إلى طلبي','saved.empty':'لا شيء هنا بعد. اضغطوا على القلب في أي حفل أو مكان أو صورة للاحتفاظ به.','saved.remove':'إزالة',
 't.saved':'أُضيف إلى قائمتكم','t.removed':'أُزيل من قائمتكم','t.plan':'أُرفقت الخطة بطلبكم',
 'k.wedding':'حفل','k.venue':'مكان','k.photo':'صورة',
 'f.explore':'استكشفوا','f.plan':'خطّطوا','f.lang':'اللغة','f.family':'Family around business',
 'c.email':'البريد الإلكتروني','c.phone':'الهاتف','c.whatsapp':'واتساب','c.instagram':'إنستغرام','c.based':'مدننا','c.based.v':'إسطنبول ولندن','c.hours':'التواصل','c.hours.v':'متاحون في أي وقت',
 'credits':'حقوق الصور','credits.own':'صور الأعراس من حفلات نظّمتها Royal Event Istanbul.','credits.wm':'صور البوسفور وبعض الأماكن من Wikimedia Commons، مستخدمة وفق تراخيص Creative Commons الخاصة بها.',
 'cursor':'عرض','photoOf':'صورة من {v}'
},
fa: {
 'top.reach':'همیشه در دسترس','saved':'ذخیره‌ها','close':'بستن','lang.label':'زبان',
 'nav.about':'درباره ما','nav.services':'خدمات','nav.weddings':'عروسی‌ها','nav.venues':'مکان‌ها','nav.planner':'برنامه‌ریز','nav.enquire':'تماس','nav.day':'روز عروسی','nav.faq':'پرسش‌ها',
 'motto.short':'دقت در هر جزئیات، اعتماد در هر قدم.',
 'hero.eyebrow':'برگزارکننده مراسم عروسی در استانبول','hero.l1':'دقت در هر جزئیات،','hero.l2':'اعتماد در هر قدم.','hero.cta1':'شروع برنامه‌ریزی','hero.cta2':'عروسی‌های ما را ببینید','hero.scroll':'پایین بروید',
 'about.eyebrow':'درباره ما',
 'about.text':'Royal Event Istanbul که در استانبول متولد شد و ظرافتش را به لندن برد، یک شرکت برگزاری مراسم است که عروسی‌های لوکس و مهمانی‌های فاخر را <em>با نگاهی زیبایی‌شناسانه و ماندگار</em> طراحی می‌کند. با تیم باتجربه‌ای که تاکنون عروسی‌های معتبر بسیاری را برگزار کرده است، زیبایی‌شناسی ظریف، طراحی‌های اصیل و اجرای بی‌نقص را کنار هم می‌آوریم. لوکس را به تجربه‌ای شخصی تبدیل می‌کنیم و هر مراسم را با ظرافتی اجرا می‌کنیم که شخصیت و سلیقه میزبانان را نشان دهد.',
 'about.link':'کارهایی که انجام می‌دهیم',
 'why.t':'چرا زوج‌ها ما را انتخاب می‌کنند؟','why.1':'<b>طراحی مخصوص شما</b>کانسپت‌هایی برگرفته از داستان و سلیقه زیبایی‌شناختی هر زوج.','why.2':'<b>در هر قدم کنار شما</b>ارتباط و پشتیبانی پیوسته از نخستین دیدار تا روز عروسی.','why.3':'<b>برنامه‌ریزی شفاف و قابل اعتماد</b>روندی که همه خدمات و بودجه از همان ابتدا روشن است.','why.4':'<b>نگاهی بین‌المللی</b>رویکردی به برگزاری مراسم با مرکزیت استانبول و لندن.','why.5':'<b>تجربه‌هایی مخصوص شما در هر مقیاس</b>از مهمانی‌های کوچک تا مراسم بزرگ، همان دقت در هر جزئیات.','stat1.k':'مهمانان','stat2.k':'شهرها','stat3.k':'در دسترس بودن','stat4.k':'پیشنهاد','stat1.b':'+1,000','stat1.s':'مهمان در یک جشن','stat2.b':'استانبول · لندن','stat2.s':'دو شهری که در آن‌ها کار می‌کنیم','stat3.b':'هر زمان','stat3.s':'بدون ساعت کاری یا شیفت مشخص','stat4.b':'یک مبلغ کل','stat4.s':'پیشنهادی دقیق و شفاف با همه خدمات',
 'hm.svAll':'همه خدمات','hm.wdAll':'همه عروسی‌ها','hm.vnAll':'همه مکان‌ها','hm.cta':'روز شما <em>با یک تاریخ آغاز می‌شود</em>','sv.eyebrow':'خدمات','sv.title':'اول داستان شما، <em>سپس برنامه‌ریزی، طراحی و اجرا</em>','sv.lede':'سه بخش از یک برنامه، با یک تیم. می‌توانید برای هر سه به ما مراجعه کنید یا از یکی شروع کنید.',
 'sv.design':'برنامه‌ریزی','sv.design.p':'از حسی شروع می‌کنیم که می‌خواهید آن شب داشته باشد. سپس آن را به برنامه‌ای تبدیل می‌کنیم که بتوانید ببینید: رنگ، گل، نور، میزها و صحنه.','sv.design.l':['آشنایی و چشم‌انداز عروسی','ایده و طراحی خلاقانه','مدیریت بودجه و برگزاری','برنامه عروسی و هماهنگی'],'sv.design.d':['رویاهای شما را می‌شنویم و با هم ویژه‌ترین تصویر را برای عروسی‌تان می‌سازیم.','ایده‌ای اصیل طراحی می‌کنیم که روح عروسی شما را نشان دهد.','همه مراحل را با برنامه‌ای شفاف مدیریت می‌کنیم و از بودجه شما به بهترین شکل استفاده می‌کنیم.','در روز عروسی کنار شما هستیم تا همه چیز بی‌نقص پیش برود.'],
 'sv.decor':'طراحی','sv.decor.p':'دنیایی زیبا و ماندگار می‌سازیم که از آن داستان شماست.','sv.decor.l':['ایده و مودبورد','پالت رنگ و طراحی گل','طراحی فضا و چیدمان','کارت دعوت، منو و طراحی گرافیک'],'sv.decor.d':['با الهام از داستان شما، روح عروسی‌تان را در قالب ایده‌ای ویژه و یک مودبورد شکل می‌دهیم.','پالت رنگی متناسب با مکان، فصل و سلیقه شما می‌سازیم و با طراحی گل، فضا را کامل می‌کنیم.','با توجه به معماری و جریان حرکت در مکان، چیدمان و طراحی فضایی بی‌نقصی را برنامه‌ریزی می‌کنیم.','در کارت دعوت، منو، تابلوی خوشامد و همه جزئیات گرافیکی، زبان زیبایی‌شناختی عروسی شما را یکپارچه نشان می‌دهیم.'],
 'sv.prod':'اجرا','sv.prod.p':'هر جزئیاتی را که طراحی کرده‌ایم، به تجربه‌ای بی‌نقص تبدیل می‌کنیم.','sv.prod.l':['دکور اختصاصی و ساخت','طراحی صحنه، صدا و نور','نصب و اجرای فنی','مدیریت عملیات روز عروسی'],'sv.prod.d':['دکور و طراحی فضای اصیلی را که مخصوص ایده عروسی شماست، به واقعیت تبدیل می‌کنیم.','راهکارهای حرفه‌ای صحنه، صدا و نور ارائه می‌دهیم که حال و هوای مراسم شما را پررنگ‌تر می‌کند.','همه جزئیات طراحی را با تیم باتجربه خود، بی‌نقص در محل اجرا می‌کنیم.','همه فرایندهای فنی را هم‌زمان مدیریت می‌کنیم تا روز عروسی شما روان و بی‌دغدغه بگذرد.'],
 'sv.cap.design':'ماشین عروس، Four Seasons Bosphorus','sv.cap.decor':'سالن جشن، Swissôtel The Bosphorus','sv.cap.prod':'پیست رقص، Sait Halim Paşa Yalısı',
 'promise.eyebrow':'نزدیک به روز مراسم','promise.q':'هر عشقی <em>شایسته طراحی بی‌همتاست.</em>','promise.sig':'از داستان شما الهام می‌گیریم و عروسی‌هایی ماندگار طراحی می‌کنیم.',
 'wd.eyebrow':'عروسی‌های ما','wd.title':'رویاهایی <em>که به حقیقت پیوستند</em>','f.all':'همه','set.waterside':'بسفر و ساحل','set.palace':'کاخ یا یالی','set.ballroom':'سالن جشن هتل',
 'wd.view':'دیدن مراسم','wd.showing':'نمایش {n} از {t} عروسی','wd.photos':'عکس','wd.venue':'مکان','wd.date':'تاریخ','wd.setting':'نوع مکان','wd.couple':'زوج','wd.next':'عروسی بعدی',
 'vn.eyebrow':'مکان‌ها','vn.title':'مکان‌هایی که <em>خوب می‌شناسیم</em>','vn.lede':'در هر یک از این مکان‌ها عروسی برگزار کرده‌ایم. روی هر مکان بزنید تا بیشتر ببینید و موارد دلخواهتان را ذخیره کنید تا به درخواستتان اضافه کنیم.',
 'vn.open':'دیدن مکان','vn.weddings':'عروسی‌های ما در اینجا','vn.none':'درباره عروسی‌هایی که اینجا برگزار کرده‌ایم از ما بپرسید.','vn.ask':'درباره این مکان بپرسید','vn.map':'باز کردن در Google Maps','t.venue':'مکان به درخواست شما اضافه شد',
 'vd.sh':'یالی‌ای از قرن نوزدهم در ینی‌کوی، در ساحل اروپایی. مراسم روی اسکله برگزار می‌شود و شام روی تراس، چند قدم آن طرف‌تر از آب، سرو می‌شود.',
 'vd.as':'کاخی عثمانی در کاندیللی، در ساحل آسیایی، با باغ‌هایی که از بالا به بسفر نگاه می‌کنند. مراسمی در باغ با تمام تنگه پشت سرتان.',
 'vd.fs':'هتلی در ساحل اروپایی در بشیکتاش که کاخی عثمانی از قرن نوزدهم را در خود دارد و مرمت شده است. تراسی مرمرین کنار آب برای مراسم و شام زیر چادر.',
 'vd.cs':'کاخ عثمانی سابق در ساحل اروپایی بسفر که امروز هتل است. سالن‌های باشکوه و تراسی طولانی کنار آب.',
 'vd.sw':'هتلی روی تپه در ماچکا با چشم‌اندازی گسترده به بسفر. سالن جشن آن برای جشن‌های بزرگ با صحنه و اجرای کامل مناسب است.',
 'vd.lm':'هتلی در اتیلر با سالن جشنی مناسب برای میزهای بلند، شمعدان‌ها و اجرای کامل.',
 'vd.pp':'هتلی تاریخی در تپه‌باشی که در سال 1892 برای مسافران قطار اورینت اکسپرس افتتاح شد. سالن‌هایی با حال و هوای آن دوران در قلب بی‌اوغلو.',
 'vd.fq':'هتلی مدرن در مجیدیه‌کوی، در مرکز شهر، با سالن‌های جشن مناسب برای عروسی‌های بزرگ.',
 'pl.eyebrow':'برنامه‌ریز','pl.title':'به سوی روز رویایی شما، <em>قدم به قدم.</em>','pl.lede':'یک تاریخ و چند جزئیات انتخاب کنید. برنامه زیر با هر انتخاب به‌روز می‌شود و نشان می‌دهد هر کار چه زمانی انجام می‌شود.',
 'pl.vpick':'مکان مورد نظر','pl.vpickPh':'یک یا چند مکان انتخاب کنید','pl.vpickN':'{n} مورد انتخاب شد','pl.other':'دیگر','pl.otherPh':'نام مکان مورد نظرتان را بنویسید','pl.done':'تأیید','su.eyebrow':'پایداری','su.title':'روزهایی زیبا <em>با ردپایی سبک‌تر</em>','su.pol':'سیاست پایداری','su.foot':'کاهش ردپای ما','su.intro':'همسو با هدف و ارزش‌هایمان، و برای تحقق تعهد کامل‌مان به توسعه پایدار، در همه بخش‌های کارمان متعهد می‌شویم:','su.p':['ملاحظات پایداری را در همه تصمیم‌های کاری خود لحاظ کنیم.','تنها با کسب‌وکارهایی همکاری کنیم که سیاست پایداری دارند.','اطمینان حاصل کنیم که محصولات و خدمات از منابع مسئولانه تهیه می‌شوند.','از همه قوانین، مقررات و آیین‌نامه‌های مربوط پیروی کنیم و هر جا ممکن باشد از آن‌ها فراتر رویم.','کارکنان و پیمانکاران خود را به حمایت از پایداری تشویق کنیم.'],'su.f':['هر جا ممکن باشد، گل‌های فصلی از پرورش‌دهندگان محلی.','دکور، پارچه‌ها و سازه‌ها را از یک عروسی به عروسی دیگر دوباره استفاده می‌کنیم.','مبلمان و ظروف اجاره‌ای به جای اقلام یک‌بار مصرف.','دعوت‌نامه و برنامه دیجیتال، هر وقت زوج‌ها ترجیح دهند.'],'ft.mail':'ایمیل','ft.title':'دنیای Royal Event <em>را کشف کنید.</em>','ft.sub':'داستان‌های عاشقانه واقعی، طراحی‌های اصیل و جشن‌هایی الهام‌بخش.','ft.ist':'استانبول','ft.lon':'لندن','pl.date':'تاریخ عروسی','pl.change':'تغییر','pl.togo':'{n} روز مانده','pl.sample':'این یک تاریخ نمونه است. برای انتخاب تاریخ خود روی کادر بزنید.','pl.guests':'تعداد مهمانان','pl.setting':'نوع مکان','pl.ceremony':'مراسم','pl.civil':'فقط عقد رسمی','pl.both':'عقد رسمی و مراسم نمادین','pl.abroad':'بسیاری از مهمانان ما از خارج می‌آیند','pl.uk':'یکی از ما شهروند بریتانیاست',
 'pl.days':'روز','pl.hours':'ساعت','pl.min':'دقیقه','pl.sec':'ثانیه','pl.tables':'{n} میز گرد ده نفره','pl.guestsN':'{n} مهمان',
 'pl.venues':'مکان‌های مناسب این نوع و این تعداد مهمان','pl.cap':'تا {n} مهمان نشسته','pl.vnone':'هیچ‌یک از مکان‌های فهرست ما در این نوع، این تعداد مهمان را به‌صورت نشسته جا نمی‌دهد. برنامه‌تان را با ما در میان بگذارید تا مکان مناسب را پیشنهاد کنیم.','pl.send':'این برنامه را همراه درخواستم بفرستید','pl.fine':'تاریخ‌ها راهنما هستند. برنامه دقیق را پس از نخستین گفتگو با شما نهایی می‌کنیم.',
 'pl.past':'لطفاً تاریخی در آینده انتخاب کنید.','pl.short':'تاریخ شما نزدیک است. گام‌های نخست را کنار هم گذاشتیم تا از امروز شروع کنیم. هر چه زودتر با ما تماس بگیرید.','pl.now':'همین حالا شروع کنید',
 'pl.legal1':'در ترکیه فقط عقد رسمی از نظر قانونی معتبر است و مراسم نمادین یا مذهبی پس از آن برگزار می‌شود.','pl.legal2':'چون یکی از شما شهروند بریتانیاست، به سند Affidavit for Marriage با تأیید آپوستیل نیاز دارید. مراحل اداری را همراه شما پیش می‌بریم.',
 'm.first':'نخستین گفتگو','m.first.d':'تاریخ، شهر، تعداد مهمانان و حسی که از آن روز می‌خواهید.',
 'm.venue':'قطعی شدن مکان','m.venue.d':'پیشنهاد دقیق و شفاف شما با یک مبلغ کل تأیید می‌شود.',
 'm.concept':'ایده طراحی','m.concept.d':'رنگ، گل، نور و حال و هوای کلی شب.',
 'm.std':'اطلاع‌رسانی تاریخ به مهمانان خارج','m.std.d':'مهمانانی که سفر می‌کنند برای پرواز و هتل به زمان نیاز دارند.',
 'm.prod':'برنامه اجرا','m.prod.d':'صحنه، صدا، نور و نقشه چیدمان.',
 'm.uk':'مدارک بریتانیا','m.uk.d':'درخواست سند Affidavit for Marriage با تأیید آپوستیل.',
 'm.civil':'مدارک عقد رسمی','m.civil.d':'مدارکی را که دفتر ازدواج می‌خواهد با هم آماده می‌کنیم.',
 'm.sym':'برنامه مراسم نمادین','m.sym.d':'ترتیب، موسیقی و متن‌ها برای مراسمی که پس از عقد رسمی برگزار می‌شود.',
 'm.inv':'کارت دعوت و پاسخ‌ها','m.inv.d':'کارت‌ها ارسال می‌شوند و ما همه پاسخ‌ها را پیگیری می‌کنیم.',
 'm.seat':'چیدمان نشستن و برنامه روز','m.seat.d':'نقشه نهایی نشستن و برنامه دقیقه به دقیقه.',
 'm.walk':'بازدید نهایی','m.walk.d':'همراه همه تأمین‌کنندگان از مکان بازدید می‌کنیم.',
 'm.day':'روز عروسی شما','m.day.d':'همه چیز طبق برنامه است. اجرای روز با ماست.',
 'day.eyebrow':'روز عروسی','day.title':'ساعت به ساعت، <em>کنار بسفر</em>','day.lede':'یک عروسی تابستانی نمونه کنار آب، با عکس‌های واقعی بسفر همراه با تغییر نور. روز را بکشید یا دکمه پخش را بزنید.','day.sample':'روز نمونه',
 'e.ready':'آماده شدن','e.ready.p':'مو، آرایش و یک ناهار آرام. وقتی شما استراحت می‌کنید، ما مکان را بررسی می‌کنیم.',
 'e.port':'عکاسی','e.port.p':'اولین دیدار و عکس‌های دونفره، تا وقتی نور هنوز نرم است.',
 'e.arr':'ورود مهمانان','e.arr.p':'نوشیدنی خوشامد روی تراس، کارت‌های جا آماده و ورودی آرام.',
 'e.cer':'مراسم','e.cer.p':'مراسم کنار آب، هماهنگ با نور عصر.',
 'e.sun':'کوکتل غروب','e.sun.p':'نور اول طلایی و بعد آبی می‌شود و موسیقی به تراس می‌رود.',
 'e.din':'شام','e.din.p':'سرو غذا مرحله به مرحله، با آشپزخانه و صحنه بر اساس یک برنامه.',
 'e.dance':'اولین رقص','e.dance.p':'نورها کم می‌شود، یک آهنگ و همه نگاه‌ها به شما.',
 'e.party':'جشن','e.party.p':'گروه موسیقی صحنه را در دست می‌گیرد. زمان را ما زیر نظر داریم، نه شما.',
 'e.bye':'بدرقه','e.bye.p':'آهنگ آخر، ماشین‌ها دم در و تیمی که تا رفتن آخرین مهمان می‌ماند.',
 'pr.eyebrow':'روش کار ما','pr.title':'روند کار <em>چگونه پیش می‌رود؟</em>',
 's1.h':'جلسه آشنایی','s1.p':'برای شناختن شما و درک رویاها، انتظارات و اولویت‌هایتان وقت می‌گذاریم و چارچوب اصلی مراسم را با هم شکل می‌دهیم.','s2.h':'انتخاب مکان','s2.p':'مکان‌هایی را که با حال و هوای مراسم، تعداد مهمانان و بودجه شما هماهنگ است مشخص می‌کنیم و در انتخاب همراهتان هستیم.','s3.h':'طراحی و کانسپت','s3.p':'از پالت رنگ و گل‌ها تا نورپردازی و طراحی صحنه، همه جزئیات را در کنار هم می‌بینیم و کانسپتی مخصوص شما می‌سازیم.','s4.h':'چیدمان مهمانان','s4.p':'با در نظر گرفتن معماری مکان، تعداد مهمانان و راحتی آنها، بهترین طرح چیدمان را آماده می‌کنیم.','s5.h':'اجرا و سرگرمی','s5.p':'زیرساخت فنی، سیستم‌های صدا و نور، نصب صحنه و زمان‌بندی اجرا را با دقت برنامه‌ریزی می‌کنیم. از انتخاب خواننده، ارکستر، گروه سه‌نفره و گروه‌های رقص محلی تا ترتیب اجراها، کل برنامه سرگرمی را مطابق فضای مراسم و سلیقه موسیقی شما شکل می‌دهیم.','s6.h':'دعوت‌نامه و مدیریت پاسخ مهمانان','s6.p':'از طراحی دعوت‌نامه‌هایی هماهنگ با کانسپت شما تا پیگیری پاسخ مهمانان، کل فرایند را مدیریت می‌کنیم.','s7.h':'جلسه هماهنگی با مکان','s7.p':'با مدیریت مکان و همه تیم‌های خدماتی دیدار می‌کنیم تا روند مراسم، تقسیم وظایف و جزئیات نهایی را قطعی کنیم.',
 'mq.eyebrow':'هر کدام <em>داستان عاشقانه‌ای دیگر</em>',
 'faq.eyebrow':'پرسش‌ها','faq.title':'نخستین <em>پرسش‌های زوج‌ها</em>',
 'q1':'چقدر قبل از تاریخ عروسی باید با شما تماس بگیریم؟','a1':'توصیه می‌کنیم دست کم سه ماه پیش از تاریخ عروسی با ما تماس بگیرید. به‌ویژه برای تاریخ‌های تابستان و مکان‌های برجسته کنار بسفر، شروع هر چه زودتر برنامه‌ریزی در انتخاب مکان و در دسترس بودن تیم‌های خدماتی دلخواه شما مزیت مهمی است. اگر تاریخ شما نزدیک است، باز هم می‌توانید با ما تماس بگیرید تا گزینه‌های موجود را با هم بررسی کنیم.',
 'q2':'آیا ازدواج در ترکیه از نظر قانونی معتبر است؟','a2':'در ترکیه فقط عقد رسمی از نظر قانونی معتبر است و مراسم نمادین یا مذهبی پس از آن برگزار می‌شود. شهروندان بریتانیا به سند Affidavit for Marriage با تأیید آپوستیل نیاز دارند. مراحل اداری را همراه شما پیش می‌بریم.',
 'q3':'برای چند مهمان مراسم برگزار می‌کنید؟','a3':'برای ما محدودیتی وجود ندارد! تا امروز مراسمی با بیش از 1,000 مهمان برگزار کرده‌ایم. شما دوست دارید میزبان چند مهمان باشید؟',
 'q4':'پیشنهاد قیمت شما چگونه است؟','a4':'ابتدا انتظارات، ترجیحات و همه جزئیات مراسم شما را با هم مرور می‌کنیم. سپس پیشنهادی دقیق و مخصوص شما آماده می‌کنیم که محتوا، دامنه و مقدار هر خدمتی را که ارائه می‌دهیم به روشنی مشخص می‌کند. فرایندی شفاف که در آن بودجه کل خود را از همان ابتدا به روشنی می‌بینید.',
 'q5':'چه زمانی می‌توانیم با شما تماس بگیریم؟','a5':'هر زمان که بخواهید! :) برای ما روند برگزاری مراسم به ساعت اداری محدود نیست. وقتی سؤالی به ذهنتان می‌رسد، ایده‌ای برای گفتن دارید یا تغییری در لحظه آخر پیش می‌آید، همیشه کنار شما هستیم.',
 'q6':'آیا فقط در استانبول کار می‌کنید؟','a6':'البته که نه! :) سفری که از استانبول آغاز کردیم امروز به گستره‌ای بسیار وسیع‌تر رسیده است. در مقصدهای محبوب ترکیه مانند بُدروم، کاپادوکیا، آنتالیا و ازمیر مراسم عروسی برگزار می‌کنیم. برای زوج‌های ما در لندن نیز، در استانبول و مکان‌های برجسته اروپا تجربه‌های عروسی کاملاً شخصی طراحی می‌کنیم.','q7':'در لندن زندگی می‌کنیم؛ چطور می‌توانیم عروسی‌مان در ترکیه را برنامه‌ریزی کنیم؟ آیا برای برنامه‌ریزی باید به ترکیه بیاییم؟','a7':'البته که نه، اول ما نزد شما می‌آییم! :) نخستین جلسه آشنایی را در دفترمان در مِیفر لندن برگزار می‌کنیم و رویاها و انتظارات شما را با هم بررسی می‌کنیم. در صورت تمایل، در مراحل بعدی می‌توانیم جلسه‌ای هم در استانبول داشته باشیم. کل روند برگزاری را طوری مدیریت می‌کنیم که بدون نیاز به سفر به ترکیه، به راحتی از شهر خودتان آن را دنبال کنید.','q8':'آیا اقامت و ترانسفر مهمانانی را که از خارج می‌آیند هماهنگ می‌کنید؟','a8':'البته؛ هماهنگی اقامت و ترانسفر مهمانان شما نیز جزو بسته‌های خدمات ماست. از انتخاب هتل تا ترانسفر فرودگاه، همه جزئیات را برنامه‌ریزی می‌کنیم و به آسایش مهمانان و آرامش خاطر شما اهمیت می‌دهیم.','q9':'آیا برای زوج‌هایی با فرهنگ‌ها و سنت‌های مختلف عروسی طراحی می‌کنید؟','a9':'بله. در زمینه سنت‌های عروسی فرهنگ‌های گوناگون، به‌ویژه هند، پاکستان، ایران، لبنان، آذربایجان و کشورهای حاشیه خلیج فارس، تجربه داریم. ارزش‌های فرهنگی، سنت‌های خانوادگی و ترجیحات شخصی هر زوج را در مرکز فرایند طراحی قرار می‌دهیم و آیین‌های سنتی را با نگاهی زیبایی‌شناسانه و ظریف همراه می‌کنیم تا عروسی‌هایی مخصوص شما طراحی کنیم.',
 'eq.eyebrow':'تماس','eq.title':'هر داستان زیبا <em>با یک سلام آغاز می‌شود.</em>','eq.lede':'برای شنیدن عروسی رویایی شما و تبدیل آن به واقعیت لحظه‌شماری می‌کنیم.',
 'eq.s1':'شما','eq.s2':'روز شما','eq.s3':'جزئیات','eq.s4':'ارسال',
 'eq.s1h':'درباره شما','eq.name':'نام شما','eq.partner':'نام همسرتان','eq.email':'ایمیل','eq.phone':'تلفن یا واتساپ','eq.optional':'(اختیاری)','eq.country':'محل زندگی',
 'eq.s2h':'روز شما','eq.date':'تاریخ عروسی','eq.guests':'تعداد مهمانان','eq.undecided':'هنوز تاریخی انتخاب نکرده‌ایم','eq.setting':'نوع مکان','eq.venue':'مکان مورد نظر',
 'eq.s3h':'نکته‌ای دیگر','eq.msg':'روزتان را چگونه تصور می‌کنید؟','eq.heard':'از کجا با ما آشنا شدید؟','eq.consent':'می‌توانید درباره این درخواست با من تماس بگیرید.',
 'eq.s4h':'بررسی و ارسال','eq.back':'بازگشت','eq.next':'ادامه','eq.send':'ارسال درخواست',
 'eq.attached':'پیوست از ذخیره‌ها','eq.attachedNone':'هنوز چیزی ذخیره نکرده‌اید. روی قلب هر عروسی، مکان یا عکس بزنید تا اینجا پیوست شود.','eq.plan':'برنامه پیوست‌شده','eq.services':'خدمات مورد علاقه شما','r.services':'خدمات','sv.tap':'روی مواردی بزنید که می‌خواهید به درخواستتان اضافه شود.','sv.addShort':'افزودن','sv.added':'افزوده شد','t.svAdded':'به درخواست شما اضافه شد','t.svRemoved':'از درخواست شما حذف شد',
 'eq.doneH':'سپاسگزاریم، {name}.','eq.doneP':'اطلاعات شما به دست ما رسید. تیم ما برای تعیین زمان گفتگو با شما تماس می‌گیرد.','eq.preview':'نسخه پیش‌نمایش: این فرم هنوز متصل نیست. در سایت اصلی مستقیم به تیم Royal Event می‌رسد.','eq.again':'شروع درخواست جدید',
 'eq.draft':'پیش‌نویس روی این دستگاه ذخیره شد',
 'err.name':'لطفاً نام خود را بنویسید.','err.email':'لطفاً ایمیلی وارد کنید که بتوانیم به آن پاسخ دهیم.','err.date':'یک تاریخ انتخاب کنید یا مشخص کنید که هنوز انتخاب نکرده‌اید.','err.guests':'تعداد مهمانان را انتخاب کنید.','err.consent':'لطفاً تأیید کنید که می‌توانیم با شما تماس بگیریم.',
 'g.0':'انتخاب کنید','g.1':'کمتر از 100','g.2':'100 تا 250','g.3':'250 تا 500','g.4':'500 تا 1,000','g.5':'بیش از 1,000',
 'h.0':'انتخاب کنید','h.1':'اینستاگرام','h.2':'دوست یا خانواده','h.3':'یکی از مکان‌ها','h.4':'گوگل','h.5':'جای دیگر',
 'r.name':'نام‌ها','r.email':'ایمیل','r.phone':'تلفن','r.country':'محل زندگی','r.date':'تاریخ','r.guests':'مهمانان','r.setting':'نوع مکان','r.venue':'مکان','r.msg':'پیام','r.heard':'آشنایی از طریق','r.saved':'ذخیره‌ها','r.plan':'برنامه','r.none':'ذکر نشده','r.undecided':'هنوز انتخاب نشده',
 'saved.title':'فهرست ذخیره‌شده شما','saved.note':'عروسی‌ها، مکان‌ها و عکس‌های ذخیره‌شده به درخواست شما پیوست می‌شوند.','saved.go':'افزودن به درخواستم','saved.empty':'هنوز چیزی اینجا نیست. برای نگه داشتن هر عروسی، مکان یا عکس روی قلب آن بزنید.','saved.remove':'حذف',
 't.saved':'به فهرست شما اضافه شد','t.removed':'از فهرست شما حذف شد','t.plan':'برنامه به درخواست شما پیوست شد',
 'k.wedding':'عروسی','k.venue':'مکان','k.photo':'عکس',
 'f.explore':'گشت و گذار','f.plan':'برنامه‌ریزی','f.lang':'زبان','f.family':'Family around business',
 'c.email':'ایمیل','c.phone':'تلفن','c.whatsapp':'واتساپ','c.instagram':'اینستاگرام','c.based':'شهرها','c.based.v':'استانبول و لندن','c.hours':'ساعات','c.hours.v':'همیشه در دسترس',
 'credits':'منبع عکس‌ها','credits.own':'عکس‌های عروسی از مراسم‌های برگزارشده توسط Royal Event Istanbul.','credits.wm':'عکس‌های بسفر و برخی مکان‌ها از Wikimedia Commons، تحت مجوزهای Creative Commons آن‌ها.',
 'cursor':'دیدن','photoOf':'عکسی از {v}'
}
};
var LANGS = [['en','English','EN'],['tr','Türkçe','TR'],['ar','العربية','AR'],['fa','فارسی','FA']];
var lang = store.get('lang', null);
if (!T[lang]) { var nl = (navigator.language || 'en').toLowerCase().slice(0, 2); lang = T[nl] ? nl : 'en'; }
function isRTL(){ return lang === 'ar' || lang === 'fa'; }
if (window.RE_T) Object.keys(RE_T).forEach(function(l){ if (T[l]) Object.assign(T[l], RE_T[l]); });
function t(k, vars){ var s = (T[lang] && T[lang][k] != null) ? T[lang][k] : (T.en[k] != null ? T.en[k] : k); if (vars && typeof s === 'string') for (var v in vars) s = s.replace('{' + v + '}', vars[v]); return s; }
var LOCALE = function(){ return {en:'en-GB', tr:'tr-TR', ar:'ar-u-nu-latn-ca-gregory', fa:'fa-u-nu-latn-ca-gregory'}[lang]; };

/* ---------- Data: real Royal Event weddings ---------- */
var VENUES = window.RE_VENUES || {
  sh:{ lng:'tr', name:'Sait Halim Paşa Yalısı', area:'Yeniköy', sets:['waterside','palace'], imgs:['8_21','5_15','8_28','5_12','8_29'] },
  as:{ lng:'tr', name:'Adile Sultan Sarayı', area:'Kandilli', sets:['palace','waterside'], imgs:['1_10','1_22','1_27','1_9','1_17'] },
  fs:{ name:'Four Seasons Bosphorus', area:'Beşiktaş', sets:['waterside'], imgs:['0_25','0_28','0_26','0_7'] },
  cs:{ lng:'en', name:'Çırağan Palace', area:'Beşiktaş', sets:['palace','waterside'], imgs:['v_cs1','v_cs2'] },
  sw:{ name:'Swissôtel The Bosphorus', area:'Maçka', sets:['ballroom'], imgs:['3_29','3_12','3_16','3_13'] },
  lm:{ name:'Le Méridien Istanbul', area:'Etiler', sets:['ballroom'], imgs:['10_26','10_9','10_13','10_17'] },
  pp:{ name:'Pera Palace', area:'Tepebaşı', sets:['ballroom'], imgs:['v_pp1','v_pp2'] },
  fq:{ name:'Fairmont Quasar', area:'Mecidiyeköy', sets:['ballroom'], imgs:['v_fq1'] }
};
var VENUE_ORDER = window.RE_VENUE_ORDER || ['sh','as','fs','cs','sw','lm','pp','fq'];
VENUE_ORDER.forEach(function(id){ VENUES[id].img = VENUES[id].imgs[0]; });
var CREDITS = {"v_cs1": {"t": "Çırağan Palace 2014", "a": "Wolfgang Moroder", "l": "Creative Commons Attribution ShareAlike 3.0", "u": "https://commons.wikimedia.org/wiki/File:Ciragan_Palace_2014.JPG"}, "v_cs2": {"t": "Çırağan Palace", "a": "A. Savin", "l": "Free Art License", "u": "https://commons.wikimedia.org/wiki/File:Istanbul_asv2020-02_img66_%C3%87%C4%B1ra%C4%9Fan_Palace.jpg"}, "v_pp1": {"t": "Pera Palace Hotel", "a": "A. Savin", "l": "Free Art License", "u": "https://commons.wikimedia.org/wiki/File:Istanbul_asv2020-02_img41_Pera_Palace_Hotel.jpg"}, "v_pp2": {"t": "Pera Palace Hotel", "a": "A. Savin", "l": "Free Art License", "u": "https://commons.wikimedia.org/wiki/File:Istanbul_asv2020-02_img39_Pera_Palace_Hotel.jpg"}, "v_fq1": {"t": "Fairmont Quasar Istanbul", "a": "Maurice Flesier", "l": "Creative Commons Attribution ShareAlike 4.0", "u": "https://commons.wikimedia.org/wiki/File:Fairmont_Quasar_Istanbul.jpg"}};
(window.RE_CREDITS_DROP || []).forEach(function(k){ delete CREDITS[k]; });
var VENUE_PHOTO = {}; VENUE_ORDER.forEach(function(id){ VENUES[id].imgs.forEach(function(i){ VENUE_PHOTO[i] = id; }); });
function creditHTML(id){ var c = CREDITS[id]; if (!c) return ''; return '<a href="' + c.u + '" target="_blank" rel="noopener" lang="en">' + c.t + '</a>, ' + c.a + ', ' + c.l; }
function vname(id){ var n = VENUES[id].name; return typeof n === 'string' ? n : n[lang]; }
function vnameH(id){ var l = VENUES[id].lng; l = l === '*' ? (lang === 'tr' ? 'tr' : 'en') : (l || 'en'); return '<span lang="' + l + '">' + vname(id) + '</span>'; }

var WEDDINGS = window.RE_WEDDINGS || [
 { id:'yalı-2026', slug:'yali-2026', venue:'sh', ym:'2026-07', couple:'E & A', sets:['waterside','palace'], cover:'8_26', size:'s7',
   text:{ en:'A ceremony at the water’s edge with the bridge behind the couple, then dinner on the terrace under crystal globes.', tr:'Su kenarında, arkada köprüyle yapılan bir tören; ardından terasta kristal kürelerin altında akşam yemeği.', ar:'مراسم على حافة الماء والجسر خلف العروسين، ثم عشاء على التراس تحت كرات الكريستال.', fa:'مراسمی لب آب با پل در پشت سر زوج، و سپس شام روی تراس زیر گوی\u200cهای کریستالی.' },
   imgs:['8_26','8_28','8_11','8_21','8_22','8_25','8_12','8_13','8_14','8_29'] },
 { id:'adile-2025', slug:'adile-2025', venue:'as', ym:'2025-08', couple:'S & M', sets:['palace','waterside'], cover:'1_10', size:'s5',
   text:{ en:'A garden ceremony above the Bosphorus. A white aisle on the lawn, rattan chairs and soft linen for dinner under the trees.', tr:'Boğaz’a bakan bahçede bir tören. Çimenin üzerinde beyaz bir yürüyüş yolu, ağaçların altında hasır sandalyeler ve yumuşak keten örtüler.', ar:'مراسم في حديقة تطل على البوسفور. ممر أبيض على العشب، وكراسٍ من الخيزران وأقمشة ناعمة للعشاء تحت الأشجار.', fa:'مراسمی در باغی رو به بسفر. مسیری سفید روی چمن، صندلی\u200cهای حصیری و پارچه\u200cهای لطیف برای شام زیر درختان.' },
   imgs:['1_10','1_2','1_22','1_4','1_9','1_8','1_24','1_23','1_25','1_14','1_15','1_27','1_28','1_17'] },
 { id:'fourseasons-2025', slug:'fourseasons-2025', venue:'fs', ym:'2025-09', couple:'İ & Y', sets:['waterside'], cover:'0_25', size:'s5',
   text:{ en:'A marble terrace on the water, roses along the aisle and a tented dinner dressed in soft florals and crystal.', tr:'Su kenarında mermer bir teras, yürüyüş yolu boyunca güller ve çiçekler ile kristallerle giydirilmiş bir çadırda akşam yemeği.', ar:'تراس رخامي على الماء، وورود على امتداد الممر، وعشاء تحت خيمة مزيّنة بالزهور الناعمة والكريستال.', fa:'تراسی مرمرین کنار آب، گل\u200cهای رز در طول مسیر و شامی زیر چادری آراسته با گل و کریستال.' },
   imgs:['0_25','0_26','0_2','0_28','0_7','0_3','0_4','0_14','0_21'] },
 { id:'swissotel-2025', slug:'swissotel-2025', venue:'sw', ym:'2025-07', couple:'A & A', sets:['ballroom'], cover:'3_29', size:'s7',
   text:{ en:'Ivory paper flowers, crystal chandeliers and low velvet lounges spread across the ballroom.', tr:'Fildişi kağıt çiçekler, kristal avizeler ve salona yayılan alçak kadife lounge alanları.', ar:'زهور ورقية عاجية، وثريات كريستالية، ومجالس مخملية منخفضة على امتداد القاعة.', fa:'گل\u200cهای کاغذی عاجی\u200cرنگ، لوسترهای کریستال و نشیمن\u200cهای مخملی کوتاه در سراسر سالن.' },
   imgs:['3_29','3_12','3_13','3_16','3_15','3_3','3_4','3_28'] },
 { id:'yali-2023', slug:'yali-2023', venue:'sh', ym:'2023-10', couple:'M & E', sets:['palace','waterside'], cover:'5_13', size:'s6',
   text:{ en:'Portraits on the gilded staircase and the waterfront terrace, with a white floral arch at the foot of the stairs.', tr:'Yaldızlı merdivende ve sahil terasında portreler; merdivenin dibinde beyaz çiçeklerden bir kemer.', ar:'صور على الدرج المذهّب وعلى تراس الواجهة المائية، مع قوس من الزهور البيضاء عند أسفل الدرج.', fa:'عکس\u200cهایی روی پلکان طلاکاری\u200cشده و تراس ساحلی، با طاقی از گل\u200cهای سفید پایین پله\u200cها.' },
   imgs:['5_13','5_15','5_14','5_3','5_4','5_8','5_9','5_10','5_11','5_12'] },
 { id:'meridien-2025', slug:'meridien-2025', venue:'lm', ym:'2025-08', couple:'R & O', sets:['ballroom'], cover:'10_9', size:'s6',
   text:{ en:'Long tables, tall candelabra, garden roses and butterfly place cards in a candlelit ballroom.', tr:'Mum ışığında bir balo salonunda uzun masalar, yüksek şamdanlar, bahçe gülleri ve kelebek isimlikler.', ar:'طاولات طويلة، وشمعدانات عالية، وورود الحدائق، وبطاقات أسماء على شكل فراشات في قاعة على ضوء الشموع.', fa:'میزهای بلند، شمعدان\u200cهای بلند، رزهای باغی و کارت\u200cهای نام پروانه\u200cای در سالنی با نور شمع.' },
   imgs:['10_9','10_26','10_13','10_17','10_15','10_1','10_4','10_16','10_18','10_29'] }
];
WEDDINGS.forEach(function(w){ w.id = w.slug; });
function wDate(w){ var p = w.ym.split('-'); return new Intl.DateTimeFormat(LOCALE(), {month:'long', year:'numeric'}).format(new Date(+p[0], +p[1]-1, 15)); }
function setName(s){ return t('set.' + s); }
var PHOTO_VENUE = {}; WEDDINGS.forEach(function(w){ w.imgs.forEach(function(i){ PHOTO_VENUE[i] = w; }); });

/* ---------- Wishlist ---------- */
var saved = store.get('saved', []);
if (!Array.isArray(saved)) saved = [];
function isSaved(id){ return saved.indexOf(id) > -1; }
function toggleSave(id, btn){
  if (isSaved(id)) { saved.splice(saved.indexOf(id), 1); toast(t('t.removed')); }
  else { saved.push(id); toast(t('t.saved')); }
  store.set('saved', saved);
  syncHearts(); renderDrawer(); renderAttached();
  if (btn){ btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop'); }
}
function syncHearts(){
  $$('[data-save]').forEach(function(b){ b.setAttribute('aria-pressed', isSaved(b.getAttribute('data-save')) ? 'true' : 'false'); });
  $('#savedCount').textContent = saved.length;
}
function savedInfo(id){
  var kind = id.charAt(0), key = id.slice(2);
  if (kind === 'w'){ var w = WEDDINGS.filter(function(x){ return x.id === key; })[0]; if (!w) return null; return { kind:t('k.wedding'), title:vname(w.venue) + ', ' + wDate(w), img:T_IMG(w.cover) }; }
  if (kind === 'v'){ var v = VENUES[key]; if (!v) return null; return { kind:t('k.venue'), title:vname(key), img:v.img ? T_IMG(v.img) : null }; }
  if (kind === 'p'){ var pw = PHOTO_VENUE[key]; var pv = VENUE_PHOTO[key]; return { kind:t('k.photo'), title:pw ? vname(pw.venue) + ', ' + wDate(pw) : (pv ? vname(pv) : key), img:T_IMG(key) }; }
  return null;
}
function heartBtn(id, label){ var b = el('button', {type:'button', 'class':'heart', 'data-save':id, 'aria-pressed':isSaved(id) ? 'true' : 'false', 'aria-label':label}, HEART); return b; }
document.addEventListener('click', function(e){ var b = e.target.closest('[data-save]'); if (b){ e.preventDefault(); e.stopPropagation(); toggleSave(b.getAttribute('data-save'), b); } }, true);

/* ---------- Toast ---------- */
var toastT;
function toast(msg){ var x = $('#toast'); x.textContent = msg; x.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(function(){ x.classList.remove('on'); }, 2200); }

/* ---------- Static i18n ---------- */
function applyStatic(){
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(function(n){ n.textContent = t(n.getAttribute('data-i18n')); });
  $$('[data-i18n-html]').forEach(function(n){ n.innerHTML = t(n.getAttribute('data-i18n-html')); });
  document.documentElement.dir = isRTL() ? 'rtl' : 'ltr';
  buildLangMenu(); buildCredits();
  $('#cursorT').textContent = t('cursor');
  $('#yr').textContent = new Date().getFullYear();
}
function setLang(l){ if (l === lang) return; lang = l; store.set('lang', l); renderAll(); }
function buildLangMenu(){
  var cur = LANGS.filter(function(l){ return l[0] === lang; })[0];
  $('#langCode').textContent = cur[2];
  $('#langMenu').innerHTML = LANGS.map(function(l){ return '<li><button type="button" data-l="' + l[0] + '" lang="' + l[0] + '" dir="ltr" aria-current="' + (l[0] === lang) + '"><span' + (l[0] === 'ar' || l[0] === 'fa' ? ' dir="rtl" class="rtl"' : '') + '>' + l[1] + '</span><small>' + l[2] + '</small></button></li>'; }).join('');
}
function langMenu(open){ var m = $('#langMenu'), b = $('#langBtn'); m.hidden = !open; b.setAttribute('aria-expanded', open ? 'true' : 'false'); if (open){ var c = $('[aria-current="true"]', m); if (c) c.focus(); } }
$('#langBtn').addEventListener('click', function(e){ e.stopPropagation(); langMenu($('#langMenu').hidden); });
$('#langMenu').addEventListener('click', function(e){ var b = e.target.closest('[data-l]'); if (!b) return; langMenu(false); setLang(b.getAttribute('data-l')); $('#langBtn').focus(); });
document.addEventListener('click', function(e){ if (!e.target.closest('.langsel')) langMenu(false); });
function buildCredits(){
  var L = $('#creditList'); if (!L) return;
  L.innerHTML = Object.keys(CREDITS).map(function(k){ return '<li>' + creditHTML(k) + '</li>'; }).join('');
}
$$('[data-lang-link]').forEach(function(a){ a.addEventListener('click', function(e){ e.preventDefault(); setLang(a.getAttribute('data-lang-link')); }); });

/* ---------- Header behaviour ---------- */
var hdr = $('#hdr'), lastY = 0;
function onScroll(){
  var y = window.scrollY, heroH = $('.hero').hidden ? 0 : $('.hero').offsetHeight;
  var hc = heroH ? $('.hero__content h1') : null, solid = y > heroH - 120;
  var clash = !solid && hc && y > 4 && hc.getBoundingClientRect().top < hdr.offsetHeight + 16;
  hdr.classList.toggle('solid', solid);
  if (!document.body.classList.contains('menu-open')) hdr.classList.toggle('hide', clash || (y > lastY && y > 400));
  lastY = y;
  var max = document.documentElement.scrollHeight - innerHeight, p = max > 0 ? y / max : 0;
  $('#totopRing').setAttribute('stroke-dashoffset', (150.8 * (1 - p)).toFixed(1));
  $('#totop').classList.toggle('on', y > innerHeight);
  intro(); parallax();
}
$('#totop').addEventListener('click', function(){ window.scrollTo({top:0, behavior: reduce ? 'auto' : 'smooth'}); });
$('#heroScroll').addEventListener('click', function(){ var h = $('.hero'), nx = h && h.nextElementSibling; if (!nx) return; var hd = document.querySelector('.hdr'), off = hd ? hd.offsetHeight : 0; window.scrollTo({top: Math.max(0, nx.getBoundingClientRect().top + window.scrollY - off), behavior: reduce ? 'auto' : 'smooth'}); });
var menuBtn = $('#menuBtn');
menuBtn.addEventListener('click', function(){ var o = document.body.classList.toggle('menu-open'); menuBtn.setAttribute('aria-expanded', o); hdr.classList.remove('hide'); });
$$('#mnav a').forEach(function(a){ a.addEventListener('click', function(){ document.body.classList.remove('menu-open'); menuBtn.setAttribute('aria-expanded', 'false'); }); });
var navLinks = $$('.nav a');
if ('IntersectionObserver' in window){
  var secObs = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ var id = e.target.id; navLinks.forEach(function(a){ a.classList.toggle('active', a.getAttribute('href') === '#' + id); }); } }); }, {rootMargin:'-45% 0px -50% 0px'});

}

/* ---------- Hero slideshow ---------- */
var HERO = window.RE_HERO || [
  { img:'5_13', v:'sh', ym:'2023-10' },
  { img:'0_25', v:'fs', ym:'2025-09' },
  { img:'3_29', v:'sw', ym:'2025-07' },
  { img:'1_17', v:'as', ym:'2025-08' }
];
var heroI = 0, heroTimer, HERO_MS = 7000;
function buildHero(){
  var wrap = $('#heroSlides'), dots = $('#heroDots');
  HERO.forEach(function(h, i){
    var s = el('div', {'class':'hero__slide' + (i === 0 ? ' on' : '')});
    var im = el('img', {src:F_IMG(h.img), alt:'', 'fetchpriority': i === 0 ? 'high' : 'low'});
    if (i > 0) im.loading = 'lazy';
    im.setAttribute('data-fx', h.fx || 0.5); im.addEventListener('load', heroFit);
    s.appendChild(im); wrap.appendChild(s);
    var d = el('button', {type:'button', 'aria-label':'Slide ' + (i + 1)}, '<i></i>');
    d.style.setProperty('--dur', HERO_MS + 'ms');
    d.addEventListener('click', function(){ heroGo(i); });
    dots.appendChild(d);
  });
  var hx0 = null, hy0 = null, hero = $('.hero');
  hero.addEventListener('touchstart', function(e){ hx0 = e.touches[0].clientX; hy0 = e.touches[0].clientY; }, {passive:true});
  hero.addEventListener('touchend', function(e){ if (hx0 == null) return; var dx = e.changedTouches[0].clientX - hx0, dy = e.changedTouches[0].clientY - hy0; hx0 = null; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) heroGo(heroI + ((dx < 0) !== isRTL() ? 1 : -1)); }, {passive:true});
  heroFit();
  heroGo(0);
}
/* ---------- Focal points: keep couples in frame at every size ---------- */
var FOCAL = window.RE_FOCAL || {};
function focalOf(im){
  var m = /img\/[ft]([^\/?]+)\.jpg/.exec(im.getAttribute('src') || ''), f = (m && FOCAL[m[1]]) || null, fx = im.getAttribute('data-fx');
  if (fx) return [+fx, f ? f[1] : 0.5];
  return f;
}
function fitImg(im){
  var f = focalOf(im); if (!f || !im.naturalWidth) return;
  var C = im.clientWidth, H = im.clientHeight; if (!C || !H) return;
  if (getComputedStyle(im).objectFit !== 'cover') return;
  var ar = im.naturalWidth / im.naturalHeight, W = Math.max(C, H * ar), HH = Math.max(H, C / ar);
  var cl = function(v){ return Math.max(0, Math.min(100, v)); };
  var px = W - C < 1 ? 50 : cl((f[0] * W - C / 2) / (W - C) * 100), py = HH - H < 1 ? 50 : cl((f[1] * HH - H / 2) / (HH - H) * 100);
  im.style.objectPosition = px.toFixed(1) + '% ' + py.toFixed(1) + '%';
}
function fitAll(){ $$('img').forEach(fitImg); }
function heroFit(){ $$('.hero__slide img').forEach(fitImg); }
document.addEventListener('load', function(e){ if (e.target && e.target.tagName === 'IMG') fitImg(e.target); }, true);
var fitT; window.addEventListener('resize', function(){ clearTimeout(fitT); fitT = setTimeout(fitAll, 120); }, {passive:true});
function heroCap(){ var h = HERO[heroI]; $('#heroCap').innerHTML = vnameH(h.v) + '  ·  ' + new Intl.DateTimeFormat(LOCALE(), {month:'long', year:'numeric'}).format(new Date(+h.ym.slice(0,4), +h.ym.slice(5)-1, 15)); }
function heroGo(i){
  heroI = (i + HERO.length) % HERO.length;
  $$('.hero__slide').forEach(function(s, k){ s.classList.toggle('on', k === heroI); });
  $$('#heroDots button').forEach(function(d, k){ d.classList.remove('on'); if (k === heroI){ void d.offsetWidth; d.classList.add('on'); } });
  heroCap();
  clearTimeout(heroTimer);
  if (!reduce) heroTimer = setTimeout(function(){ heroGo(heroI + 1); }, HERO_MS);
}

/* ---------- Intro word reveal ---------- */
var introWords = [];
function buildIntro(){
  var p = $('#introText'); p.innerHTML = t('about.text');
  (function split(node){
    Array.prototype.slice.call(node.childNodes).forEach(function(c){
      if (c.nodeType === 3){
        var frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(function(part){ if (!part) return; if (/^\s+$/.test(part)) frag.appendChild(document.createTextNode(part)); else frag.appendChild(el('span', {'class':'w', text:part})); });
        node.replaceChild(frag, c);
      } else if (c.nodeType === 1) split(c);
    });
  })(p);
  introWords = $$('.w', p); intro();
}
function intro(){
  if (!introWords.length || reduce) return;
  var r = $('#introText').getBoundingClientRect();
  var start = innerHeight * 0.9, end = innerHeight * 0.35;
  var prog = Math.min(1, Math.max(0, (start - r.top) / (start - end + r.height * 0.6)));
  var n = introWords.length;
  introWords.forEach(function(w, i){ var local = prog * n * 1.15 - i; w.style.opacity = Math.max(0.28, Math.min(1, local)); });
}

/* ---------- Services ---------- */
var interests = []; store.set('interests', []);
function interestLabel(id){ var p = id.split('.'), l = t('sv.' + p[0] + '.l'); return (Array.isArray(l) && l[+p[1]]) ? l[+p[1]] : id; }
document.addEventListener('click', function(e){
  var b = e.target.closest('[data-int]'); if (!b) return;
  var id = b.getAttribute('data-int'), i = interests.indexOf(id);
  if (i > -1){ interests.splice(i, 1); toast(t('t.svRemoved')); } else { interests.push(id); toast(t('t.svAdded')); }
  store.set('interests', interests);
  $$('[data-int="' + id + '"]').forEach(function(x){ var on = interests.indexOf(id) > -1; x.setAttribute('aria-pressed', on); $('.lbl', x).textContent = on ? t('sv.added') : t('sv.addShort'); });
  renderAttached();
});
var SV = [ {k:'design', img:'n_i8374', ic:'i-doc', pics:['3_15','0_2','1_25','1_10']}, {k:'decor', img:'3_13', ic:'i-pen', pics:['8_26','10_17','3_12','3_16']}, {k:'prod', img:'8_29', ic:'i-light', pics:['8_29','0_28','8_28','8_14']} ];
document.addEventListener('click', function(e){ var c = e.target.closest('.sv__card'); if (!c) return; var s = SV[+c.getAttribute('data-svc')]; openLB(s.pics, +c.getAttribute('data-j'), '', t('sv.' + s.k + '.l')); });
var svOpen = 0;
function buildServices(){
  var list = $('#svList'), vis = $('#svVisual'); list.innerHTML = '';
  $$('img', vis).forEach(function(i){ i.remove(); });
  SV.forEach(function(s, i){
    var item = el('div', {'class':'sv__item' + (i === svOpen ? ' open' : '')});
    var btn = el('button', {type:'button', 'class':'sv__btn', 'aria-expanded': i === svOpen ? 'true' : 'false', id:'svb' + i, 'aria-controls':'svp' + i}, '<span class="n" aria-hidden="true"><svg class="ico"><use href="#' + s.ic + '"/></svg></span><span class="t">' + t('sv.' + s.k) + '</span><span class="pm" aria-hidden="true"></span>');
    var body = el('div', {'class':'sv__body', id:'svp' + i, role:'region', 'aria-labelledby':'svb' + i});
    var labels = t('sv.' + s.k + '.l');
    var descs = t('sv.' + s.k + '.d'); if (!Array.isArray(descs)) descs = [];
    var lis = labels.map(function(x, j){ return '<li><button type="button" class="sv__card" data-svc="' + i + '" data-j="' + j + '" data-cursor="view"><img src="' + T_IMG(s.pics[j]) + '" alt="' + x + '"><span class="cap">' + x + '</span>' + (descs[j] ? '<span class="desc">' + descs[j] + '</span>' : '') + '</button></li>'; }).join('');
    body.innerHTML = '<div><div class="sv__inner"><ul class="sv__cards">' + lis + '</ul></div></div>';
    btn.addEventListener('click', function(){ svSet(i); });
    btn.addEventListener('mouseenter', function(){ svPic(i); });
    item.appendChild(btn); item.appendChild(body); list.appendChild(item);
    var im = el('img', {src:F_IMG(s.img), alt:'', loading:'lazy', 'class': i === svOpen ? 'on' : ''});
    vis.insertBefore(im, $('#svCap'));
  });
  svPic(svOpen);
}
function svSet(i){ svOpen = i; $$('.sv__item').forEach(function(it, k){ it.classList.toggle('open', k === i); $('button', it).setAttribute('aria-expanded', k === i); }); svPic(i); }
function svPic(i){ $$('#svVisual img').forEach(function(im, k){ im.classList.toggle('on', k === i); }); $('#svCap').textContent = t('sv.cap.' + SV[i].k); }

/* ---------- Weddings grid ---------- */
var wdFilter = 'all';
function buildWeddings(){
  var f = $('#wdFilters'); f.innerHTML = '';
  ['all','waterside','palace','ballroom'].forEach(function(k){
    var n = k === 'all' ? WEDDINGS.length : WEDDINGS.filter(function(w){ return w.sets.indexOf(k) > -1; }).length;
    var b = el('button', {type:'button', 'class':'chip', 'aria-pressed': k === wdFilter ? 'true' : 'false'}, '<span>' + (k === 'all' ? t('f.all') : setName(k)) + '</span><span class="chip__n">' + n + '</span>');
    b.addEventListener('click', function(){ if (wdFilter === k) return; wdFilter = k; buildWeddingsFilter(true); b.scrollIntoView({block:'nearest', inline:'center', behavior: reduce ? 'auto' : 'smooth'}); });
    f.appendChild(b);
  });
  var g = $('#wdGrid'); g.innerHTML = '';
  WEDDINGS.forEach(function(w){
    var c = el('article', {'class':'card rv' + (w.size ? ' ' + w.size : ''), 'data-sets':w.sets.join(' ')});
    var link = el('a', {'class':'card__img', href:'#' + w.slug, 'data-cursor':'view', 'aria-label':t('wd.view') + ': ' + vname(w.venue)});
    link.appendChild(el('img', {src:T_IMG(w.cover), alt:vname(w.venue) + ', ' + wDate(w), loading:'lazy'}));
    var meta = el('div', {'class':'card__meta'});
    meta.innerHTML = '<h3 class="card__venue"><a href="#' + w.slug + '" style="text-decoration:none">' + vname(w.venue) + '</a></h3><div class="card__sub">' + wDate(w) + '  ·  ' + w.sets.map(setName).join(', ') + '</div>';
    meta.appendChild(heartBtn('w:' + w.id, t('saved') + ': ' + vname(w.venue)));
    c.appendChild(link); c.appendChild(meta); g.appendChild(c);
  });
  buildWeddingsFilter(); observeReveals();
}
function buildWeddingsFilter(user){
  $$('#wdFilters .chip').forEach(function(b, i){ b.setAttribute('aria-pressed', ['all','waterside','palace','ballroom'][i] === wdFilter ? 'true' : 'false'); });
  var shown = 0, g = $('#wdGrid');
  g.classList.toggle('filtered', wdFilter !== 'all');
  $$('#wdGrid .card').forEach(function(c){ var ok = wdFilter === 'all' || c.getAttribute('data-sets').split(' ').indexOf(wdFilter) > -1; c.classList.toggle('out', !ok); c.classList.remove('show'); if (ok){ shown++; if (user && !reduce){ void c.offsetWidth; c.classList.add('show'); } } });
  var vis = $$('#wdGrid .card:not(.out)'); $$('#wdGrid .card').forEach(function(c){ c.classList.remove('solo'); }); if (vis.length % 2) vis[vis.length - 1].classList.add('solo');
  $('#wdCount').textContent = t('wd.showing', {n:shown, t:WEDDINGS.length});
  if (user){ var top = g.getBoundingClientRect().top; if (top < 0 || top > innerHeight * 0.55){ var y = window.scrollY + top - (innerWidth <= 700 ? 110 : 140); window.scrollTo({top:y, behavior: reduce ? 'auto' : 'smooth'}); } }
}

/* home weddings row: arrows */
(function(){ var row = $('#hmWd'), pv = $('#hmWdPrev'), nx = $('#hmWdNext'); if (!row || !pv) return;
  var step = function(d){ var c = row.querySelector('.hm__card'); var w = c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap || 0) : row.clientWidth; var rtl = document.documentElement.dir === 'rtl'; row.scrollBy({left:(rtl ? -d : d) * w, behavior: reduce ? 'auto' : 'smooth'}); };
  var upd = function(){ var m = row.scrollWidth - row.clientWidth, x = Math.abs(row.scrollLeft); pv.disabled = x < 4; nx.disabled = x > m - 4; };
  pv.addEventListener('click', function(){ step(-1); }); nx.addEventListener('click', function(){ step(1); });
  row.addEventListener('scroll', upd, {passive:true}); window.addEventListener('resize', upd, {passive:true}); setTimeout(upd, 400);
})();
/* ---------- Story overlay ---------- */
var storyW = null, lastFocus = null;
/* gallery: photos placed row by row into columns, so the planned mix holds */
var storyFigs = [], galCols = 0;
function layGallery(force){
  var g = $('#storyGallery'); if (!g || !storyFigs.length) return;
  var n = innerWidth >= 900 ? 3 : innerWidth >= 560 ? 2 : 1;
  if (!force && n === galCols) return; galCols = n;
  g.innerHTML = ''; var cols = [];
  for (var c = 0; c < n; c++){ var d = el('div', {'class':'gallery__col'}); cols.push(d); g.appendChild(d); }
  storyFigs.forEach(function(f, i){ cols[i % n].appendChild(f); });
}
window.addEventListener('resize', function(){ layGallery(false); }, {passive:true});
function openStory(slug){
  var w = WEDDINGS.filter(function(x){ return x.slug === slug; })[0]; if (!w) return;
  storyW = w; var s = $('#story');
  $('#storyBarT').innerHTML = vnameH(w.venue);
  $('#storyHero').src = F_IMG(w.hero || w.cover); $('#storyHero').alt = vname(w.venue) + ', ' + wDate(w);
  $('#storyEyebrow').textContent = wDate(w) + '  ·  ' + w.sets.map(setName).join(', ');
  $('#storyTitle').textContent = vname(w.venue);
  $('#storyText').textContent = w.text[lang];
  var v = VENUES[w.venue];
  $('#storyFacts').innerHTML = '<div><dt>' + t('wd.couple') + '</dt><dd>' + w.couple + '</dd></div><div><dt>' + t('wd.venue') + '</dt><dd>' + vname(w.venue) + ', ' + v.area + '</dd></div><div><dt>' + t('wd.date') + '</dt><dd>' + wDate(w) + '</dd></div><div><dt>' + t('wd.setting') + '</dt><dd>' + w.sets.map(setName).join(', ') + '</dd></div><div><dt>' + t('k.photo') + '</dt><dd>' + w.imgs.length + ' ' + t('wd.photos') + '</dd></div>';
  var g = $('#storyGallery'); g.innerHTML = ''; var figs = [];
  w.imgs.forEach(function(id, i){
    var fig = el('figure', {'data-cursor':'view'});
    var im = el('img', {src:T_IMG(id), alt:t('photoOf', {v:vname(w.venue)}), loading:'lazy'});
    fig.appendChild(im); fig.appendChild(heartBtn('p:' + id, t('saved')));
    fig.addEventListener('click', function(){ openLB(w.imgs, i, vname(w.venue) + '  ·  ' + wDate(w)); });
    fig.tabIndex = 0; fig.addEventListener('keydown', function(e){ if (e.key === 'Enter') openLB(w.imgs, i, vname(w.venue)); });
    figs.push(fig);
  });
  storyFigs = figs; layGallery(true);
  var nx = WEDDINGS[(WEDDINGS.indexOf(w) + 1) % WEDDINGS.length];
  $('#storyNext').innerHTML = '<img src="' + T_IMG(nx.cover) + '" alt=""><span><span class="eyebrow">' + t('wd.next') + '</span><b>' + vname(nx.venue) + '</b><span class="eyebrow">' + wDate(nx) + '</span></span>';
  $('#storyNext').onclick = function(){ location.hash = nx.slug; };
  if (!s.classList.contains('open')) lastFocus = document.activeElement;
  s.classList.add('open'); s.setAttribute('aria-hidden', 'false'); s.scrollTop = 0; setTimeout(fitAll, 60);
  document.body.style.overflow = 'hidden';
  setTimeout(function(){ $('#storyClose').focus({preventScroll:true}); }, 50);
}
function closeStory(){
  var s = $('#story'); if (!s.classList.contains('open')) return;
  s.classList.remove('open'); s.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; storyW = null;
  if (/^#(yali|adile|fourseasons|swissotel|meridien)/.test(location.hash)) { try { history.replaceState(null, '', '#weddings'); } catch(e){} }
  if (lastFocus && lastFocus.focus) lastFocus.focus({preventScroll:true});
}
$('#storyClose').addEventListener('click', closeStory);
/* ---------- Pages: each menu item is its own page ---------- */
var PAGES = {home:['hero','intro','hmsv','promise','hmwd','vband','process','marquee','hmcta'], about:['intro','process','sus'], services:['services'], weddings:['weddings'], planner:['planner'], faq:['faq'], enquire:['enquire']};
var PAGE_OF = {top:'home', '':'home', vband:'home', sustainability:'about', process:'about', eqForm:'enquire', eq:'enquire'};
var curPage = null;
function goPage(pg, anchor){ var h = anchor && anchor !== pg ? anchor : pg; if (location.hash.slice(1) === h){ showPage(pg, anchor); } else location.hash = h; }
function showPage(pg, anchor){
  var secs = $$('main > section'), keep = PAGES[pg] || PAGES.home, first = null, changed = pg !== curPage;
  if (changed){
    secs.forEach(function(sec){ var k = sec.classList[0], on = keep.indexOf(k) > -1; sec.hidden = !on; sec.classList.remove('pg-first'); if (on){ if (!first) first = sec; sec.classList.remove('pg-in'); void sec.offsetWidth; sec.classList.add('pg-in'); } });
    if (first && pg !== 'home') first.classList.add('pg-first');
    document.body.setAttribute('data-page', pg); curPage = pg;
    $$('.nav a, #mnav a, .ftr a[href^="#"]').forEach(function(a){ var hh = a.getAttribute('href').slice(1), ap = PAGES[hh] ? hh : PAGE_OF[hh]; a.classList.toggle('active', ap === pg && pg !== 'home'); if (ap === pg && pg !== 'home') a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    /* every sliding row starts again from its first item on a new page */
    $$('#steps .jr, #hmWd, .hm__row, #wdFilters').forEach(function(r){ r.scrollLeft = 0; r.dispatchEvent(new Event('scroll')); });
    window.dispatchEvent(new Event('resize'));
  }
  var de = document.documentElement, sb = de.style.scrollBehavior; de.style.scrollBehavior = 'auto';
  var tgt = anchor && document.getElementById(anchor);
  if (tgt && !tgt.classList.contains('pg-first')){ var y = tgt.getBoundingClientRect().top + scrollY - (hdr.offsetHeight + 16); window.scrollTo(0, Math.max(0, y)); }
  else if (changed || !anchor) window.scrollTo(0, 0);
  de.style.scrollBehavior = sb; onScroll();
}
function route(){
  var h = decodeURIComponent(location.hash.slice(1)); var w = WEDDINGS.filter(function(x){ return x.slug === h; })[0];
  if (w){ if (!curPage) showPage('weddings'); openStory(h); return; }
  closeStory();
  var pg = PAGES[h] ? h : PAGE_OF[h];
  if (pg === undefined){ var el2 = document.getElementById(h), sec = el2 && el2.closest('main > section'); if (sec){ for (var k in PAGES) if (PAGES[k].indexOf(sec.classList[0]) > -1 && k !== 'home'){ pg = k; break; } } }
  if (pg === undefined) pg = curPage || 'home';
  showPage(pg, PAGES[h] ? null : h);
}
window.addEventListener('hashchange', route);

/* ---------- Lightbox ---------- */
var lbList = [], lbI = 0, lbCapText = '', lbCaps = null;
function openLB(list, i, cap, caps){ lbList = list; lbI = i; lbCapText = cap || ''; lbCaps = caps || null; $('#lb').classList.add('open'); $('#lb').setAttribute('aria-hidden', 'false'); lbShow(true); setTimeout(function(){ $('#lbClose').focus({preventScroll:true}); }, 30); }
function closeLB(){ $('#lb').classList.remove('open'); $('#lb').setAttribute('aria-hidden', 'true'); }
function lbShow(first){
  var im = $('#lbImg'), id = lbList[lbI];
  var go = function(){ im.src = F_IMG(id); im.alt = lbCapText; $('#lbCount').textContent = (lbI + 1) + ' / ' + lbList.length; var pw = PHOTO_VENUE[id]; if (lbCaps && lbCaps[lbI]) $('#lbCap').innerHTML = lbCaps[lbI] + (pw ? '  ·  ' + vnameH(pw.venue) : ''); else if (pw) $('#lbCap').innerHTML = vnameH(pw.venue) + '  ·  ' + wDate(pw); else if (CREDITS[id]) $('#lbCap').innerHTML = (VENUE_PHOTO[id] ? vnameH(VENUE_PHOTO[id]) + '  ·  ' : '') + '© ' + creditHTML(id); else $('#lbCap').textContent = lbCapText; var h = $('#lbHeart'); h.setAttribute('data-save', 'p:' + id); h.setAttribute('aria-pressed', isSaved('p:' + id) ? 'true' : 'false'); };
  if (first){ go(); return; }
  im.classList.add('swap'); setTimeout(function(){ go(); im.onload = function(){ im.classList.remove('swap'); }; if (im.complete) im.classList.remove('swap'); }, 200);
  var pre = new Image(); pre.src = F_IMG(lbList[(lbI + 1) % lbList.length]);
}
function lbStep(d){ lbI = (lbI + d + lbList.length) % lbList.length; lbShow(); }
$('#lbClose').addEventListener('click', closeLB);
$('#lbPrev').addEventListener('click', function(){ lbStep(-1); });
$('#lbNext').addEventListener('click', function(){ lbStep(1); });
(function(){ var x0 = null; var st = $('#lbStage'); st.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, {passive:true}); st.addEventListener('touchend', function(e){ if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) lbStep((dx < 0) !== isRTL() ? 1 : -1); x0 = null; }); })();

/* ---------- Venues ---------- */
function buildVenues(){
  var L = $('#vnList'); L.innerHTML = '';
  var fl = $('#vnFloat'); fl.innerHTML = '';
  VENUE_ORDER.forEach(function(id){
    var v = VENUES[id];
    var row = el('div', {'class':'vn__row rv', 'data-v':id});
    row.innerHTML = (v.img ? '<img class="vn__thumb" src="' + T_IMG(v.img) + '" alt="" loading="lazy">' : '<span class="vn__thumb vn__ph" aria-hidden="true">' + vname(id).charAt(0) + '</span>') +
      '<div class="vn__name">' + vname(id) + '</div><div class="vn__area" lang="tr">' + v.area + '</div><div class="vn__tags">' + v.sets.map(setName).join(', ') + '</div>';
    row.appendChild(heartBtn('v:' + id, t('saved') + ': ' + vname(id)));
    row.tabIndex = 0; row.setAttribute('role', 'button'); row.setAttribute('aria-label', t('vn.open') + ': ' + vname(id)); row.setAttribute('data-cursor', 'view');
    row.addEventListener('click', function(){ openVenue(id); });
    row.addEventListener('keydown', function(e){ if (e.target === row && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); openVenue(id); } });
    L.appendChild(row);
    if (v.img){ var im = el('img', {src:T_IMG(v.img), alt:'', loading:'lazy', 'data-v':id}); im.style.opacity = 0; fl.appendChild(im); }
  });
  observeReveals();
}
var vpId = null, vpI = 0;
function openVenue(id, keepIndex){
  var v = VENUES[id]; if (!v) return;
  if (vpId !== id || !keepIndex) vpI = 0;
  vpId = id;
  $('#vpEyebrow').textContent = v.sets.map(setName).join(', ');
  var wd = WEDDINGS.filter(function(w){ return w.venue === id; });
  var h = '<button type="button" class="vp__main" id="vpMain" data-cursor="view" aria-label="' + t('cursor') + '"><img id="vpMainImg" src="' + F_IMG(v.imgs[vpI]) + '" alt="' + vname(id) + '"></button>';
  if (v.imgs.length > 1) h += '<div class="vp__thumbs">' + v.imgs.map(function(im, i){ return '<button type="button" data-vpi="' + i + '" class="' + (i === vpI ? 'on' : '') + '" aria-label="' + (i + 1) + '"><img src="' + T_IMG(im) + '" alt="" loading="lazy"></button>'; }).join('') + '</div>';
  h += '<div class="vp__in"><h3 id="vpTitle">' + vnameH(id) + '</h3><p>' + t('vd.' + id) + '</p>';
  h += '<dl class="vp__facts"><div><dt>' + t('wd.venue') + '</dt><dd lang="tr">' + v.area + ', İstanbul</dd></div><div><dt>' + t('wd.setting') + '</dt><dd>' + v.sets.map(setName).join(', ') + '</dd></div></dl>';
  h += '<div class="vp__ctas"><button type="button" class="btn btn--solid" id="vpAsk">' + t('vn.ask') + '</button><a class="arrow-link" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(vname(id) + ' Istanbul') + '" target="_blank" rel="noopener"><span>' + t('vn.map') + '</span><svg aria-hidden="true"><use href="#arrow"/></svg></a></div>';
  h += '<span class="eyebrow">' + t('vn.weddings') + '</span>';
  h += wd.length ? '<div class="vp__wd">' + wd.map(function(w){ return '<a href="#' + w.slug + '" data-vpclose><img src="' + T_IMG(w.cover) + '" alt="" loading="lazy"><b>' + vnameH(w.venue) + '</b><span>' + wDate(w) + '</span></a>'; }).join('') + '</div>' : '<p class="vp__none">' + t('vn.none') + '</p>';
  h += '<p class="vp__credit" id="vpCredit"></p></div>';
  var body = $('#vpBody'); body.innerHTML = h;
  var hb = heartBtn('v:' + id, t('saved') + ': ' + vname(id)); $('.vp__ctas', body).appendChild(hb);
  vpCredit();
  $('#vpMain').addEventListener('click', function(){ openLB(v.imgs, vpI, vname(id)); });
  $$('[data-vpi]', body).forEach(function(b){ b.addEventListener('click', function(){ vpI = +b.getAttribute('data-vpi'); $('#vpMainImg').src = F_IMG(v.imgs[vpI]); $$('[data-vpi]', body).forEach(function(x){ x.classList.toggle('on', x === b); }); vpCredit(); }); });
  $('#vpAsk').addEventListener('click', function(){ closeVenue(); $('#fVenue').value = vname(id); eqSetting = v.sets[0]; buildEqSetting(); saveDraft(); toast(t('t.venue')); if (eqStep > 1) goStep(1, true); goPage('enquire', 'eqForm'); });
  $$('[data-vpclose]', body).forEach(function(a){ a.addEventListener('click', function(){ closeVenue(true); }); });
  var p = $('#vpanel');
  if (!p.classList.contains('on')){ lastFocus = document.activeElement; p.classList.add('on'); p.setAttribute('aria-hidden', 'false'); $('#scrim').classList.add('on'); body.scrollTop = 0; document.body.style.overflow = 'hidden'; setTimeout(function(){ $('#vpClose').focus({preventScroll:true}); }, 60); }
}
function vpCredit(){ var c = $('#vpCredit'); if (!c || !vpId) return; var id = VENUES[vpId].imgs[vpI]; c.innerHTML = CREDITS[id] ? '© ' + creditHTML(id) : ''; }
function closeVenue(silent){
  var p = $('#vpanel'); if (!p.classList.contains('on')) return;
  p.classList.remove('on'); p.setAttribute('aria-hidden', 'true'); vpId = null;
  if (!$('#drawer').classList.contains('on')) $('#scrim').classList.remove('on');
  document.body.style.overflow = '';
  if (!silent && lastFocus && lastFocus.focus) lastFocus.focus({preventScroll:true});
}
$('#vpClose').addEventListener('click', function(){ closeVenue(); });
document.addEventListener('click', function(e){ var b = e.target.closest('[data-vopen]'); if (b){ e.preventDefault(); openVenue(b.getAttribute('data-vopen')); } });

(function(){
  var fl = $('#vnFloat'), tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
  function loop(){ cx += (tx - cx) * 0.14; cy += (ty - cy) * 0.14; fl.style.left = cx + 'px'; fl.style.top = cy + 'px'; raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.5 ? requestAnimationFrame(loop) : null; }
  $('#vnList').addEventListener('mousemove', function(e){
    tx = e.clientX + 170; ty = e.clientY; if (tx > innerWidth - 150) tx = e.clientX - 170;
    if (!raf) raf = requestAnimationFrame(loop);
    var row = e.target.closest('.vn__row'); var id = row && row.getAttribute('data-v');
    var has = false; $$('img', fl).forEach(function(im){ var on = im.getAttribute('data-v') === id; im.style.opacity = on ? 1 : 0; if (on) has = true; });
    fl.classList.toggle('on', has);
  });
  $('#vnList').addEventListener('mouseleave', function(){ fl.classList.remove('on'); });
})();

/* ---------- Planner ---------- */
var PL = store.get('plan', null) || {};
(function defaults(){
  var now = new Date();
  if (!PL.date){ var y = now.getFullYear() + 1, d = new Date(y, 8, 1); while (d.getDay() !== 6) d.setDate(d.getDate() + 1); d.setDate(d.getDate() + 7); PL.date = iso(d); }
  if (!PL.guests) PL.guests = 250;
  if (!PL.setting) PL.setting = 'waterside';
  if (!PL.cer) PL.cer = 'both';
  PL.abroad = false; PL.uk = false;
})();
function iso(d){ return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function parseISO(s){ var p = (s || '').split('-'); if (p.length !== 3) return null; var d = new Date(+p[0], +p[1] - 1, +p[2], 19, 0, 0); return isNaN(d) ? null : d; }
function fmtDate(d){ return new Intl.DateTimeFormat(LOCALE(), {day:'numeric', month:'short', year:'numeric'}).format(d); }
function guestLabel(n){ return n >= 1100 ? ({tr:'1.000+', ar:'+1,000', fa:'+1,000'}[lang] || '1,000+') : new Intl.NumberFormat(LOCALE()).format(n); }
var MS = [
  {k:'first', d:365}, {k:'venue', d:300}, {k:'concept', d:240}, {k:'std', d:210, c:'abroad'}, {k:'prod', d:150},
  {k:'uk', d:120, c:'uk'}, {k:'civil', d:90}, {k:'sym', d:80, c:'both'}, {k:'inv', d:70}, {k:'seat', d:30}, {k:'walk', d:7}, {k:'day', d:0}
];
function buildPlannerControls(){
  var s = $('#plSetting'); s.innerHTML = '';
  ['waterside','palace','ballroom'].forEach(function(k){ var b = el('button', {type:'button', 'aria-pressed': PL.setting === k ? 'true' : 'false', text:setName(k)}); b.addEventListener('click', function(){ PL.setting = k; buildPlannerControls(); plan(true); }); s.appendChild(b); });
  var c = $('#plCer'); if (c) c.innerHTML = '';
  if (c) [['civil','pl.civil'],['both','pl.both']].forEach(function(k){ var b = el('button', {type:'button', 'aria-pressed': PL.cer === k[0] ? 'true' : 'false', text:t(k[1])}); b.addEventListener('click', function(){ PL.cer = k[0]; buildPlannerControls(); plan(true); }); c.appendChild(b); });
  $('#plDate').value = PL.date; $('#plDate').min = iso(new Date());
  $('#plGuests').value = PL.guests;
  rangeFill($('#plGuests'));
}
function rangeFill(r){ var p = (r.value - r.min) / (r.max - r.min) * 100; r.style.setProperty('--p', p + '%'); }
$('#plDate').addEventListener('change', function(){ PL.date = this.value; PL.picked = true; plan(true); });
$('#plGuests').addEventListener('input', function(){ PL.guests = +this.value; rangeFill(this); plan(false); });
$$('.gst__b').forEach(function(b){ b.addEventListener('click', function(){ var d = +b.getAttribute('data-g'), g = PL.guests, st = g + d <= 100 && g <= 100 ? 10 : 50; g = d > 0 ? Math.ceil((g + 1) / st) * st : Math.floor((g - 1) / st) * st; g = Math.max(20, Math.min(1100, g)); PL.guests = g; $('#plGuests').value = g; rangeFill($('#plGuests')); plan(false); }); });
$('.dbox').addEventListener('click', function(e){ var i = $('#plDate'); if (e.target !== i && i.showPicker){ try { i.showPicker(); } catch(_){} } });
var target = null, tlList = [], tlSel = null, tlKey = '', tlFF = 0;
function renderTlx(){
  var tl = $('#plTl'), n = tlList.length; if (!n){ tl.innerHTML = ''; return; }
  var m = tlList[tlSel], fill = n > 1 ? (tlFF / (n - 1)) * 100 : 0;
  var dots = tlList.map(function(x, i){ return '<button type="button" class="tlx__dot' + (x.past ? ' past' : '') + (x.k === 'day' ? ' day' : '') + (i === tlSel ? ' sel' : '') + '" data-tl="' + i + '" aria-label="' + t('m.' + x.k) + '" aria-current="' + (i === tlSel) + '"></button>'; }).join('');
  tl.innerHTML = '<div class="tlx__track"><span class="tlx__fill" style="width:' + fill.toFixed(1) + '%"></span>' + dots + '</div>' +
    '<div class="tlx__card"><button type="button" class="tlx__nav tlx__prev" data-tlstep="-1" aria-label="Previous"' + (tlSel === 0 ? ' disabled' : '') + '><svg aria-hidden="true"><use href="#arrow"/></svg></button>' +
    '<div class="tlx__body"><time datetime="' + iso(m.d) + '">' + (m.past ? t('pl.now') : fmtDate(m.d)) + '</time><strong>' + t('m.' + m.k) + '</strong><small>' + t('m.' + m.k + '.d') + '</small></div>' +
    '<button type="button" class="tlx__nav tlx__next" data-tlstep="1" aria-label="Next"' + (tlSel === n - 1 ? ' disabled' : '') + '><svg aria-hidden="true"><use href="#arrow"/></svg></button></div>' +
    '<div class="tlx__count">' + (tlSel + 1) + ' / ' + n + '</div>';
}
(function(){
  var tl = $('#plTl'), x0 = null;
  tl.addEventListener('click', function(e){ var d = e.target.closest('[data-tl]'), s = e.target.closest('[data-tlstep]'); if (d){ tlSel = +d.getAttribute('data-tl'); renderTlx(); } else if (s){ tlSel = Math.max(0, Math.min(tlList.length - 1, tlSel + (+s.getAttribute('data-tlstep')))); renderTlx(); } });
  tl.addEventListener('touchstart', function(e){ x0 = e.touches[0].clientX; }, {passive:true});
  tl.addEventListener('touchend', function(e){ if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) < 40) return; var step = (dx < 0) !== isRTL() ? 1 : -1; tlSel = Math.max(0, Math.min(tlList.length - 1, tlSel + step)); renderTlx(); });
})();
function plan(animate){
  store.set('plan', PL);
  $('#plGuestsOut').textContent = guestLabel(PL.guests); $('#plGuestsMax').textContent = guestLabel(1100);
  $('.gst__minus').disabled = PL.guests <= 20; $('.gst__plus').disabled = PL.guests >= 1100;
  target = parseISO(PL.date);
  var now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  var note = $('#plNote'), tl = $('#plTl'); note.innerHTML = '';
  var tables = Math.ceil(Math.min(PL.guests, 1000) / 10);
  $('#plSummary').innerHTML = '<span>' + t('pl.guestsN', {n:guestLabel(PL.guests)}) + '</span><span>' + setName(PL.setting) + '</span>';
  var dl = target && target >= today ? Math.max(0, Math.floor((target.getTime() - Date.now()) / 864e5)) : -1;
  $('#plDateRes').innerHTML = dl >= 0 ? t('pl.togo', {n:new Intl.NumberFormat(LOCALE()).format(dl)}) + (PL.picked ? '' : '<small>' + t('pl.sample') + '</small>') : '';
  if (!target || target < today){ note.innerHTML = '<p class="pl__note">' + t('pl.past') + '</p>'; tl.innerHTML = ''; tick(); return; }
  var list = MS.filter(function(m){ return !m.c || (m.c === 'abroad' && PL.abroad) || (m.c === 'uk' && PL.uk) || (m.c === 'both' && PL.cer === 'both' && $('#plCer')); })
    .map(function(m){ var d = new Date(target); d.setDate(d.getDate() - m.d); return {k:m.k, d:d, past: d < today && m.d > 0}; });
  var pastCount = list.filter(function(m){ return m.past; }).length;
  if (pastCount > 1) note.innerHTML = '<p class="pl__note">' + t('pl.short') + '</p>';
  var ff = -1; list.forEach(function(m, i){ if (!m.past && ff < 0) ff = i; }); if (ff < 0) ff = list.length - 1;
  var key = list.map(function(m){ return m.k; }).join(',');
  if (key !== tlKey || tlSel == null || tlSel >= list.length) tlSel = ff;
  tlKey = key; tlList = list; tlFF = ff; renderTlx();
  var legal = '<p>' + t('pl.legal1') + '</p>'; if (PL.uk) legal += '<p>' + t('pl.legal2') + '</p>';
  $('#plLegal').innerHTML = legal;
  /* largest seated dinner each venue publishes for its main space (checked Dec 2026) */
  var VCAP = {sh:600, as:660, fs:700, cs:740, cn:650, sw:1100, lm:550, rv:700, fq:320, pp:220};
  var vs = VENUE_ORDER.filter(function(id){ return VENUES[id].sets.indexOf(PL.setting) > -1 && (VCAP[id] || 0) >= PL.guests; });
  var nf = new Intl.NumberFormat(LOCALE());
  $('#plVenues').innerHTML = vs.length ? vs.map(function(id){ return '<li><button type="button" data-vopen="' + id + '">' + vnameH(id) + '</button><small class="pl__cap">' + t('pl.cap', {n:nf.format(VCAP[id])}) + '</small></li>'; }).join('') : '<li class="pl__vnone">' + t('pl.vnone') + '</li>';
  tick();
}
function pad(n){ return String(n).padStart(2, '0'); }
function tick(){
  var c = $('#plCount'), now = Date.now();
  var diff = target ? Math.max(0, target.getTime() - now) : 0;
  var d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
  var html = '<div><b>' + new Intl.NumberFormat(LOCALE()).format(d) + '</b><span>' + t('pl.days') + '</span></div><div><b>' + pad(h) + '</b><span>' + t('pl.hours') + '</span></div><div><b>' + pad(m) + '</b><span>' + t('pl.min') + '</span></div><div><b>' + pad(s) + '</b><span>' + t('pl.sec') + '</span></div>';
  if (c.innerHTML !== html) c.innerHTML = html;
}
setInterval(tick, 1000);
/* ---------- Venue preference picker ---------- */
var VP = {sel:[], other:false, txt:''};
function vpText(){ var names = VP.sel.map(vname); if (VP.other && VP.txt.trim()) names.push(VP.txt.trim()); return names; }
function vpLabel(){ var n = VP.sel.length + (VP.other ? 1 : 0); var v = $('#vpVal'); if (!n){ v.textContent = t('pl.vpickPh'); v.className = 'ph'; return; } var names = vpText(); v.className = ''; v.textContent = names.length && names.length <= 2 ? names.join(', ') : t('pl.vpickN', {n:n}); }
function buildVP(){
  $('#vpList').innerHTML = VENUE_ORDER.map(function(id){ return '<label class="vpick__opt"><input type="checkbox" value="' + id + '"' + (VP.sel.indexOf(id) > -1 ? ' checked' : '') + '><span>' + vnameH(id) + '</span></label>'; }).join('');
  $$('#vpList input').forEach(function(c){ c.addEventListener('change', function(){ var id = c.value; VP.sel = VP.sel.filter(function(x){ return x !== id; }); if (c.checked) VP.sel.push(id); VP.sel.sort(function(a, b){ return VENUE_ORDER.indexOf(a) - VENUE_ORDER.indexOf(b); }); vpLabel(); }); });
  $('#vpOther').checked = VP.other; $('#vpOtherTxt').hidden = !VP.other; $('#vpOtherTxt').value = VP.txt; $('#vpOtherTxt').placeholder = t('pl.otherPh');
  vpLabel();
}
function vpOpen(o){ $('#vpPanel').hidden = !o; $('#vpBtn').setAttribute('aria-expanded', o ? 'true' : 'false'); $('.vpick').classList.toggle('open', o); }
$('#vpBtn').addEventListener('click', function(){ vpOpen($('#vpPanel').hidden); });
$('#vpDone').addEventListener('click', function(){ vpOpen(false); $('#vpBtn').focus(); });
$('#vpOther').addEventListener('change', function(){ VP.other = this.checked; $('#vpOtherTxt').hidden = !VP.other; if (VP.other) $('#vpOtherTxt').focus(); vpLabel(); });
$('#vpOtherTxt').addEventListener('input', function(){ VP.txt = this.value; vpLabel(); });
$('#plSend').addEventListener('click', function(){
  var vpn = vpText(); if (vpn.length) $('#fVenue').value = vpn.join(', ');
  attachPlan = true; renderAttached();
  if (target){ $('#fDate').value = PL.date; $('#fUndecided').checked = false; }
  var g = PL.guests; $('#fGuests').value = g < 100 ? '1' : g < 250 ? '2' : g < 500 ? '3' : g < 1000 ? '4' : '5';
  eqSetting = PL.setting; buildEqSetting(); saveDraft();
  toast(t('t.plan'));
  goPage('enquire', 'eqForm');
});

/* ---------- Process, marquee, FAQ ---------- */
var stepOpen = -1;
function buildSteps(){ var SIC = ['i-chat','i-pin','i-pen','i-guests','i-light','i-doc','i-clock'];
  $('#steps').innerHTML = '<ol class="jr">' + [1,2,3,4,5,6,7].map(function(i){ return '<li class="jr__card"><div class="jr__top"><span class="jr__n">0' + i + '</span><span class="jr__ic" aria-hidden="true"><svg class="ico"><use href="#' + SIC[i - 1] + '"/></svg></span></div><div class="jr__body"><h3>' + t('s' + i + '.h') + '</h3><p>' + t('s' + i + '.p') + '</p></div></li>'; }).join('') + '</ol><div class="jr__bar" aria-hidden="true"><i></i></div>';
  var ol = $('#steps .jr'), bar = $('#steps .jr__bar i');
  function upd(){ var max = ol.scrollWidth - ol.clientWidth; if (max <= 2){ bar.parentNode.hidden = true; return; } bar.parentNode.hidden = false; var f = Math.abs(ol.scrollLeft) / max; bar.style.width = (25 + 75 * f) + '%';  deck(); }
  var cards = $$('.jr__card', ol);
  function deck(){ if (getComputedStyle(ol).display !== 'flex'){ cards.forEach(function(c){ c.style.zIndex = ''; c.style.transform = ''; c.style.opacity = ''; }); return; } var st = cards.length > 1 ? Math.abs(cards[1].offsetLeft - cards[0].offsetLeft) : 1, x = Math.abs(ol.scrollLeft) / (st || 1), act = Math.round(x); cards.forEach(function(c, j){ var d = j - x; c.style.zIndex = j < act ? j : 100 - j; c.style.opacity = d < -0.45 ? '0' : ''; if (d <= 0){ c.style.transform = ''; } else { var k = Math.min(d, 3); c.style.transform = 'translateY(' + (k * 7) + 'px) scale(' + (1 - k * 0.035) + ') rotate(' + (k * 1.2) + 'deg)'; } }); }
  ol.addEventListener('scroll', upd, {passive:true}); window.addEventListener('resize', upd); upd();
}
var MQ1 = ['n_cp18','n_cp15','n_cp09','n_cp03','n_h1648','n_cp22','n_cp31','n_cp07','n_i8375','n_cp04','n_cp29','n_cp14','n_cp26','n_cp19','n_cp01','n_cp28','n_cp24'], MQ2 = ['n_cp30','n_cp20','n_cp16','n_cp10','n_cp06','n_cp32','n_cp08','n_cp23','n_i8383','n_cp17','n_cp12','n_cp05','n_cp27','n_cp21','n_cp11','n_i8374','n_cp02','n_cp25'];
/* marquee runs only while it is on screen, so it never stalls the page */
(function(){ var sec = document.querySelector('.marquee'); if (!sec) return; if (!('IntersectionObserver' in window)){ sec.classList.add('mq-on'); return; }
  new IntersectionObserver(function(es){ es.forEach(function(e){ sec.classList.toggle('mq-on', e.isIntersecting); if (e.isIntersecting) $$('.mq img', sec).forEach(function(i){ i.loading = 'eager'; }); }); }, {rootMargin:'300px 0px'}).observe(sec); })();
function buildMarquee(){
  [['#mq1', MQ1], ['#mq2', MQ2]].forEach(function(p){ var row = $(p[0]); row.innerHTML = ''; p[1].concat(p[1]).forEach(function(id, i){ var b = el('button', {type:'button', 'data-cursor':'view', 'aria-label':t('cursor'), tabindex: i >= p[1].length ? '-1' : '0'}); if (i >= p[1].length) b.setAttribute('aria-hidden', 'true'); b.appendChild(el('img', {src:T_IMG(id), alt:'', loading:'lazy', decoding:'async', width:'280', height:'350'})); b.addEventListener('click', function(){ openLB(p[1], i % p[1].length, ''); }); row.appendChild(b); }); });
}
var faqOpen = -1;
function buildFaq(){
  var L = $('#faqList'); L.innerHTML = '';
  [1,3,4,5,6,7,8,9].forEach(function(i, k){
    var d = el('div', {'class':'qa' + (k === faqOpen ? ' open' : '')});
    d.innerHTML = '<button type="button" aria-expanded="' + (k === faqOpen) + '" id="qb' + i + '" aria-controls="qp' + i + '"><span>' + t('q' + i) + '</span><span class="pm" aria-hidden="true"></span></button><div class="qa__a" id="qp' + i + '" role="region" aria-labelledby="qb' + i + '"><div><p>' + t('a' + i) + '</p></div></div>';
    $('button', d).addEventListener('click', function(){ faqOpen = faqOpen === k ? -1 : k; $$('.qa', L).forEach(function(q, j){ q.classList.toggle('open', j === faqOpen); $('button', q).setAttribute('aria-expanded', j === faqOpen); }); });
    L.appendChild(d);
  });
}

/* ---------- Contact list ---------- */
function buildContact(){
  var rows = [];
  if (CONTACT.email) rows.push(['c.email', '<a href="mailto:' + CONTACT.email + '">' + CONTACT.email + '</a>']);
  if (CONTACT.phone) rows.push(['c.phone', CONTACT.phone]);
  if (CONTACT.whatsapp) rows.push(['c.whatsapp', CONTACT.whatsapp]);
  if (CONTACT.instagram) rows.push(['c.instagram', '<a href="https://instagram.com/' + CONTACT.instagram.replace('@','') + '" target="_blank" rel="noopener">' + CONTACT.instagram + '</a>']);
  $('#contactList').hidden = !rows.length;
  $('#contactList').innerHTML = rows.map(function(r){ var ic = r[2] ? '<svg class="ico" aria-hidden="true"><use href="#' + r[2] + '"/></svg>' : ''; if (r[3]) return '<div class="crow-w"><a class="crow" href="' + r[3] + '" data-crow="' + r[3] + '"><span class="k">' + ic + t(r[0]) + '</span><span class="v">' + r[1] + '<span class="go" aria-hidden="true"><svg><use href="#arrow"/></svg></span></span></a></div>'; return '<div><dt>' + ic + t(r[0]) + '</dt><dd>' + r[1] + '</dd></div>'; }).join('');
  $$('[data-crow="#eq"]').forEach(function(a){ a.addEventListener('click', function(e){ e.preventDefault(); goStep(0, true); document.getElementById('eqForm').scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block:'start'}); setTimeout(function(){ $('#fName').focus({preventScroll:true}); }, reduce ? 0 : 600); }); });
}

/* ---------- Enquiry form ---------- */
var eqStep = 0, eqSetting = '', attachPlan = false;
var draft = store.get('draft', null);
function buildEqStatic(){
  $('#eqSteps').innerHTML = ['eq.s1','eq.s2','eq.s3','eq.s4'].map(function(k, i){ return '<button type="button" data-go="' + i + '"><i></i><span><b>0' + (i + 1) + '</b>' + t(k) + '</span></button>'; }).join('');
  $$('#eqSteps button').forEach(function(b){ b.addEventListener('click', function(){ var g = +b.getAttribute('data-go'); if (g < eqStep || validate(eqStep)) { if (g <= eqStep + 1) goStep(g); } }); });
  var gs = $('#fGuests'), gv = gs.value; gs.innerHTML = [0,1,2,3,4,5].map(function(i){ return '<option value="' + (i || '') + '">' + t('g.' + i) + '</option>'; }).join(''); gs.value = gv;
  var hs = $('#fHeard'), hv = hs.value; hs.innerHTML = [0,1,2,3,4,5].map(function(i){ return '<option value="' + (i || '') + '">' + t('h.' + i) + '</option>'; }).join(''); hs.value = hv;
  buildEqSetting(); renderAttached(); goStep(eqStep, true);
}
function buildEqSetting(){ var s = $('#fSetting'); s.innerHTML = ''; ['waterside','palace','ballroom'].forEach(function(k){ var b = el('button', {type:'button', 'aria-pressed': eqSetting === k ? 'true' : 'false', text:setName(k)}); b.addEventListener('click', function(){ eqSetting = eqSetting === k ? '' : k; buildEqSetting(); saveDraft(); }); s.appendChild(b); }); }
function renderAttached(){
  var a = $('#fAttached'); if (!a) return;
  var items = saved.map(savedInfo).filter(Boolean);
  var html = '';
  if (items.length) html += '<strong style="font-weight:500">' + t('eq.attached') + '</strong><ul>' + items.map(function(i){ return '<li>' + i.kind + ': ' + i.title + '</li>'; }).join('') + '</ul>';
  if (interests.length) html += '<div style="margin-top:10px"><strong style="font-weight:500">' + t('eq.services') + '</strong>: ' + interests.map(interestLabel).join(', ') + '</div>';
  if (attachPlan && target) html += '<div style="margin-top:10px"><strong style="font-weight:500">' + t('eq.plan') + '</strong>: ' + planSummary() + '</div>';
  a.innerHTML = html; a.hidden = !html;
}
function planSummary(){ return fmtDate(target) + ', ' + t('pl.guestsN', {n:guestLabel(PL.guests)}) + ', ' + setName(PL.setting); }
function goStep(i, quiet){
  eqStep = i;
  $$('#eq .fs').forEach(function(f){ f.classList.toggle('on', +f.getAttribute('data-step') === i); });
  $$('#eqSteps button').forEach(function(b, k){ b.classList.toggle('done', k < i); b.classList.toggle('cur', k === i); });
  $('#eqBack').style.visibility = i === 0 ? 'hidden' : 'visible';
  $('#eqNextT').textContent = i === 3 ? t('eq.send') : t('eq.next');
  if (i === 3) buildReview();
  if (!quiet){ var f = $('#eq .fs.on input, #eq .fs.on select, #eq .fs.on textarea'); if (f && innerWidth > 700) f.focus({preventScroll:true}); var top = $('#eqForm').getBoundingClientRect().top; if (top < 60 || top > innerHeight * 0.6) $('#eqForm').scrollIntoView({behavior: reduce ? 'auto' : 'smooth', block:'start'}); }
}
function fieldErr(id, msg){ var ff = $('#' + id).closest('.ff'); ff.classList.toggle('err', !!msg); $('.msg', ff).textContent = msg || ''; }
function validate(step){
  var ok = true;
  if (step === 0){
    var n = $('#fName').value.trim(); fieldErr('fName', n ? '' : t('err.name')); if (!n) ok = false;
    var e = $('#fEmail').value.trim(), ev = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e); fieldErr('fEmail', ev ? '' : t('err.email')); if (!ev) ok = false;
  }
  if (step === 1){
    var d = $('#fDate').value, u = $('#fUndecided').checked; fieldErr('fDate', (d || u) ? '' : t('err.date')); if (!d && !u) ok = false;
    var g = $('#fGuests').value; fieldErr('fGuests', g ? '' : t('err.guests')); if (!g) ok = false;
  }
  if (step === 2){ var c = $('#fConsent').checked; $('#consentMsg').textContent = c ? '' : t('err.consent'); if (!c) ok = false; }
  if (!ok){ var first = $('#eq .fs.on .err input, #eq .fs.on .err select'); if (first) first.focus(); }
  return ok;
}
function val(id){ return $('#' + id).value.trim(); }
function buildReview(){
  var none = '<span style="color:var(--ink-soft)">' + t('r.none') + '</span>';
  var names = val('fName') + (val('fPartner') ? ' & ' + val('fPartner') : '');
  var dateV = $('#fUndecided').checked ? t('r.undecided') : (val('fDate') ? fmtDate(parseISO(val('fDate'))) : none);
  var rows = [['r.name', esc(names)], ['r.email', esc(val('fEmail'))], ['r.phone', esc(val('fPhone')) || none], ['r.country', esc(val('fCountry')) || none], ['r.date', dateV], ['r.guests', val('fGuests') ? t('g.' + val('fGuests')) : none], ['r.setting', eqSetting ? setName(eqSetting) : none], ['r.venue', esc(val('fVenue')) || none], ['r.msg', esc(val('fMsg')) || none], ['r.heard', val('fHeard') ? t('h.' + val('fHeard')) : none]];
  if (saved.length) rows.push(['r.saved', saved.map(savedInfo).filter(Boolean).map(function(i){ return i.title; }).join('<br>')]);
  if (interests.length) rows.push(['r.services', interests.map(interestLabel).join(', ')]);
  if (attachPlan && target) rows.push(['r.plan', planSummary()]);
  $('#fReview').innerHTML = rows.map(function(r){ return '<div><dt>' + t(r[0]) + '</dt><dd>' + r[1] + '</dd></div>'; }).join('');
}
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
$('#eq').addEventListener('submit', function(e){
  e.preventDefault();
  if (eqStep < 3){ if (validate(eqStep)) goStep(eqStep + 1); return; }
  var payload = { name:val('fName'), partner:val('fPartner'), email:val('fEmail'), phone:val('fPhone'), country:val('fCountry'), date:$('#fUndecided').checked ? '' : val('fDate'), guests:val('fGuests'), setting:eqSetting, venue:val('fVenue'), message:val('fMsg'), heard:val('fHeard'), saved:saved.slice(), services:interests.map(interestLabel), plan: attachPlan ? PL : null, lang:lang, at:new Date().toISOString() };
  var sent = store.get('sent', []); sent.push(payload); store.set('sent', sent);
  store.set('draft', null);
  $('#eq').hidden = true; $('#eqSteps').hidden = true;
  $('#eqDoneH').textContent = t('eq.doneH', {name: payload.name.split(' ')[0]});
  $('#eqDone').classList.add('on');
});
$('#eqBack').addEventListener('click', function(){ if (eqStep > 0) goStep(eqStep - 1); });
$('#eqAgain').addEventListener('click', function(){ $('#eq').reset(); eqSetting = ''; attachPlan = false; buildEqSetting(); renderAttached(); $('#eq').hidden = false; $('#eqSteps').hidden = false; $('#eqDone').classList.remove('on'); goStep(0); });
var draftT;
function saveDraft(){ clearTimeout(draftT); draftT = setTimeout(function(){ var d = {}; $$('#eq input, #eq select, #eq textarea').forEach(function(f){ d[f.id] = f.type === 'checkbox' ? f.checked : f.value; }); d.setting = eqSetting; d.attachPlan = attachPlan; store.set('draft', d); $('#eqDraft').textContent = t('eq.draft'); }, 400); }
$('#eq').addEventListener('input', function(e){ saveDraft(); var ff = e.target.closest('.ff'); if (ff && ff.classList.contains('err')) { ff.classList.remove('err'); $('.msg', ff).textContent = ''; } });
$('#fUndecided').addEventListener('change', function(){ if (this.checked) fieldErr('fDate', ''); });
function restoreDraft(){ if (!draft) return; for (var k in draft){ var f = document.getElementById(k); if (!f) continue; if (f.type === 'checkbox') f.checked = !!draft[k]; else f.value = draft[k]; } eqSetting = draft.setting || ''; attachPlan = !!draft.attachPlan; }

/* ---------- Drawer ---------- */
function renderDrawer(){
  var L = $('#drawerList'); var items = saved.map(function(id){ return {id:id, info:savedInfo(id)}; }).filter(function(x){ return x.info; });
  if (!items.length){ L.innerHTML = '<li class="drawer__empty" style="display:block;border:0">' + t('saved.empty') + '</li>'; return; }
  L.innerHTML = items.map(function(x){ return '<li>' + (x.info.img ? '<img src="' + x.info.img + '" alt="">' : '<span class="ph"></span>') + '<div><small>' + x.info.kind + '</small><b>' + x.info.title + '</b></div><button type="button" class="rm" data-rm="' + x.id + '">' + t('saved.remove') + '</button></li>'; }).join('');
  $$('[data-rm]', L).forEach(function(b){ b.addEventListener('click', function(){ toggleSave(b.getAttribute('data-rm')); }); });
}
function openDrawer(){ renderDrawer(); $('#drawer').classList.add('on'); $('#drawer').setAttribute('aria-hidden', 'false'); $('#scrim').classList.add('on'); setTimeout(function(){ $('#drawerClose').focus({preventScroll:true}); }, 40); }
function closeDrawer(){ $('#drawer').classList.remove('on'); $('#drawer').setAttribute('aria-hidden', 'true'); if (!$('#vpanel').classList.contains('on')) $('#scrim').classList.remove('on'); }
$('#savedBtn').addEventListener('click', openDrawer);
$('#drawerClose').addEventListener('click', closeDrawer);
$('#scrim').addEventListener('click', function(){ closeDrawer(); closeVenue(); });
$('#drawerGo').addEventListener('click', function(){ closeDrawer(); renderAttached(); });

/* ---------- Keyboard ---------- */
document.addEventListener('keydown', function(e){
  if ($('#lb').classList.contains('open')){ var fwd = isRTL() ? 'ArrowLeft' : 'ArrowRight', back = isRTL() ? 'ArrowRight' : 'ArrowLeft'; if (e.key === 'Escape') closeLB(); if (e.key === fwd) lbStep(1); if (e.key === back) lbStep(-1); return; }
  if (e.key === 'Escape' && !$('#langMenu').hidden){ langMenu(false); $('#langBtn').focus(); return; }
  if (e.key === 'Escape'){ if ($('#vpanel').classList.contains('on')) closeVenue(); else if ($('#drawer').classList.contains('on')) closeDrawer(); else if ($('#story').classList.contains('open')) closeStory(); else if (document.body.classList.contains('menu-open')) menuBtn.click(); }
});

/* ---------- Reveal on scroll ---------- */
var rvObs = 'IntersectionObserver' in window ? new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); rvObs.unobserve(e.target); } }); }, {rootMargin:'0px 0px -8% 0px'}) : null;
function observeReveals(){ $$('.rv:not(.in)').forEach(function(n, i){ if (!rvObs || reduce){ n.classList.add('in'); return; } n.style.transitionDelay = ((i % 4) * 70) + 'ms'; rvObs.observe(n); }); }
setTimeout(function(){ $$('.rv').forEach(function(n){ var r = n.getBoundingClientRect(); if (r.top < innerHeight) n.classList.add('in'); }); }, 2600);

/* ---------- Parallax ---------- */
function parallax(){ if (reduce) return; var bg = $('#promiseBg'), r = bg.parentNode.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; var p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; bg.style.transform = 'translate3d(0,' + (p * -60).toFixed(1) + 'px,0)'; }

/* ---------- Cursor ---------- */
(function(){
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches || reduce) return;
  var c = $('#cursor'), x = -100, y = -100, cx = -100, cy = -100;
  document.addEventListener('mousemove', function(e){ x = e.clientX; y = e.clientY; c.classList.add('on'); var v = e.target.closest('[data-cursor="view"]'); c.classList.toggle('big', !!v && !e.target.closest('.heart')); }, {passive:true});
  document.addEventListener('mouseleave', function(){ c.classList.remove('on'); });
  (function loop(){ cx += (x - cx) * 0.22; cy += (y - cy) * 0.22; c.style.transform = 'translate(' + cx + 'px,' + cy + 'px) translate(-50%,-50%)'; requestAnimationFrame(loop); })();
})();

/* ---------- Render everything ---------- */
function buildHome(){
  $('#susPol').innerHTML = t('su.p').map(function(x){ return '<li>' + x + '</li>'; }).join('');
  if ($('#susFoot')) $('#susFoot').innerHTML = t('su.f').map(function(x){ return '<li>' + x + '</li>'; }).join('');
  var VURL = {sh:'https://www.saithalimpasa.com/', as:'https://www.adilesultan.com/', fs:'https://www.fourseasons.com/bosphorus/', cs:'https://www.kempinski.com/en/ciragan-palace', cn:'https://www.hilton.com/en/hotels/isthcci-conrad-istanbul-bosphorus/', sw:'https://www.swissotel.com/hotels/istanbul/', lm:'https://www.marriott.com/en-us/hotels/istmd-le-meridien-istanbul-etiler/overview/', rv:'https://www.radissonhotels.com/en-us/hotels/radisson-collection-vadistanbul', fq:'https://www.fairmont.com/istanbul', pp:'https://perapalace.com/en'};
  var VLOGO = {sh:1, as:1, fs:1, cs:1, cn:1, sw:1, rv:1, fq:1, pp:1};
  var vb = VENUE_ORDER.map(function(id){ var n = vname(id); return '<a class="vband__it vband__it--' + id + '" href="' + VURL[id] + '" target="_blank" rel="noopener" aria-label="' + n + '" title="' + n + '">' + (VLOGO[id] ? '<img src="img/vl_' + id + '.png" alt="' + n + '" loading="lazy">' : '<span class="vband__name" lang="fr">Le Méridien</span>') + '</a><i class="vband__sep" aria-hidden="true"></i>'; }).join('');
  $('#vbTrack').innerHTML = '<div class="vband__set">' + vb + '</div><div class="vband__set" aria-hidden="true">' + vb + '</div>';
  $$('#vbTrack .vband__set[aria-hidden] button').forEach(function(b){ b.tabIndex = -1; });
  $$('[data-vb]').forEach(function(b){ b.addEventListener('click', function(){ openVenue(b.getAttribute('data-vb')); }); });
  $('#hmSv').innerHTML = SV.map(function(sv, i){ return '<button type="button" class="hm__card" data-hsv="' + i + '"><span class="hm__img"><img src="' + T_IMG(sv.img) + '" alt="" loading="lazy"></span><span class="hm__t"><svg class="ico" aria-hidden="true"><use href="#' + sv.ic + '"/></svg>' + t('sv.' + sv.k) + '</span></button>'; }).join('');
  $$('[data-hsv]').forEach(function(b){ b.addEventListener('click', function(){ svOpen = +b.getAttribute('data-hsv'); buildServices(); goPage('services'); }); });
  $('#hmWd').innerHTML = WEDDINGS.map(function(w){ return '<a class="hm__card" href="#' + w.slug + '"><span class="hm__img"><img src="' + T_IMG(w.cover) + '" alt="" loading="lazy"></span><span class="hm__t">' + vnameH(w.venue) + '</span><span class="hm__s">' + wDate(w) + '</span></a>'; }).join('');
}
function renderAll(){
  applyStatic(); buildVP(); buildHome(); buildIntro(); heroCap(); buildServices(); buildWeddings(); buildVenues(); buildPlannerControls(); plan(false);
  buildSteps(); buildMarquee(); buildFaq(); buildContact(); buildEqStatic(); syncHearts(); renderDrawer();
  if (storyW) openStory(storyW.slug);
  if (vpId) openVenue(vpId, true);
}
buildHero();
renderAll();
restoreDraft(); buildEqSetting(); renderAttached();
window.addEventListener('scroll', onScroll, {passive:true});
window.addEventListener('resize', function(){ intro(); }, {passive:true});
function setHdrH(){ document.documentElement.style.setProperty('--hdrh', $('#hdr').offsetHeight + 'px'); }
setHdrH(); window.addEventListener('resize', setHdrH, {passive:true});
onScroll();
route();
})();
