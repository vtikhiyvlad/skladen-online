"use client";

import { useMemo, useState } from "react";

type Product = { id: number; name: string; category: string; price: number; detail?: string; image?: string; badge?: string };
const photos = {
  borodino: "https://static.tildacdn.com/tila6563-3965-4135-b061-643461366135/Borodinsky_coriander.webp",
  seeds: "https://static.tildacdn.com/tila3537-3730-4335-b265-636430336136/Borodinsky_sunflower.webp",
  buckwheat: "https://static.tildacdn.com/tild3032-6661-4136-a136-303732623539/_IVN1576-Edit3.png",
  rustic: "https://static.tildacdn.com/tild3263-3331-4561-b038-366362383330/_IVN3472-Edit3.png",
  country: "https://static.tildacdn.com/tild3664-6131-4463-b237-383530343762/__500.png",
  rye: "https://static.tildacdn.com/tild6334-6161-4733-b738-323237303130/_IVN3447-Edit3.png",
  onion: "https://static.tildacdn.com/tild6166-3663-4164-b765-383266643763/_IVN3438-Edit3.png",
  wheat: "https://static.tildacdn.com/tild3635-3464-4131-b238-663539633733/_IVN1552-Edit3.png",
  pumpkin: "https://static.tildacdn.com/tild6538-6462-4161-b461-666662643362/_IVN1310-Edit3.png",
  baguette: "https://static.tildacdn.com/tila3461-6365-4832-b934-316363333739/__750.jpg",
  gift: "https://static.tildacdn.com/tild3733-3766-4133-b661-363637323763/_IVN3433-Edit3.png",
  focaccia: "https://static.tildacdn.com/tild6435-3037-4831-b133-376430376261/_IVN1284-Edit3.png",
  chips: "https://static.tildacdn.com/tild6461-6162-4464-a636-353239303866/_GFX4137-Edit3.png",
  pastry: "https://static.tildacdn.com/tild3734-3163-4766-a532-346664346430/_GFX4226-Edit3.png"
};
const products: Product[] = [
  {id:1,name:"Бри и абрикос",category:"Складни",price:220,detail:"Складень с сыром бри и абрикосом",badge:"Авторский"},
  {id:2,name:"Шевр и мёд чили",category:"Складни",price:280,detail:"Сыр шевр, мёд и лёгкая острота"},
  {id:3,name:"Шевр и инжир",category:"Складни",price:300,detail:"Сыр шевр и инжир"},
  {id:4,name:"Мёд и семена",category:"Складни",price:200,detail:"Мёд и семена"},
  {id:5,name:"Шоколад и соль",category:"Складни",price:220,detail:"Шоколад с выразительной солёной нотой"},
  {id:6,name:"Риет из лосося",category:"Складни",price:250,detail:"Нежный риет из лосося"},
  {id:7,name:"Масло и шнитт",category:"Складни",price:180,detail:"Сливочное масло и шнитт-лук"},
  {id:8,name:"Арахис и малина",category:"Складни",price:180,detail:"Арахис и малина"},
  {id:9,name:"Красная икра",category:"Складни",price:900,detail:"Складень с красной икрой",badge:"Особенный"},
  {id:10,name:"Хлеб Бородинский с тимьяном",category:"Хлеб",price:480,detail:"900 г · ароматный бородинский хлеб",image:photos.borodino},
  {id:11,name:"Хлеб Бородинский с семечками",category:"Хлеб",price:550,detail:"950 г · с семенами подсолнечника",image:photos.seeds},
  {id:12,name:"Хлеб Гречневый",category:"Хлеб",price:500,detail:"900 г",image:photos.buckwheat},
  {id:13,name:"Хлеб Деревенский",category:"Хлеб",price:550,detail:"900 г",image:photos.rustic,badge:"Специальная цена"},
  {id:14,name:"Хлеб Сельский",category:"Хлеб",price:400,detail:"720 г",image:photos.country},
  {id:15,name:"Хлеб Ржаной",category:"Хлеб",price:500,detail:"720 г",image:photos.rye},
  {id:16,name:"Хлеб Луковый",category:"Хлеб",price:480,detail:"720 г",image:photos.onion},
  {id:17,name:"Хлеб Пшеничный",category:"Хлеб",price:420,detail:"720 г",image:photos.wheat},
  {id:18,name:"Хлеб Тыквенный",category:"Хлеб",price:500,detail:"930 г",image:photos.pumpkin},
  {id:19,name:"Багет",category:"Хлеб",price:280,detail:"200 г",image:photos.baguette},
  {id:20,name:"Барский гостинец",category:"Хлеб",price:750,detail:"Подарочный хлеб",image:photos.gift},
  {id:21,name:"Свадебный каравай",category:"Хлеб",price:1500,detail:"От 1 до 5 кг · цена от 1 500 ₽",badge:"На заказ"},
  {id:22,name:"Фокачча",category:"Хлеб",price:450,detail:"2 000 г",image:photos.focaccia},
  {id:23,name:"Чипсы с розмарином",category:"Хлеб",price:200,detail:"100 г",image:photos.chips},
  {id:24,name:"Чипсы чесночные",category:"Хлеб",price:200,detail:"100 г"},
  {id:25,name:"Круассан",category:"Слойки",price:220,detail:"75–80 г"},
  {id:26,name:"Круассан миндальный",category:"Слойки",price:280,detail:"130–135 г"},
  {id:27,name:"Круассан шоколадный",category:"Слойки",price:420,detail:"120 г"},
  {id:28,name:"Круассан пепперони",category:"Слойки",price:420,detail:"150 г"},
  {id:29,name:"Круассан ветчина и сыр",category:"Слойки",price:400,detail:"120 г"},
  {id:30,name:"Улитка с карамелью и арахисом",category:"Слойки",price:220,detail:"90 г"},
  {id:31,name:"Улитка с изюмом",category:"Слойки",price:180,detail:"90 г"},
  {id:32,name:"Лукошко «Сезонная ягода»",category:"Слойки",price:480,detail:"140 г"},
  {id:33,name:"Лукошко «Тропические фрукты»",category:"Слойки",price:480,detail:"140 г"},
  {id:34,name:"Лукошко «Джем»",category:"Слойки",price:480,detail:"140 г"},
  {id:35,name:"Лукошко «Клубника»",category:"Слойки",price:480,detail:"140 г"},
  {id:36,name:"Пирожок с вишней",category:"Сдоба",price:220,detail:"95–100 г"},
  {id:37,name:"Пирожок с капустой",category:"Сдоба",price:100,detail:"95–100 г"},
  {id:38,name:"Пирожок с картошкой",category:"Сдоба",price:100,detail:"95–100 г"},
  {id:39,name:"Пирожок с мясом",category:"Сдоба",price:150,detail:"95–100 г",badge:"Специальная цена"},
  {id:40,name:"Пирожок с яблоком",category:"Сдоба",price:200,detail:"95–100 г"},
  {id:41,name:"Рулет с маком",category:"Сдоба",price:250,detail:"95–100 г"},
  {id:42,name:"Булочка с корицей",category:"Сдоба",price:220,detail:"95–100 г"},
  {id:43,name:"Сосиска в тесте",category:"Сдоба",price:280,detail:"130 г"},
  {id:44,name:"Трубочки со сгущёнкой",category:"Сдоба",price:180,detail:"90 г"},
  {id:45,name:"Сочник творожный",category:"Сдоба",price:150,detail:"100 г"},
  {id:46,name:"Баскский чизкейк",category:"Кондитерка",price:400,detail:"Нежный чизкейк"},
  {id:47,name:"Грильяж",category:"Кондитерка",price:300,detail:"Ореховая сладость"},
  {id:48,name:"Ракушка с клубникой",category:"Кондитерка",price:150,detail:"С клубничной начинкой"},
  {id:49,name:"Ягодник с малиной",category:"Кондитерка",price:350,detail:"Ягодная выпечка с малиной"},
  {id:50,name:"Печенье шоколадное",category:"Печенье",price:200,detail:"80 г"},
  {id:51,name:"Печенье с орехами и клюквой",category:"Печенье",price:200,detail:"80 г"},
  {id:52,name:"Кольцо арахисовое",category:"Печенье",price:150,detail:"100 г"}
];
const categories = ["Все","Складни","Хлеб","Слойки","Сдоба","Кондитерка","Печенье"];
const money = (n:number) => new Intl.NumberFormat("ru-RU").format(n) + " ₽";

