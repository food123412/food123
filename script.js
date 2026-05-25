const towns = [
  {
    key:'shitan',
    name:'獅潭鄉',
    hero:'assets/book/shitan.jpg',
    heroLocal:'assets/book/shitan.jpg',
    heroCaption:'獅潭鄉｜專題立體書第 6 頁主視覺',
    food:'仙草',
    subtitle:'仙草的處理幾乎都離不開時間。從曬乾到熟成，再到熬煮，每一個步驟都不能快。',
    townIntro:[
      '獅潭位於苗栗山城之中，聚落分散，道路彎曲。走在這裡，步調自然慢下來。',
      '聲音不多，空氣帶著濕氣，很多事情需要時間完成。這裡不是快速變化的地方，而是慢慢累積的地方。',
      '冬天時，山坡上會出現一片淡紫色花海，不張揚，但會被記住。仙草也是這樣留下來的。'
    ],
    ingredientText:[
      '剛採下來的仙草，其實帶著很重的草味。需要經過曝曬、靜置與長時間熬煮，味道才會慢慢沉下來。',
      '仙草為唇形科植物（Mesona chinensis），主要使用莖葉部分。其內含的膠質，在加熱後會慢慢釋放，因此能形成仙草凍特有的口感。',
      '新鮮仙草水分高，不容易保存，因此多會先曬乾處理。乾燥之後，氣味會變得比較溫和，也更適合後續長時間熬煮。',
      '液體在鍋中慢慢變深，最後凝結成可以被記住的 味道。'
    ]
  },
  {
    key:'tongluo',
    name:'銅鑼鄉',
    hero:'assets/book/tongluo.jpg',
    heroLocal:'assets/book/tongluo.jpg',
    heroCaption:'銅鑼鄉｜專題立體書第 12 頁主視覺',
    food:'杭菊',
    subtitle:'這些花不會一次用完。它們被收起來，需要的時候再拿出來，用熱水沖開，讓味道慢慢散出來。',
    townIntro:[
      '位於苗栗中部的銅鑼鄉，是一座被丘陵與田野包圍的鄉鎮。道路沿著地勢起伏延展，視線時常被山線與農田分開，生活的節奏也跟著季節慢慢推進。',
      '清晨的霧停在低處，水氣還沒散開，四周安靜，只剩風經過時帶起的細微聲音。這裡的變化不快，但會一點一點累積。',
      '每到秋末，九湖台地會被一層白與黃覆蓋。花海在風中起伏，像一場安靜鋪開來的顏色，慢慢往外延伸，把整片土地接住。',
      '杭菊就在這樣的時間裡被看見。不是突然出現，而是經過一整段照料之後，剛好在這幾天，一起開出來。'
    ],
    ingredientText:[
      '杭菊盛開的時間其實不長。花開之後，很快就會被一朵一朵摘下，攤開、曬乾，留下之後日子裡的香氣。',
      '杭菊為菊科植物「菊（Chrysanthemum morifolium）」的栽培品種，主要使用花 部。',
      '銅鑼地區以杭白菊與黃杭菊為主。採收時通常會選在花朵尚未完全展開的時候，此時花形較完整，香氣也較穩定。',
      '採收後需立即乾燥，避免花瓣褐化。水分被慢慢帶走後，味道會留下來，成為之後熱水裡慢慢散開的 氣。'
    ]
  },
  {
    key:'gongguan',
    name:'公館鄉',
    hero:'assets/book/gongguan.jpg',
    heroLocal:'assets/book/gongguan.jpg',
    heroCaption:'公館鄉｜專題立體書第 18 頁主視覺',
    food:'紅棗',
    subtitle:'紅棗常與肉一起燉煮。火不急，時間拉長，味道會慢慢釋放。',
    townIntro:[
      '公館位於苗栗中部，後龍溪穿過聚落，將土地分成一塊一塊可以耕作的區域。',
      '房子與農地靠得很近，很多事情就在同一個空間裡發生。早晨的市場慢慢熱起來，有人整理剛採回來的果實，有人低頭挑選、分類。',
      '聲音不大，但持續存在。這裡的生活，是一件一件事情接起來的。在這樣的地方，有些東西會留下來。不是因為特別顯眼，而是因為一直被使用。',
      '紅棗就在這樣的節奏裡，一年一年被種下、採收。'
    ],
    ingredientText:[
      '紅棗剛成熟時，其實沒有想像中甜。很多味道，是在曬乾之後，才慢慢留下來的。',
      '紅棗為鼠李科棗屬植物（Ziziphus jujuba）的果實。果實成熟時會由綠轉紅，並逐漸累積糖分。',
      '鮮果水分高、口感清脆；乾燥之後，水分減少，甜味會變得更加集中，也更容易保存。',
      '在苗栗，紅棗常被放進湯裡慢慢燉煮。不是為了讓味道變得明顯，而是讓整體慢慢變得比較 溫柔。'
    ]
  },
  {
    key:'nanzhuang',
    name:'南庄鄉',
    hero:'assets/book/nanzhuang.jpg',
    heroLocal:'assets/book/nanzhuang.jpg',
    heroCaption:'南庄鄉｜專題立體書第 24 頁主視覺',
    food:'桂竹筍',
    subtitle:'竹筍多以燉煮或油燜處理，使纖維吸收味道。',
    townIntro:[
      '南庄位於苗栗山區，山勢起伏，竹林沿著坡面層層延展。',
      '走進去之後，視線被切開，只剩下路與林之間的距離。',
      '風進入竹林時會帶出細微聲音，地面鋪著落葉，也長出新的竹筍。',
      '這裡的東西不是同時出現，而是一段一段接續。竹子一直都在，只是被使用的方式改變了。'
    ],
    ingredientText:[
      '竹筍長得很快。很多時候，幾天沒進山裡，它就已經變了樣子。',
      '桂竹筍為禾本科竹類植物「桂竹（Phyllostachys makinoi）」的嫩芽。其生長週期短，從出土到纖維硬化往往只需數日，因此採收時間十分重要。',
      '適當採收的桂竹筍纖維細緻、水分充足，口感脆嫩；若生長過久，纖維便會逐漸木質化，影響食用品質。剝開外殼後，通常需先經過汆燙或長時間加熱，去除苦味與草酸，再進一步燉煮或油燜。',
      '熱氣慢慢進入纖維裡，味道也會跟著 沉下來。'
    ]
  }
];

