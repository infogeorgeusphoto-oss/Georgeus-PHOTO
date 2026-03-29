import type { Locale } from '@/i18n/config';

export type CategorySlug = 'wildlife' | 'nature' | 'street' | 'portraits' | 'commercial';

export interface PortfolioImage {
  src: string;
  alt: Record<Locale, string>;
  caption: Record<Locale, string>;
}

export interface PortfolioCategory {
  slug: CategorySlug;
  color: string;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  cover: PortfolioImage;
  images: PortfolioImage[];
}

function item(
  src: string,
  alt: Record<Locale, string>,
  caption: Record<Locale, string>
): PortfolioImage {
  return { src, alt, caption };
}

export const portfolioCategories: PortfolioCategory[] = [
  {
    slug: 'wildlife',
    color: 'from-amber-300/20 via-sand/20 to-sage/20',
    title: {
      en: 'Wildlife',
      ka: 'ველური ბუნება',
      cs: 'Divoká příroda'
    },
    summary: {
      en: 'Quiet observation of instinct, movement, and habitat — photographed with patience and respect for the natural scene.',
      ka: 'ინსტინქტის, მოძრაობისა და ჰაბიტატის მშვიდი დაკვირვება — მოთმინებით და ბუნებრივი გარემოს პატივისცემით გადაღებული.',
      cs: 'Klidné pozorování instinktu, pohybu a prostředí — fotografované s trpělivostí a respektem k přírodě.'
    },
    cover: item(
      '/images/portfolio/wildlife-cover.jpg',
      {
        en: 'Wildlife gallery cover with birds on calm water',
        ka: 'ველური ბუნების გალერიის ყდა წყლის ზედაპირზე მდგარი ფრინველებით',
        cs: 'Titulní snímek wildlife galerie s ptáky na klidné vodě'
      },
      {
        en: 'Stillness and balance on open water',
        ka: 'სიმშვიდე და ბალანსი ღია წყალზე',
        cs: 'Klid a rovnováha na otevřené vodě'
      }
    ),
    images: [
      item('/images/portfolio/wildlife-01.jpg', {
        en: 'Bird resting in tree branches',
        ka: 'ხის ტოტებში მოთავსებული ფრინველი',
        cs: 'Pták odpočívající ve větvích'
      }, {
        en: 'A patient encounter framed by branches',
        ka: 'მოთმინებით დაჭერილი შეხვედრა ტოტების ჩარჩოში',
        cs: 'Trpělivě zachycené setkání ve větvích'
      }),
      item('/images/portfolio/wildlife-02.jpg', {
        en: 'Small bird among bright leaves',
        ka: 'პატარა ფრინველი ფოთლებში',
        cs: 'Malý pták mezi listy'
      }, {
        en: 'Color, texture, and the quiet rhythm of habitat',
        ka: 'ფერი, ტექსტურა და ჰაბიტატის მშვიდი რიტმი',
        cs: 'Barva, textura a tichý rytmus prostředí'
      }),
      item('/images/portfolio/wildlife-03.jpg', {
        en: 'White bird gliding above still water',
        ka: 'თეთრი ფრინველი მშვიდ წყალზე დაფრინავს',
        cs: 'Bílý pták klouzající nad klidnou hladinou'
      }, {
        en: 'Minimal movement held inside a quiet frame',
        ka: 'მინიმალური მოძრაობა, რომელიც მშვიდ კადრშია ჩარჩოებული',
        cs: 'Minimální pohyb zachycený v tichém záběru'
      }),
      item('/images/portfolio/wildlife-04.jpg', {
        en: 'Three deer crossing an open field',
        ka: 'სამი ირემი ღია ველზე',
        cs: 'Tři srny přebíhající přes otevřené pole'
      }, {
        en: 'Distance, space, and instinct in one horizon line',
        ka: 'დისტანცია, სივრცე და ინსტინქტი ერთ ჰორიზონტში',
        cs: 'Odstup, prostor a instinkt v jediné linii horizontu'
      }),
      item('/images/portfolio/wildlife-05.jpg', {
        en: 'A herd of deer gathered in evening light',
        ka: 'ჯოგად შეკრებილი ირმები საღამოს სინათლეში',
        cs: 'Stádo srn v podvečerním světle'
      }, {
        en: 'Soft light across a field alive with presence',
        ka: 'რბილი სინათლე მინდორზე, სადაც ყოფნა იგრძნობა',
        cs: 'Jemné světlo na poli plném živé přítomnosti'
      }),
      item('/images/portfolio/wildlife-06.jpg', {
        en: 'Deer moving across warm autumn grass',
        ka: 'თბილ შემოდგომის ბალახზე მოძრავი ირმები',
        cs: 'Srny pohybující se přes teplou podzimní trávu'
      }, {
        en: 'A wider wildlife scene shaped by rhythm and spacing',
        ka: 'ფართო ველური სცენა, რომელიც რიტმსა და ინტერვალებზეა აგებული',
        cs: 'Širší wildlife scéna postavená na rytmu a rozestupech'
      })
    ]
  },
  {
    slug: 'nature',
    color: 'from-emerald-300/20 via-sage/20 to-sky-300/20',
    title: {
      en: 'Nature',
      ka: 'ბუნება',
      cs: 'Příroda'
    },
    summary: {
      en: 'Landscapes, textures, weather, and stillness shaped into images with calm atmosphere and depth.',
      ka: 'პეიზაჟები, ტექსტურები, ამინდი და სიჩუმე — გადმოცემული მშვიდი ატმოსფეროთი და სიღრმით.',
      cs: 'Krajiny, textury, počasí a ticho přetavené do obrazů s klidnou atmosférou a hloubkou.'
    },
    cover: item('/images/portfolio/nature-cover.jpg', {
      en: 'Nature gallery cover with wide landscape',
      ka: 'ბუნების გალერიის ყდა ფართო პეიზაჟით',
      cs: 'Titulní snímek galerie přírody se širokou krajinou'
    }, {
      en: 'Open landscape with layered light',
      ka: 'სინათლის შრეებით აწყობილი ღია პეიზაჟი',
      cs: 'Otevřená krajina s vrstvami světla'
    }),
    images: [
      item('/images/portfolio/nature-01.jpg', {
        en: 'Golden fields and houses in landscape',
        ka: 'ოქროსფერი მინდვრები და სახლები პეიზაჟში',
        cs: 'Zlatá pole a domy v krajině'
      }, {
        en: 'Warm countryside geometry at a distance',
        ka: 'თბილი სოფლის გეომეტრია დისტანციიდან',
        cs: 'Teplá geometrie venkova z odstupu'
      }),
      item('/images/portfolio/nature-02.jpg', {
        en: 'Autumn landscape with dense trees',
        ka: 'შემოდგომის პეიზაჟი ხშირი ხეებით',
        cs: 'Podzimní krajina s hustými stromy'
      }, {
        en: 'A tapestry of color across the hills',
        ka: 'ბორცვებზე გადაჭიმული ფერების ქსოვილი',
        cs: 'Barevná tapisérie rozprostřená po kopcích'
      }),
      item('/images/portfolio/nature-03.jpg', {
        en: 'Mushroom in forest floor close-up',
        ka: 'ტყის ნიადაგზე სოკოს ახლო კადრი',
        cs: 'Detail houby na lesní půdě'
      }, {
        en: 'Organic detail and texture close to the ground',
        ka: 'ორგანული დეტალი და ტექსტურა მიწასთან ახლოს',
        cs: 'Organický detail a textura těsně nad zemí'
      })
    ]
  },
  {
    slug: 'street',
    color: 'from-neutral-300/20 via-slate-300/20 to-zinc-200/15',
    title: {
      en: 'Street Photography',
      ka: 'ქუჩის ფოტოგრაფია',
      cs: 'Street fotografie'
    },
    summary: {
      en: 'Urban rhythm, architecture, movement, and candid moments — curated across monochrome frames and atmospheric city scenes.',
      ka: 'ქალაქის რიტმი, არქიტექტურა, მოძრაობა და დაუგეგმავი მომენტები — მონოქრომულ და ატმოსფერულ ქალაქის კადრებში შერჩეული.',
      cs: 'Městský rytmus, architektura, pohyb a neinscenované momenty — vybrané napříč monochromatickými záběry i atmosférickými scénami města.'
    },
    cover: item('/images/portfolio/street-cover.jpg', {
      en: 'Street photography cover with narrow old-town alley',
      ka: 'ქუჩის ფოტოგრაფიის ყდა ძველი ქალაქის ვიწრო ქუჩით',
      cs: 'Titulní snímek street galerie s úzkou uličkou starého města'
    }, {
      en: 'A cinematic passage through the city',
      ka: 'კინემატოგრაფიული გასასვლელი ქალაქის შუაგულში',
      cs: 'Filmový průchod městem'
    }),
    images: [
      item('/images/portfolio/street-01.jpg', {
        en: 'Cyclist riding through a rainy street',
        ka: 'წვიმიან ქუჩაში მოძრავი ველოსიპედისტი',
        cs: 'Cyklista projíždějící deštivou ulicí'
      }, {
        en: 'A candid urban frame built on motion and focus',
        ka: 'ურბანული დაუგეგმავი კადრი, რომელიც მოძრაობასა და ფოკუსზე დგას',
        cs: 'Neinscenovaný městský záběr postavený na pohybu a soustředění'
      }),
      item('/images/portfolio/street-02.jpg', {
        en: 'Family waving from a classic car',
        ka: 'ოჯახი კლასიკური მანქანიდან ხელს გვიქნევს',
        cs: 'Rodina mávající z klasického vozu'
      }, {
        en: 'A joyful split-second moment inside the street flow',
        ka: 'სიხარულით სავსე წამიერი მომენტი ქუჩის ნაკადში',
        cs: 'Radostný okamžik zachycený v proudu ulice'
      }),
      item('/images/portfolio/street-03.jpg', {
        en: 'Long metro escalator in monochrome',
        ka: 'გრძელი მეტროს ესკალატორი მონოქრომში',
        cs: 'Dlouhý eskalátor metra v monochromu'
      }, {
        en: 'Lines, repetition, and the architecture of transit',
        ka: 'ხაზები, გამეორება და ტრანზიტის არქიტექტურა',
        cs: 'Linie, opakování a architektura pohybu'
      }),
      item('/images/portfolio/street-04.jpg', {
        en: 'Modern glass architecture in black and white',
        ka: 'თანამედროვე მინის არქიტექტურა შავ-თეთრში',
        cs: 'Moderní skleněná architektura v černobílém podání'
      }, {
        en: 'Urban geometry reduced to light and structure',
        ka: 'ურბანული გეომეტრია, რომელიც სინათლემ და სტრუქტურამ შეკრა',
        cs: 'Městská geometrie redukovaná na světlo a strukturu'
      }),
      item('/images/portfolio/street-05.jpg', {
        en: 'Riverside cityscape under dramatic clouds',
        ka: 'მდინარისპირა ქალაქის ხედი დრამატული ცის ქვეშ',
        cs: 'Městské nábřeží pod dramatickou oblohou'
      }, {
        en: 'Atmosphere, architecture, and weather in balance',
        ka: 'ატმოსფერო, არქიტექტურა და ამინდი ერთ ბალანსში',
        cs: 'Atmosféra, architektura a počasí v rovnováze'
      }),
      item('/images/portfolio/street-06.jpg', {
        en: 'Classic limousine on cobblestone street',
        ka: 'კლასიკური ლიმუზინი ქვაფენილ ქუჩაზე',
        cs: 'Klasická limuzína na dlážděné ulici'
      }, {
        en: 'A strong street frame built on form, chrome, and era',
        ka: 'ძლიერი ქუჩის კადრი, აგებული ფორმაზე, ქრომზე და ეპოქის შეგრძნებაზე',
        cs: 'Silný street záběr postavený na tvaru, chromu a atmosféře doby'
      })
    ]
  },
  {
    slug: 'portraits',
    color: 'from-rose-300/20 via-violet-300/20 to-sand/20',
    title: {
      en: 'Portraits',
      ka: 'პორტრეტები',
      cs: 'Portréty'
    },
    summary: {
      en: 'Portraits shaped by natural light, character, and atmosphere — from intimate close-ups to environmental frames that keep the person connected to place.',
      ka: 'პორტრეტები, რომლებსაც ბუნებრივი სინათლე, ხასიათი და ატმოსფერო აყალიბებს — ახლო ინტიმური კადრებიდან გარემოსთან შერწყმულ პორტრეტებამდე.',
      cs: 'Portréty formované přirozeným světlem, charakterem a atmosférou — od intimních detailů po záběry, které člověka propojují s místem.'
    },
    cover: item('/images/portfolio/portraits-cover.jpg', {
      en: 'Portrait gallery cover with young woman against city background',
      ka: 'პორტრეტების გალერიის ყდა ქალაქის ფონზე ახალგაზრდა ქალით',
      cs: 'Titulní snímek portrétní galerie s mladou ženou na pozadí města'
    }, {
      en: 'A soft portrait with cinematic city depth',
      ka: 'რბილი პორტრეტი კინემატოგრაფიული ქალაქის სიღრმით',
      cs: 'Jemný portrét s filmovou hloubkou města'
    }),
    images: [
      item('/images/portfolio/portraits-01.jpg', {
        en: 'Portrait of a young man in park light',
        ka: 'ახალგაზრდა კაცის პორტრეტი პარკის სინათლეში',
        cs: 'Portrét mladého muže v parkovém světle'
      }, {
        en: 'Natural expression and direct presence',
        ka: 'ბუნებრივი გამომეტყველება და პირდაპირი ყოფნა',
        cs: 'Přirozený výraz a přímá přítomnost'
      }),
      item('/images/portfolio/portraits-02.jpg', {
        en: 'Portrait of a man in stone alley',
        ka: 'კაცის პორტრეტი ქვის ქუჩაზე',
        cs: 'Portrét muže v kamenné uličce'
      }, {
        en: 'Calm character framed by texture and space',
        ka: 'მშვიდი ხასიათი ტექსტურითა და სივრცით ჩარჩოებული',
        cs: 'Klidný charakter orámovaný texturou a prostorem'
      }),
      item('/images/portfolio/portraits-03.jpg', {
        en: 'Child portrait outdoors on blanket',
        ka: 'ბავშვის პორტრეტი ღია სივრცეში პლედზე',
        cs: 'Dětský portrét venku na dece'
      }, {
        en: 'Warm family feeling in a simple outdoor frame',
        ka: 'თბილი ოჯახური შეგრძნება მარტივ ღია კადრში',
        cs: 'Hřejivý rodinný pocit v jednoduchém venkovním záběru'
      }),
      item('/images/portfolio/portraits-04.jpg', {
        en: 'Environmental portrait at city viewpoint',
        ka: 'გარემოსთან შერწყმული პორტრეტი ქალაქის ხედთან',
        cs: 'Environmentální portrét na městské vyhlídce'
      }, {
        en: 'An urban portrait built on mood and posture',
        ka: 'ურბანული პორტრეტი, რომელიც განწყობაზე და პოზაზე დგას',
        cs: 'Městský portrét postavený na náladě a postoji'
      }),
      item('/images/portfolio/portraits-05.jpg', {
        en: 'Portrait with city skyline and railing',
        ka: 'პორტრეტი ქალაქის ჰორიზონტითა და მოაჯირით',
        cs: 'Portrét s městskou linií a zábradlím'
      }, {
        en: 'Distance, softness, and a cinematic sense of place',
        ka: 'დისტანცია, რბილი ტონი და კინემატოგრაფიული სივრცის შეგრძნება',
        cs: 'Odstup, jemnost a filmový pocit místa'
      })
    ]
  },
  {
    slug: 'commercial',
    color: 'from-cyan-300/20 via-indigo-300/20 to-sand/20',
    title: {
      en: 'Commercial & Product',
      ka: 'კომერციული და პროდუქტის ფოტოები',
      cs: 'Komerční a produktová fotografie'
    },
    summary: {
      en: 'Brand, product, and interior imagery for small businesses, boutique spaces, and editorial presentation — warm, polished, and intentionally styled.',
      ka: 'ბრენდული, პროდუქტისა და ინტერიერის ვიზუალი მცირე ბიზნესებისთვის, ბუტიკური სივრცეებისთვის და სარედაქციო პრეზენტაციისთვის — თბილი, გაპრიალებული და გააზრებულად დადგმული.',
      cs: 'Brandové, produktové a interiérové snímky pro malé podniky, butikové prostory a editoriální prezentaci — teplé, uhlazené a záměrně stylizované.'
    },
    cover: item('/images/portfolio/commercial-cover.jpg', {
      en: 'Commercial gallery cover with boutique tea shop exterior',
      ka: 'კომერციული გალერიის ყდა ჩაის ბუტიკის ექსტერიერით',
      cs: 'Titulní snímek komerční galerie s exteriérem čajového butiku'
    }, {
      en: 'A storefront image that introduces the brand atmosphere',
      ka: 'ვიტრინის კადრი, რომელიც ბრენდის ატმოსფეროს აცნობს მაყურებელს',
      cs: 'Výloha, která představuje atmosféru značky'
    }),
    images: [
      item('/images/portfolio/commercial-01.jpg', {
        en: 'Window display with cup and product styling',
        ka: 'ვიტრინის დისპლეი ფინჯნითა და პროდუქტის განლაგებით',
        cs: 'Výloha se šálkem a produktovým stylingem'
      }, {
        en: 'A styled scene that works for hospitality branding',
        ka: 'დადგმული სცენა, რომელიც hospitality ბრენდინგს კარგად ერგება',
        cs: 'Stylizovaná scéna vhodná pro hospitality branding'
      }),
      item('/images/portfolio/commercial-02.jpg', {
        en: 'Golden cup product close-up',
        ka: 'ოქროს ფინჯნის პროდუქტის ახლო კადრი',
        cs: 'Detail produktu se zlatým šálkem'
      }, {
        en: 'A product detail built on warmth and reflection',
        ka: 'პროდუქტის დეტალი, რომელიც სითბოსა და ანარეკლზეა აგებული',
        cs: 'Produktový detail postavený na teple a odrazu'
      }),
      item('/images/portfolio/commercial-03.jpg', {
        en: 'Decorative cups arranged in display',
        ka: 'დეკორატიული ფინჯნები დისპლეიზე',
        cs: 'Dekorativní šálky naaranžované v prezentaci'
      }, {
        en: 'Merchandise presentation with clean visual rhythm',
        ka: 'პროდუქციის პრეზენტაცია სუფთა ვიზუალური რიტმით',
        cs: 'Prezentace zboží s čistým vizuálním rytmem'
      }),
      item('/images/portfolio/commercial-04.jpg', {
        en: 'Glass jars and shelves in boutique interior',
        ka: 'მინის ქილები და თაროები ბუტიკის ინტერიერში',
        cs: 'Skleněné nádoby a police v interiéru butiku'
      }, {
        en: 'Interior storytelling with texture and brand tone',
        ka: 'ინტერიერის თხრობა ტექსტურითა და ბრენდული ტონით',
        cs: 'Interiérové vyprávění skrze texturu a tón značky'
      }),
      item('/images/portfolio/commercial-05.jpg', {
        en: 'Packaged herbal product on counter',
        ka: 'შეფუთული ბალახეული პროდუქტი დახლზე',
        cs: 'Balený bylinný produkt na pultu'
      }, {
        en: 'A simple editorial frame for artisan packaging',
        ka: 'არტიზანული შეფუთვის მარტივი სარედაქციო კადრი',
        cs: 'Jednoduchý editoriální záběr pro řemeslné balení'
      }),
      item('/images/portfolio/commercial-06.jpg', {
        en: 'Branded boxes arranged in warm light',
        ka: 'ბრენდული ყუთები თბილ სინათლეში',
        cs: 'Krabice značky nasvícené teplým světlem'
      }, {
        en: 'Packaging detail with strong shelf impact',
        ka: 'შეფუთვის დეტალი, რომელსაც თაროზე ძლიერი ეფექტი აქვს',
        cs: 'Detail balení se silným efektem na polici'
      })
    ]
  }
];

export function getCategoryBySlug(slug: string) {
  return portfolioCategories.find((category) => category.slug === slug);
}
