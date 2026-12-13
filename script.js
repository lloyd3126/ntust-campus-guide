const officialMap = 'https://www.ntust.edu.tw/p/412-1000-102.php?Lang=zh-tw'
const officialBuildings = 'https://www.ntust.edu.tw/p/404-1000-88778.php?Lang=zh-tw'
const officialLibrary = 'https://library.ntust.edu.tw/p/405-1049-110462,c11171.php?Lang=zh-tw'
const ccBy = 'https://creativecommons.org/licenses/by/4.0/'
const ccBySa = 'https://creativecommons.org/licenses/by-sa/4.0/'
const ccBySaTw = 'https://creativecommons.org/licenses/by-sa/3.0/tw/'
const cc0 = 'https://creativecommons.org/publicdomain/zero/1.0/'

const places = [
  {
    id: 'ib',
    code: 'IB',
    mapLabel: '國際大樓',
    name: '國際大樓',
    english: 'International Building',
    category: '國際交流與行政服務',
    intro: '校方配置圖列出研究發展處、國際事務處、環境保護暨安全衛生室、語言中心與教學發展中心等單位，並設有會議及展覽空間。',
    uses: ['研究發展處與國際事務處', '語言中心、教學發展中心及校內行政服務', '國際大樓會議室與展覽空間'],
    photo: 'assets/international-building.jpg',
    photoAlt: '臺科大國際大樓外觀，可見玻璃立面、入口廣場與校園水池',
    photoCaption: '國際大樓外觀',
    photoAuthor: '曾泰明',
    photoLicense: 'CC BY-SA 4.0',
    photoLicenseUrl: ccBySa,
    photoSource: 'https://commons.wikimedia.org/wiki/File:NTUST_IB_building.jpg',
    infoSource: officialBuildings,
    map: { left: 77.5, top: 77, width: 16, height: 20 }
  },
  {
    id: 'e2',
    code: 'E2',
    mapLabel: '工程二館',
    name: '工程二館',
    english: 'Engineering Building 2',
    category: '工程教學與研究',
    intro: '工程二館位於校園中央偏東一帶。校方配置圖文字說明列出化學工程系與營建工程系使用此館。',
    uses: ['化學工程系', '營建工程系'],
    photo: 'assets/engineering-two.jpg',
    photoAlt: '臺科大工程二館與國際大樓相鄰的外觀',
    photoCaption: '工程二館與國際大樓一景',
    photoAuthor: 'ChengXun Wen',
    photoLicense: 'CC0 1.0',
    photoLicenseUrl: cc0,
    photoSource: 'https://commons.wikimedia.org/wiki/File:TaiwanTech_IB_and_E2_building.jpg',
    infoSource: officialBuildings,
    map: { left: 80, top: 53, width: 17, height: 10 }
  },
  {
    id: 't2',
    code: 'T2',
    mapLabel: '第二教學大樓',
    name: '第二教學大樓',
    english: 'Second Teaching Building',
    category: '電資學院教學空間',
    intro: '第二教學大樓是電資學院的教學空間。系所照片記錄了館內中庭，官方配置圖則標示其校園位置。',
    uses: ['電資學院教學空間', '系所教室與中庭空間'],
    photo: 'assets/t2-atrium.jpg',
    photoAlt: '臺科大第二教學大樓中庭，周圍為教學建築與植栽',
    photoCaption: '第二教學大樓中庭',
    photoAuthor: '曾泰明',
    photoLicense: 'CC BY 4.0',
    photoLicenseUrl: ccBy,
    photoSource: 'https://commons.wikimedia.org/wiki/File:曾泰明_國立臺灣科技大學_第二教學大樓中庭.jpg',
    infoSource: officialBuildings,
    map: { left: 80.5, top: 39, width: 15, height: 14 }
  },
  {
    id: 't4',
    code: 'T4',
    mapLabel: '第四教學大樓',
    name: '第四教學大樓',
    english: 'Fourth Teaching Building',
    category: '人文社會與資訊教學',
    intro: '第四教學大樓聚集人文社會與資訊相關教學單位。官方配置圖列出人文社會學院、應用外語系、資訊工程系及師資培育中心等。',
    uses: ['人文社會學院與應用外語系', '資訊工程系', '師資培育中心及數位學習與教育研究所'],
    photo: 'assets/t4-atrium.jpg',
    photoAlt: '臺科大第四教學大樓中庭與視聽館一景',
    photoCaption: '第四教學大樓中庭與視聽館',
    photoAuthor: '曾泰明',
    photoLicense: 'CC BY-SA 4.0',
    photoLicenseUrl: ccBySa,
    photoSource: 'https://commons.wikimedia.org/wiki/File:曾泰明_國立臺灣科技大學_第四教學大樓中庭與視聽館一景.jpg',
    infoSource: officialBuildings,
    map: { left: 34, top: 64, width: 20, height: 10 }
  },
  {
    id: 'library',
    code: '17',
    mapLabel: '圖書館',
    name: '圖書館',
    english: 'Library',
    category: '館藏、閱覽與學習服務',
    intro: '圖書館提供館藏查詢、借閱、活動資訊與空間服務。校方圖書館 APP 亦提供樓層空間、館內導覽及討論空間借用資訊。',
    uses: ['圖書與電子資源查詢及借閱', '閱覽、學習與討論空間', '館內導覽與圖書館服務'],
    photo: 'assets/library.jpg',
    photoAlt: '臺科大圖書館室內書架與閱覽區一景',
    photoCaption: '圖書館室內藏書區',
    photoAuthor: '曾泰明',
    photoLicense: 'CC BY-SA 4.0',
    photoLicenseUrl: ccBySa,
    photoSource: 'https://commons.wikimedia.org/wiki/File:曾泰明_國立臺灣科技大學_圖書館一景.jpg',
    infoSource: officialLibrary,
    map: { left: 52, top: 75, width: 10, height: 14 }
  },
  {
    id: 'tr',
    code: 'TR',
    mapLabel: '研揚大樓',
    name: '研揚大樓',
    english: 'TR Research Building',
    category: '應用科技與跨域研究',
    intro: '研揚大樓配置應用科技學院及多個研究所，涵蓋應用科技、醫學工程、科技管理與專利等領域。',
    uses: ['應用科技學院與應用科技研究所', '醫學工程、科技管理及專利研究所', '應用科技學士學位學程與不分系學士班'],
    photo: 'assets/research-tr.jpg',
    photoAlt: '臺科大研揚大樓外觀，前景可見校園運動場',
    photoCaption: '研揚大樓與操場',
    photoAuthor: '李家宇',
    photoLicense: 'CC BY-SA 3.0 Taiwan',
    photoLicenseUrl: ccBySaTw,
    photoSource: 'https://commons.wikimedia.org/wiki/File:國立台灣科技大學研揚大樓.JPG',
    infoSource: officialBuildings,
    map: { left: 6, top: 74, width: 9, height: 25 }
  },
  {
    id: 'ia',
    code: 'IA',
    mapLabel: '醫揚大樓',
    name: '醫揚大樓',
    english: 'IA Building',
    category: '創新育成與研究支援',
    intro: '醫揚大樓設有研究中心與產學服務單位，官方配置圖列出尖端薄膜材料、AI 遊戲研發、數位發展及創新育成等單位。',
    uses: ['尖端薄膜材料研究中心與數位發展研究中心', '創新育成中心、企業服務中心及智財技轉中心', '物聯網創新中心與資通安全研究與教學中心'],
    photo: 'assets/tr-ia-buildings.jpg',
    photoAlt: '臺科大研揚大樓與 IA 建築外觀',
    photoCaption: '研揚大樓與 IA 大樓一景',
    photoAuthor: '曾泰明',
    photoLicense: 'CC BY-SA 4.0',
    photoLicenseUrl: ccBySa,
    photoSource: 'https://commons.wikimedia.org/wiki/File:曾泰明_國立臺灣科技大學_研揚大樓與醫陽大樓.jpg',
    infoSource: officialBuildings,
    map: { left: 22, top: 29, width: 9, height: 15 }
  },
  {
    id: 'haoyang',
    code: '16',
    mapLabel: '浩揚實驗大樓',
    name: '浩揚實驗大樓',
    english: 'Haoyang Experimental Building',
    category: '產學創新與 3D 列印研究',
    intro: '浩揚實驗大樓位於校園北側。校方配置圖文字說明列出產學創新學院與臺灣高速 3D 列印研究中心。',
    uses: ['產學創新學院', '臺灣高速 3D 列印研究中心'],
    photo: 'assets/haoyang-building.jpg',
    photoAlt: '臺科大浩揚實驗大樓入口與立面，建築入口上方有浩揚實驗大樓字樣',
    photoCaption: '浩揚實驗大樓入口',
    photoAuthor: '曾泰明',
    photoLicense: 'CC BY-SA 4.0',
    photoLicenseUrl: ccBySa,
    photoSource: 'https://commons.wikimedia.org/wiki/File:曾泰明_國立臺灣科技大學_浩揚實驗大樓.jpg',
    infoSource: officialBuildings,
    map: { left: 86, top: 19, width: 11, height: 13 }
  }
]