const photos = [
  ['assets/photography/photo_01.jpg', '攝影紀錄'],
  ['assets/photography/photo_02.jpg', '攝影紀錄'],
  ['assets/photography/photo_03.jpg', '攝影紀錄'],
  ['assets/photography/photo_04.jpg', '攝影紀錄'],
  ['assets/photography/photo_05.jpg', '攝影紀錄'],
  ['assets/photography/photo_06.jpg', '攝影紀錄'],
  ['assets/photography/photo_07.jpg', '攝影紀錄'],
  ['assets/photography/photo_08.jpg', '攝影紀錄'],
  ['assets/photography/photo_09.jpg', '攝影紀錄'],
  ['assets/photography/photo_10.jpg', '攝影紀錄'],
  ['assets/photography/photo_11.jpg', '攝影紀錄'],
  ['assets/photography/photo_12.jpg', '攝影紀錄'],
  ['assets/photography/photo_13.jpg', '攝影紀錄'],
  ['assets/photography/photo_14.jpg', '攝影紀錄'],
  ['assets/photography/photo_15.jpg', '攝影紀錄'],
  ['assets/photography/photo_16.jpg', '攝影紀錄'],
  ['assets/photography/photo_17.jpg', '攝影紀錄']
];

const townContainer = document.querySelector('#townContainer');
towns.forEach((t, idx) => {
  const el = document.createElement('article');
  el.className = `town-section town-${t.key}`;
  el.innerHTML = `
    <div class="town-title">
      <p class="eyebrow">${String(idx+1).padStart(2,'0')} / ${t.food}</p>
      <h2>${t.name}</h2>
      <p>${t.subtitle}</p>
    </div>

    <figure class="town-main-img js-lightbox" data-caption="${t.heroCaption}">
      <img src="${t.hero}" alt="${t.name}主視覺大圖" data-fallback="${t.heroLocal}">
    </figure>

    <div class="town-info">
      <figure class="town-map js-lightbox" data-caption="${t.name}｜地圖位置">
        <img src="assets/maps/${t.key}.png" alt="${t.name}地圖位置圖">
      </figure>
      <div class="text-card">
        <h3>${t.name}介紹</h3>
        ${t.townIntro.map(p => `<p>${p}</p>`).join('')}
      </div>
    </div>

    <div class="ingredient-header">
      <div>
        <p class="eyebrow">Ingredient by Region</p>
        <h3>${t.name}｜${t.food}</h3>
      </div>
    </div>

    <div class="ingredient-layout simple-layout">
      <figure class="ingredient-figure js-lightbox" data-caption="${t.food}｜食材圖像">
        <img src="assets/plant/${t.key}.png" alt="${t.food}食材圖像">
      </figure>
      <div class="ingredient-copy-card">
        <h4>食材介紹</h4>
        ${t.ingredientText.map(p => `<p>${p}</p>`).join('')}
      </div>
    </div>

    <div class="pop-book">
      <figure class="pop-book-figure js-lightbox" data-caption="${t.name}｜立體書食物屋頁">
        <img src="assets/foodtown/${t.key}.jpg" alt="${t.name}立體書食物屋頁">
      </figure>
      <div class="text-card small">
        <h3>立體書頁｜食物屋</h3>
        <p>此頁將食材、料理與地方建築轉化為「食物屋」場景，讓地方特色不只被閱讀，也能被觀看與記住。</p>
        <p>從食材到料理，再到地方意象，這一頁像是把鄉鎮風味折進同一個畫面裡，成為整體專題最具辨識度的視覺段落之一。</p>
      </div>
    </div>
  `;
  townContainer.appendChild(el);
});

const photoGrid = document.querySelector('#photoGrid');
photos.forEach(([src, cap]) => {
  const f = document.createElement('figure');
  f.className = 'js-lightbox';
  f.dataset.caption = cap;
  f.innerHTML = `<img src="${src}" alt="${cap}">`;
  photoGrid.appendChild(f);
});

document.addEventListener('error', e => {
  const img = e.target;
  if (img && img.tagName === 'IMG' && img.dataset.fallback && img.src !== img.dataset.fallback) {
    img.src = img.dataset.fallback;
  }
}, true);

const dialog = document.querySelector('#lightbox');
const boxImg = document.querySelector('#lightboxImg');
const boxCap = document.querySelector('#lightboxCaption');
document.addEventListener('click', e => {
  const target = e.target.closest('.js-lightbox');
  if (!target) return;
  const img = target.tagName === 'IMG' ? target : target.querySelector('img');
  if (!img || !img.src) return;
  boxImg.src = img.src;
  boxCap.textContent = target.dataset.caption || img.alt || '';
  dialog.showModal();
});
document.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