export default function Home() {
  const [category,setCategory] = useState("Все");
  const [query,setQuery] = useState("");
  const [cart,setCart] = useState<Record<number,number>>({});
  const [cartOpen,setCartOpen] = useState(false);
  const [checkout,setCheckout] = useState(false);
  const [sent,setSent] = useState(false);
  const filtered = useMemo(() => products.filter(p => (category==="Все" || p.category===category) && p.name.toLowerCase().includes(query.toLowerCase())),[category,query]);
  const cartItems = products.filter(p => cart[p.id]);
  const count = Object.values(cart).reduce((a,b)=>a+b,0);
  const total = cartItems.reduce((sum,p)=>sum+p.price*cart[p.id],0);
  const add = (id:number) => setCart(s=>({...s,[id]:(s[id]||0)+1}));
  const change = (id:number,delta:number) => setCart(s=>{const next={...s,[id]:(s[id]||0)+delta};if(next[id]<=0)delete next[id];return next;});

  return <main>
    <div className="announcement">ПЕКАРНЯ «СКЛАДЕНЬ» <span>ХЛЕБ ЕСТЬ ЖИЗНЬ</span><a href="#order-info">УСЛОВИЯ ЗАКАЗА ↗</a></div>
    <header className="site-header">
      <a className="brand" href="#" aria-label="Складень — на главную"><span className="brand-lockup"><svg className="brand-emblem" viewBox="0 0 180 72" aria-hidden="true"><defs><pattern id="crumb" width="13" height="11" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.7" fill="currentColor"/><circle cx="9" cy="7" r="1.1" fill="currentColor"/><path d="M5 10l2-2" stroke="currentColor" strokeWidth="1"/></pattern></defs><path d="M8 58C15 26 48 5 89 5s75 21 83 53H8Z" fill="url(#crumb)" stroke="currentColor" strokeWidth="2"/><path d="M36 49c6-17 16-25 31-31M76 48c7-21 17-31 31-38M117 49c7-18 17-27 31-32" fill="none" stroke="var(--paper)" strokeWidth="8" strokeLinecap="round"/><path d="M5 62Q90 69 175 62L168 70H12Z" fill="currentColor"/></svg><b className="brand-name">СКЛАДЕНЬ</b><small>ПЕКАРНЯ + ВКУСЫ</small></span></a>
      <nav><a href="#catalog">Каталог</a><a href="#about">О пекарне</a><a href="#business">Для компаний</a><a href="#contacts">Контакты</a></nav>
      <button className="header-cart" onClick={()=>setCartOpen(true)}>Корзина <span>{count}</span></button>
    </header>

    <section className="hero">
      <div className="hero-copy">
        <p className="kicker"><i/> ПЕКАРНЯ · ХЛЕБ · ВЫПЕЧКА</p>
        <h1>Не складываем хлеб.<br/><em>Складываем вкус.</em></h1>
        <p className="hero-lead">ПЕКАРНЯ + ВКУСЫ. Фирменные складни, хлеб, выпечка и кондитерские изделия — каждый день с уважением к ремеслу.</p>
        <div className="hero-actions"><a className="button-dark" href="#catalog">Смотреть каталог <span>↗</span></a><a className="text-link" href="#about">Познакомиться с нами</a></div>
        <div className="hero-note"><span>01 / 06</span><span>СДЕЛАНО С УВАЖЕНИЕМ К РЕМЕСЛУ</span></div>
      </div>
      <div className="hero-photo">
        <img src={photos.borodino} alt="Бородинский хлеб пекарни Складень"/>
        <div className="photo-stamp"><span>ХЛЕБ</span><b>ЕСТЬ<br/>ЖИЗНЬ</b><i>✳</i></div>
        <div className="photo-caption">СВЕЖАЯ ВЫПЕЧКА<br/>КАЖДЫЙ ДЕНЬ</div>
      </div>
      <div className="hero-bottom"><span>МОСКВА · КРАСНОПРЕСНЕНСКАЯ НАБЕРЕЖНАЯ, 14</span><span>ПРОКРУТИТЕ, ЧТОБЫ ПОЗНАКОМИТЬСЯ ↓</span></div>
    </section>

    <section className="intro-band" id="about">
      <div className="section-index">01 — ФИЛОСОФИЯ</div>
      <div><p className="kicker">НАШ ПОДХОД</p><h2>Вкус складывается<br/>из <em>деталей.</em></h2></div>
      <div className="intro-text"><p>Мы верим, что хороший хлеб не нуждается в лишних словах. Важны тесто, время, ингредиенты и руки, которые знают своё дело.</p><p>А ещё — неожиданные сочетания. Именно поэтому у нас есть складни: маленькие гастрономические истории на каждый день.</p><a href="#catalog" className="under-link">Найти своё сочетание ↗</a></div>
    </section>

    <section className="catalog-section" id="catalog">
      <div className="catalog-heading"><div><p className="kicker">02 — ВЫБИРАЙТЕ СВОЁ</p><h2>Витрина <em>«Складня»</em></h2></div><p>52 позиции в шести разделах.<br/>Выберите любимое или откройте новое.</p></div>
      <div className="catalog-tools"><div className="category-list">{categories.map(c=><button key={c} className={category===c?"selected":""} onClick={()=>setCategory(c)}>{c}</button>)}</div><label className="search-box"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Найти в каталоге"/></label></div>
      <div className="result-line"><span>{category==="Все"?"ВСЯ ВИТРИНА":category.toUpperCase()}</span><span>{filtered.length} ПОЗИЦИЙ</span></div>
      <div className="product-grid">{filtered.map((p,i)=><article className="product-card" key={p.id}>
        <div className={"product-visual "+(p.image?"photo":"plain-"+(p.id%5))}>
          {p.image ? <img src={p.image} alt={p.name}/> : <div className="visual-type"><span>СКЛАДЕНЬ</span><b>{p.category==="Складни"?"ВКУС":p.category==="Слойки"?"СЛОЙКА":p.category==="Сдоба"?"ТЕПЛО":p.category==="Кондитерка"?"СЛАДКО":"К ЧАЮ"}</b><i>✳</i></div>}
          {p.badge && <span className="product-badge">{p.badge}</span>}
          <span className="product-number">{String(p.id).padStart(2,"0")}</span>
        </div>
        <div className="product-meta"><span>{p.category.toUpperCase()}</span><span>{p.detail?.split(" · ")[0]||"РУЧНАЯ РАБОТА"}</span></div>
        <h3>{p.name}</h3><div className="product-bottom"><b>{p.id===21?"от ":""}{money(p.price)}</b><button onClick={()=>add(p.id)} aria-label={"Добавить "+p.name}>В КОРЗИНУ <span>+</span></button></div>
      </article>)}</div>
      {filtered.length===0&&<div className="empty-state">Ничего не нашлось. Попробуйте изменить запрос.</div>}
      <p className="catalog-footnote">Ассортимент и цены показаны по действующей онлайн-витрине. Наличие и возможность изготовления к выбранной дате подтверждаются при оформлении заказа.</p>
    </section>

    <section className="order-strip" id="order-info">
      <div className="section-index">03 — КАК ЗАКАЗАТЬ</div><div><p className="kicker">ВСЁ ПРОСТО</p><h2>Планируйте заранее.<br/><em>Мы всё подготовим.</em></h2></div>
      <div className="order-rules"><div><b>3 000 ₽</b><span>минимальная сумма онлайн-заказа с самовывозом</span></div><div><b>7 000 ₽</b><span>минимальная сумма заказа с доставкой</span></div><div><b>3 дня</b><span>минимальный срок оформления до даты отгрузки</span></div><p>Бесплатная доставка в пределах МКАД.</p><a href="#catalog" className="button-light">Собрать заказ ↗</a></div>
    </section>

    <section className="business-section" id="business">
      <div className="business-photo"><img src={photos.focaccia} alt="Выпечка пекарни Складень"/><span>ДЛЯ КОМАНД И СОБЫТИЙ</span></div>
      <div className="business-copy"><p className="kicker">04 — СОТРУДНИЧЕСТВО</p><h2>Вкусные решения<br/><em>для больших задач.</em></h2><p>Комплексное питание, заказы для компаний и мероприятия. Расскажите, что вам нужно — обсудим формат и подготовим предложение.</p><a className="button-dark" href="mailto:zakaz@складень.рф?subject=Запрос%20по%20комплексному%20питанию">Обсудить заказ <span>↗</span></a><a className="under-link" href="https://skladen.ru/obed" target="_blank" rel="noreferrer">Комплексное питание на действующем сайте ↗</a></div>
    </section>

    <footer id="contacts">
      <div className="footer-top"><div><a className="brand footer-brand" href="#"><span><b className="brand-name">СКЛАДЕНЬ</b><small>ПЕКАРНЯ · МОСКВА</small></span></a><h2>Хлеб есть <em>жизнь.</em></h2></div><div className="footer-contact"><p className="kicker">БУДЕМ НА СВЯЗИ</p><a href="tel:+79969167070">+7 (996) 916-70-70</a><a href="mailto:zakaz@складень.рф">zakaz@складень.рф</a><a href="mailto:info@складень.рф">info@складень.рф</a></div><div className="footer-contact"><p className="kicker">ЖДЁМ В ГОСТИ</p><p>Москва, Краснопресненская наб., 14<br/>НЦ «Россия», Гастрономические Ряды</p><p>Вт–Вс · 10:00–20:00</p><a href="https://yandex.ru/maps/?text=Москва%2C%20Краснопресненская%20набережная%2C%2014" target="_blank" rel="noreferrer">Построить маршрут ↗</a></div></div>
      <div className="footer-bottom"><span>© СКЛАДЕНЬ · ООО «ЗВЕЗДА»</span><a href="https://skladen.ru/order" target="_blank" rel="noreferrer">Действующий сайт ↗</a><span>ПЕКАРНЯ + ВКУСЫ</span></div>
    </footer>

    {count>0&&<button className="floating-cart" onClick={()=>setCartOpen(true)}><span>Корзина · {count}</span><b>{money(total)}</b><i>↗</i></button>}
    {cartOpen&&<div className="overlay" onClick={()=>setCartOpen(false)}><aside className="cart-panel" onClick={e=>e.stopPropagation()}><div className="panel-head"><div><p className="kicker">ВАШ ВЫБОР</p><h2>Корзина <em>({count})</em></h2></div><button className="close-button" onClick={()=>setCartOpen(false)}>×</button></div>{cartItems.length===0?<p className="empty-cart">Пока здесь пусто. Самое время выбрать что-нибудь вкусное.</p>:<><div className="cart-lines">{cartItems.map(p=><div className="cart-line" key={p.id}><div><b>{p.name}</b><span>{money(p.price)} / шт.</span></div><div className="quantity"><button onClick={()=>change(p.id,-1)}>−</button><b>{cart[p.id]}</b><button onClick={()=>change(p.id,1)}>+</button></div><strong>{money(p.price*cart[p.id])}</strong></div>)}</div><div className="cart-total"><span>Итого</span><b>{money(total)}</b></div><p className="demo-note">Онлайн-заказ: от 3 000 ₽ с самовывозом или от 7 000 ₽ с доставкой. Оформление минимум за 3 дня.</p><button className="button-dark checkout-button" onClick={()=>{setCartOpen(false);setCheckout(true);setSent(false)}}>Перейти к оформлению ↗</button><p className="demo-note">Демонстрационный режим: отправка заказа пока не подключена.</p></>}</aside></div>}
    {checkout&&<div className="overlay" onClick={()=>setCheckout(false)}><section className="checkout-modal" onClick={e=>e.stopPropagation()}><div className="panel-head"><div><p className="kicker">ПОСЛЕДНИЙ ШАГ</p><h2>Оформление <em>заказа</em></h2></div><button className="close-button" onClick={()=>setCheckout(false)}>×</button></div>{sent?<div className="success-message"><h3>Макет заказа заполнен</h3><p>Это демонстрация интерфейса для презентации. Заказ не отправлен в пекарню — подключим отправку после согласования.</p><button className="button-dark" onClick={()=>setCheckout(false)}>Понятно</button></div>:<form onSubmit={e=>{e.preventDefault();setSent(true)}}><label>Ваше имя<input required placeholder="Как к вам обращаться"/></label><label>Телефон<input required type="tel" placeholder="+7 ___ ___-__-__"/></label><label>Email<input type="email" placeholder="name@example.com"/></label><label>Способ получения<select defaultValue="Самовывоз"><option>Самовывоз</option><option>Доставка</option></select></label><label>Дата отгрузки<input type="date" required/></label><div className="checkout-summary"><span>{count} товаров</span><b>{money(total)}</b></div><button className="button-dark checkout-button" type="submit">Показать подтверждение ↗</button><p className="demo-note">Демонстрационный интерфейс. Отправка и оплата не подключены.</p></form>}</section></div>}
  </main>;
}