const hotspots = document.querySelector('#map-hotspots')
const placeList = document.querySelector('#place-list')
const searchInput = document.querySelector('#place-search')
const emptyResults = document.querySelector('#empty-results')
const dialog = document.querySelector('#building-dialog')
const dialogImage = document.querySelector('#dialog-image')
const dialogPhotoCredit = document.querySelector('#dialog-photo-credit')
const dialogKicker = document.querySelector('#dialog-kicker')
const dialogTitle = document.querySelector('#dialog-title')
const dialogDescription = document.querySelector('#dialog-description')
const dialogUses = document.querySelector('#dialog-uses')
const dialogSources = document.querySelector('#dialog-sources')
const photoCreditList = document.querySelector('#photo-credit-list')
let lastTrigger = null

function addExternalLink(container, text, href) {
  const link = document.createElement('a')
  link.href = href
  link.target = '_blank'
  link.rel = 'noreferrer'
  link.textContent = text
  container.append(link)
}

function renderPlaceList(filter = '') {
  const query = filter.trim().toLocaleLowerCase('zh-Hant')
  const filtered = places.filter(place => `${place.name} ${place.english} ${place.code} ${place.category}`.toLocaleLowerCase('zh-Hant').includes(query))
  placeList.replaceChildren()
  emptyResults.hidden = filtered.length > 0

  filtered.forEach(place => {
    const button = document.createElement('button')
    button.className = 'place-list-item'
    button.type = 'button'
    button.dataset.buildingId = place.id
    button.innerHTML = `<span class="place-number">${String(places.indexOf(place) + 1).padStart(2, '0')}</span><span class="place-name"><strong>${place.name}</strong><small>${place.code} · ${place.category}</small></span><span class="place-arrow" aria-hidden="true">↗</span>`
    placeList.append(button)
  })
}

function renderHotspots() {
  places.forEach((place, index) => {
    const button = document.createElement('button')
    button.className = 'map-hotspot'
    button.type = 'button'
    button.dataset.buildingId = place.id
    button.setAttribute('aria-label', `開啟${place.name}介紹`)
    button.style.left = `${place.map.left}%`
    button.style.top = `${place.map.top}%`
    button.style.width = `${place.map.width}%`
    button.style.height = `${place.map.height}%`
    button.innerHTML = `<span class="hotspot-label"><b>${place.code}</b>${place.mapLabel}</span>`
    hotspots.append(button)
  })
}

function renderPhotoCredits() {
  places.forEach(place => {
    const item = document.createElement('li')
    const fileLink = document.createElement('a')
    fileLink.href = place.photoSource
    fileLink.target = '_blank'
    fileLink.rel = 'noreferrer'
    fileLink.textContent = `${place.photoCaption}，攝影：${place.photoAuthor}`
    const licenseLink = document.createElement('a')
    licenseLink.href = place.photoLicenseUrl
    licenseLink.target = '_blank'
    licenseLink.rel = 'noreferrer'
    licenseLink.textContent = place.photoLicense
    item.append(fileLink, document.createTextNode('。已縮圖。授權：'), licenseLink)
    photoCreditList.append(item)
  })
}

function openPlace(id, trigger) {
  const place = places.find(item => item.id === id)
  if (!place) return
  lastTrigger = trigger || document.activeElement
  document.querySelectorAll('.map-hotspot.is-active').forEach(item => item.classList.remove('is-active'))
  document.querySelector(`.map-hotspot[data-building-id="${place.id}"]`)?.classList.add('is-active')
  dialogImage.src = place.photo
  dialogImage.alt = place.photoAlt
  dialogPhotoCredit.replaceChildren()
  const photoLink = document.createElement('a')
  photoLink.href = place.photoSource
  photoLink.target = '_blank'
  photoLink.rel = 'noreferrer'
  photoLink.textContent = `照片：${place.photoCaption}，${place.photoAuthor}`
  const licenseLink = document.createElement('a')
  licenseLink.href = place.photoLicenseUrl
  licenseLink.target = '_blank'
  licenseLink.rel = 'noreferrer'
  licenseLink.textContent = place.photoLicense
  dialogPhotoCredit.append(photoLink, document.createTextNode('。影像已縮圖。授權 '), licenseLink)
  dialogKicker.textContent = `${place.code} / ${place.category}`
  dialogTitle.textContent = place.name
  dialogDescription.textContent = place.intro
  dialogUses.replaceChildren()
  place.uses.forEach(use => {
    const item = document.createElement('li')
    item.textContent = use
    dialogUses.append(item)
  })
  dialogSources.replaceChildren()
  addExternalLink(dialogSources, '校方用途說明 ↗', place.infoSource)
  addExternalLink(dialogSources, '校方配置圖 ↗', officialMap)
  dialog.showModal()
}

document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-building-id]')
  if (trigger) openPlace(trigger.dataset.buildingId, trigger)
})

searchInput.addEventListener('input', event => renderPlaceList(event.currentTarget.value))
document.querySelector('#dialog-close').addEventListener('click', () => dialog.close())
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close()
})
dialog.addEventListener('close', () => {
  document.querySelectorAll('.map-hotspot.is-active').forEach(item => item.classList.remove('is-active'))
  if (lastTrigger && document.contains(lastTrigger)) lastTrigger.focus()
})

renderHotspots()
renderPlaceList()
renderPhotoCredits()
