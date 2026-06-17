const fingerprint = document.querySelector('.fingerprint');
const wrapper = document.querySelector('.fingerprint-wrapper');
const statusText = document.querySelector('.status');
const progress = document.querySelector('.progress');
const bar = progress.querySelector('span');

const fingerprintScreen = document.getElementById('fingerprint-screen');
const loginScreen = document.getElementById('login-screen');
const userIdInput = document.getElementById('userId');
const passcodeInput = document.getElementById('passcode');
const dashboard = document.getElementById('dashboard');
const requestScreen = document.getElementById('request-screen');
const openRequest = document.getElementById('openRequest');

// Функция для обработки Enter на форме логина
function handleLoginEnter(event) {
  if (event.key === 'Enter') {
    event.preventDefault();

    if (document.activeElement === userIdInput) {
      // Если активен userId, переходим к passcode
      passcodeInput.focus();
    } else if (document.activeElement === passcodeInput) {
      // Если активен passcode и он заполнен, нажимаем кнопку
      if (passcodeInput.value.trim() !== '') {
        document.getElementById('loginBtn').click();
      }
    } else if (document.activeElement === document.getElementById('loginBtn')) {
      // Если активна кнопка, нажимаем её
      document.getElementById('loginBtn').click();
    }
  }
}

// Функция для обработки Enter на форме запроса доступа
function handleRequestEnter(event) {
  if (event.key === 'Enter') {
    event.preventDefault();

    const reqId = document.getElementById('reqId');
    const reqDivision = document.getElementById('reqDivision');
    const reqCode = document.getElementById('reqCode');
    const requestBtn = document.getElementById('requestBtn');

    if (document.activeElement === reqId) {
      reqDivision.focus();
    } else if (document.activeElement === reqDivision) {
      reqCode.focus();
    } else if (document.activeElement === reqCode) {
      // Если все поля заполнены, нажимаем кнопку
      if (reqId.value.trim() !== '' &&
        reqDivision.value.trim() !== '' &&
        reqCode.value.trim() !== '') {
        requestBtn.click();
      } else {
        // Если не все заполнено, фокусируем первое пустое поле
        if (reqId.value.trim() === '') reqId.focus();
        else if (reqDivision.value.trim() === '') reqDivision.focus();
        else if (reqCode.value.trim() === '') reqCode.focus();
      }
    } else if (document.activeElement === requestBtn) {
      requestBtn.click();
    }
  }
}

fingerprint.addEventListener('click', () => {
  wrapper.classList.add('scanning');
  progress.style.opacity = '1';
  statusText.textContent = 'SCANNING BIOMETRIC DATA...';

  document.querySelector('.logo').classList.add('active');

  let value = 0;
  const scan = setInterval(() => {
    value += 2;
    bar.style.width = value + '%';

    if (value >= 100) {
      clearInterval(scan);
      wrapper.classList.remove('scanning');

      fingerprintScreen.style.display = 'none';
      loginScreen.style.display = 'block';

      // Автофокус на поле ID при переходе
      setTimeout(() => {
        userIdInput.focus();
      }, 100);
    }
  }, 40);
});

userIdInput.addEventListener('input', () => {
  userIdInput.value = userIdInput.value.toUpperCase();
});

// Добавляем обработчик Enter для формы логина
userIdInput.addEventListener('keydown', handleLoginEnter);
passcodeInput.addEventListener('keydown', handleLoginEnter);
document.getElementById('loginBtn').addEventListener('keydown', handleLoginEnter);

document.getElementById('loginBtn').addEventListener('click', () => {
  const id = document.getElementById('userId').value;
  const pass = document.getElementById('passcode').value;

  if (id === 'MONARCH' && pass === '1954') {
    localStorage.setItem('monarchAccess', 'true');
    loginScreen.style.display = 'none';
    dashboard.style.display = 'block';
  } else {
    alert('ACCESS DENIED');
  }
});

openRequest.addEventListener('click', () => {
  loginScreen.style.display = 'none';
  requestScreen.style.display = 'block';

  // Автофокус на первое поле при переходе
  setTimeout(() => {
    document.getElementById('reqId').focus();
  }, 100);
});

// Добавляем обработчик Enter для формы запроса
const reqId = document.getElementById('reqId');
const reqDivision = document.getElementById('reqDivision');
const reqCode = document.getElementById('reqCode');
const requestBtn = document.getElementById('requestBtn');

reqId.addEventListener('keydown', handleRequestEnter);
reqDivision.addEventListener('keydown', handleRequestEnter);
reqCode.addEventListener('keydown', handleRequestEnter);
requestBtn.addEventListener('keydown', handleRequestEnter);

document.getElementById('requestBtn').addEventListener('click', () => {
  const id = document.getElementById('reqId').value;
  const division = document.getElementById('reqDivision').value;
  const code = document.getElementById('reqCode').value;

  if (!id || !division || !code) {
    alert('INCOMPLETE REQUEST');
    return;
  }

  const requestData = {
    id,
    division,
    status: 'PENDING',
    timestamp: new Date().toISOString()
  };

  localStorage.setItem('monarchRequest', JSON.stringify(requestData));

  requestScreen.innerHTML = `
    <div class="status">REQUEST LOGGED</div>
    <p>PENDING ADMIN APPROVAL</p>
    <p>ESTIMATED REVIEW TIME: 24–72 HOURS</p>
  `;
});

if (localStorage.getItem('monarchAccess') === 'true') {
  fingerprintScreen.style.display = 'none';
  loginScreen.style.display = 'none';
  requestScreen.style.display = 'none';
  dashboard.style.display = 'block';

  document.querySelector('.logo').classList.add('active');
}

const titanDb = document.getElementById('titan-db');
const titanProfile = document.getElementById('titan-profile');
const titanName = document.getElementById('titanName');
const titanInfo = document.getElementById('titanInfo');

// Обновленный объект с полными данными титанов
const titans = {
  godzilla: {
    name: 'GODZILLA',
    codename: 'GOJIRA',
    classification: 'ALPHA TITAN',
    height: '119 METERS',
    weight: '99,634 TONS',
    status: 'ACTIVE',
    lastDetected: '2024-03-15 22:47:32 UTC',
    location: 'PACIFIC OCEAN, LAT: 24.8° N, LONG: 141.6° E',

    info: `
      <div class="stats-grid">
        <div class="stat-item">
          <div class="stat-label">THREAT LEVEL</div>
          <div class="stat-value">MAXIMUM</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">RADIATION LEVEL</div>
          <div class="stat-value">8.9 RAD/SEC</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">SPEED</div>
          <div class="stat-value">40 KNOTS</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">AGE</div>
          <div class="stat-value">PREHISTORIC</div>
        </div>
      </div>
      
      PRIMARY ALPHA PREDATOR. SUBJECT DEMONSTRATES EXTREME TERRITORIAL BEHAVIOR
      AND HIGH LEVELS OF RADIATION EMISSION. CAPABLE OF ATOMIC BREATH ATTACK.
      RADIOACTIVE CORE TEMPERATURE: 1,200°C.
    `,

    photos: [
      'img/Godzilla_1.jpg',
      'img/Godzilla_2.jpg',
      'img/Godzilla_3.jpg',
      'img/Godzilla_4.jpg'
    ],

    videos: [
      {
        title: 'OPERATION DEEP STRIKE FOOTAGE',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-city-destroyed-by-a-monster-44556-large.mp4',
        date: '2024-02-28',
        classification: 'LEVEL 4'
      },
      {
        title: 'THERMAL TRACKING - PACIFIC BASIN',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-dragon-over-a-medieval-city-44559-large.mp4',
        date: '2024-03-10',
        classification: 'LEVEL 3'
      }
    ],

    audio: [
      {
        title: 'VOCALIZATION RECORDING',
        description: 'LOW FREQUENCY ROAR (12-18 Hz)',
        url: 'https://zvukipro.com/situacii/2698-zvuki-godzilly.html/sfx/preview/1636694548_godzilla_1962-1975_sfx.mp3'
      },
      {
        title: 'ATOMIC BREATH CHARGE',
        description: 'RADIATION BUILD-UP SOUND',
        url: 'https://assets.mixkit.co/sfx/preview/mixkit-bomb-explosion-in-the-air-2801.mp3'
      },
      {
        title: 'MOVEMENT VIBRATIONS',
        description: 'SEISMIC ACTIVITY RECORDING',
        url: 'https://assets.mixkit.co/sfx/preview/mixkit-earthquake-rumble-1095.mp3'
      }
    ],

    observationLog: [
      {
        date: '2024-03-15',
        entry: 'SUBJECT SURFACED NEAR BIKINI ATOLL. RADIATION SPIKE DETECTED. NO HOSTILE ACTIONS.'
      },
      {
        date: '2024-03-10',
        entry: 'ENGAGEMENT WITH MUTO PRIME RECORDED. SUBJECT EMERGED VICTORIOUS.'
      },
      {
        date: '2024-03-01',
        entry: 'UNUSUAL PATTERN DETECTED. POSSIBLE MIGRATION TOWARD HOLLOW EARTH VORTEX.'
      }
    ]
  },

  mothra: {
    name: 'MOTHRA',
    codename: 'QUEEN OF MONSTERS',
    classification: 'PROTECTOR TITAN',
    height: '52 METERS (WINGSPAN: 245M)',
    weight: '8,000 TONS',
    status: 'DORMANT',
    lastDetected: '2024-02-20 04:15:18 UTC',
    location: 'INFANT ISLAND, SOUTH PACIFIC',

    info: `
      <div class="stats-grid">
        <div class="stat-item">
          <div class="stat-label">THREAT LEVEL</div>
          <div class="stat-value">LOW</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">BIO-LUMINESCENCE</div>
          <div class="stat-value">ACTIVE</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">FLIGHT SPEED</div>
          <div class="stat-value">MACH 1.5</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">LIFE CYCLE</div>
          <div class="stat-value">COCOON PHASE</div>
        </div>
      </div>
      
      SYMBIOTIC RELATIONSHIP WITH GODZILLA OBSERVED.
      SUBJECT EXHIBITS BIO-LUMINESCENT PROPERTIES AND POISON SCALES.
      CURRENTLY IN COCOON STATE ON INFANT ISLAND.
    `,

    photos: [
      'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1517948430536-8d1c5d1d5a7a?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1518047601543-4d4c4b5c5b5a?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1518818608550-80c5c793b6e6?w=400&h=300&fit=crop'
    ],

    videos: [
      {
        title: 'EMERGENCE FROM COCOON',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-butterfly-emerging-from-its-cocoon-44558-large.mp4',
        date: '2023-11-15',
        classification: 'LEVEL 3'
      },
      {
        title: 'BIO-LUMINESCENT DISPLAY',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-butterfly-fluttering-its-wings-44557-large.mp4',
        date: '2023-12-05',
        classification: 'LEVEL 2'
      }
    ],

    audio: [
      {
        title: 'SONG OF MOTHRA',
        description: 'HIGH FREQUENCY VOCALIZATION',
        url: 'https://assets.mixkit.co/sfx/preview/mixkit-magical-fairy-voice-1320.mp3'
      },
      {
        title: 'WING BEATS',
        description: 'SONIC RESONANCE PATTERN',
        url: 'https://assets.mixkit.co/sfx/preview/mixkit-bird-wings-flapping-1174.mp3'
      }
    ],

    observationLog: [
      {
        date: '2024-02-20',
        entry: 'COCOON ACTIVITY DETECTED. BIO-ENERGY READINGS STABLE.'
      },
      {
        date: '2024-01-15',
        entry: 'SYMBIOTIC PULSE DETECTED DURING GODZILLA ACTIVITY.'
      },
      {
        date: '2023-12-10',
        entry: 'EGG SAC DISCOVERED IN INFANT ISLAND TEMPLE.'
      }
    ]
  },

  kong: {
    name: 'KONG',
    codename: 'APEX',
    classification: 'PRIMORDIAL TITAN',
    height: '102 METERS',
    weight: '90,000 TONS',
    status: 'MONITORED',
    lastDetected: '2024-03-18 14:32:45 UTC',
    location: 'HOLLOW EARTH, SECTOR 7',

    info: `
      <div class="stats-grid">
        <div class="stat-item">
          <div class="stat-label">THREAT LEVEL</div>
          <div class="stat-value">MODERATE</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">INTELLIGENCE QUOTIENT</div>
          <div class="stat-value">185</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">STRENGTH</div>
          <div class="stat-value">CLASS 10+</div>
        </div>
        <div class="stat-item">
          <div class="stat-label">TOOL USAGE</div>
          <div class="stat-value">ADVANCED</div>
        </div>
      </div>
      
      HIGH INTELLIGENCE CONFIRMED. SUBJECT UTILIZES TOOLS AND DEMONSTRATES STRATEGIC BEHAVIOR.
      DISPLAYS COMPLEX SOCIAL STRUCTURE WITH REMAINING TRIBE MEMBERS.
      CURRENTLY GUARDING HOLLOW EARTH ACCESS POINT.
    `,

    photos: [
      'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=400&h=300&fit=crop',
      'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=400&h=300&fit=crop'
    ],

    videos: [
      {
        title: 'HOLLOW EARTH PATROL',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-giant-ape-walking-through-a-jungle-44555-large.mp4',
        date: '2024-03-05',
        classification: 'LEVEL 4'
      },
      {
        title: 'TOOL FABRICATION',
        url: 'https://assets.mixkit.co/videos/preview/mixkit-ape-using-a-tool-44554-large.mp4',
        date: '2024-02-18',
        classification: 'LEVEL 3'
      }
    ],

    audio: [
      {
        title: 'CHEST BEAT PROTOCOL',
        description: 'TERRITORIAL DISPLAY',
        url: 'https://assets.mixkit.co/sfx/preview/mixkit-gorilla-roar-1194.mp3'
      },
      {
        title: 'VOCAL COMMUNICATION',
        description: 'TRIBE COORDINATION',
        url: 'https://assets.mixkit.co/sfx/preview/mixkit-monkey-chatter-1191.mp3'
      }
    ],

    observationLog: [
      {
        date: '2024-03-18',
        entry: 'SUBJECT USING ANCIENT ARTIFACT AS TOOL. INTELLIGENCE CONFIRMED.'
      },
      {
        date: '2024-03-10',
        entry: 'INTERACTION WITH SMALLER APES OBSERVED. SOCIAL STRUCTURE DOCUMENTED.'
      },
      {
        date: '2024-02-28',
        entry: 'TERRITORIAL DISPUTE WITH HOLLOW EARTH PREDATORS. SUBJECT VICTORIOUS.'
      }
    ]
  }
};

// Добавьте эти функции в JavaScript после объекта titans

// Функция для создания медиа-контента титана
function createTitanMedia(titanData) {
  const container = document.getElementById('titanMediaContainer');
  container.innerHTML = '';

  // Таймер последнего обнаружения
  const lastDetectedHTML = `
    <div class="last-detected">
      LAST DETECTED: ${titanData.lastDetected}<br>
      LOCATION: ${titanData.location}
    </div>
  `;

  // Фотогалерея
  let photosHTML = '<div class="titan-gallery">';
  titanData.photos.forEach((photo, index) => {
    photosHTML += `
      <img src="${photo}" 
           class="titan-photo" 
           alt="Titan photo ${index + 1}"
           onclick="openLightbox('${photo}')">
    `;
  });
  photosHTML += '</div>';

  // Видео
  let videosHTML = '';
  titanData.videos.forEach((video, index) => {
    videosHTML += `
      <div class="video-item">
        <div style="font-size: 12px; margin: 10px 0 5px 0; opacity: 0.7;">
          ${video.title} | ${video.date} | CLASS: ${video.classification}
        </div>
        <button class="media-btn" onclick="playVideo('${video.url}', '${video.title}')">
          PLAY FOOTAGE
        </button>
      </div>
    `;
  });

  // Аудио
  let audioHTML = '<div class="audio-player">';
  titanData.audio.forEach((audio, index) => {
    audioHTML += `
      <div class="audio-item">
        <span class="audio-label">${audio.title} - ${audio.description}</span>
        <audio controls style="width: 100%; margin-bottom: 10px;">
          <source src="${audio.url}" type="audio/mpeg">
          Your browser does not support the audio element.
        </audio>
      </div>
    `;
  });
  audioHTML += '</div>';

  // Лог наблюдений
  let logHTML = '<div class="observation-log"><h4>OBSERVATION LOG:</h4>';
  titanData.observationLog.forEach(log => {
    logHTML += `
      <div class="log-entry">
        <span class="log-date">${log.date}:</span>
        <span>${log.entry}</span>
      </div>
    `;
  });
  logHTML += '</div>';

  // Панель управления
  const controlsHTML = `
    <div class="media-controls">
      <button class="media-btn" onclick="downloadReport('${titanData.name}')">
        DOWNLOAD FULL REPORT
      </button>
      <button class="media-btn" onclick="simulateDetection('${titanData.name}')">
        SIMULATE DETECTION
      </button>
    </div>
  `;

  // Собираем весь контент
  container.innerHTML = lastDetectedHTML + photosHTML + videosHTML + audioHTML + logHTML + controlsHTML;
}

// Функция для открытия лайтбокса с фото
function openLightbox(imageUrl) {
  const lightbox = document.createElement('div');
  lightbox.className = 'lightbox active';
  lightbox.innerHTML = `
    <button class="close-lightbox" onclick="closeLightbox()">&times;</button>
    <img src="${imageUrl}" alt="Enlarged view">
  `;
  document.body.appendChild(lightbox);

  // Закрытие по клику вне изображения
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });
}

function closeLightbox() {
  const lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    lightbox.remove();
  }
}

// Функция для воспроизведения видео
function playVideo(videoUrl, title) {
  const modal = document.createElement('div');
  modal.className = 'video-modal active';
  modal.innerHTML = `
    <button class="close-lightbox" onclick="closeVideo()">&times;</button>
    <video controls autoplay>
      <source src="${videoUrl}" type="video/mp4">
      Your browser does not support the video tag.
    </video>
    <div style="position: absolute; bottom: 20px; color: white; text-align: center; width: 100%;">
      ${title}
    </div>
  `;
  document.body.appendChild(modal);

  // Закрытие по клику вне видео
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeVideo();
    }
  });
}

function closeVideo() {
  const modal = document.querySelector('.video-modal');
  if (modal) {
    modal.remove();
  }
}

// Вспомогательные функции
function downloadReport(titanName) {
  alert(`DOWNLOADING FULL REPORT FOR ${titanName}\nThis would initiate secure download in production.`);
}

function simulateDetection(titanName) {
  const now = new Date();
  const timeString = now.toISOString().replace('T', ' ').substr(0, 19);
  alert(`SIMULATING DETECTION FOR ${titanName}\nNew detection logged: ${timeString} UTC`);
}

document.getElementById('openTitanDb').addEventListener('click', () => {
  dashboard.style.display = 'none';
  titanDb.style.display = 'block';
});

document.querySelectorAll('.titan-item').forEach(item => {
  item.addEventListener('click', () => {
    const key = item.dataset.titan;
    const titan = titans[key];

    // Обновляем имя титана
    titanName.textContent = titan.name;

    // Создаем HTML для основной информации
    const basicInfoHTML = `
      <div class="info-row">
        <span class="info-label">CODENAME:</span>
        <span class="info-value">${titan.codename}</span>
      </div>
      <div class="info-row">
        <span class="info-label">CLASSIFICATION:</span>
        <span class="info-value">${titan.classification}</span>
      </div>
      <div class="info-row">
        <span class="info-label">HEIGHT:</span>
        <span class="info-value">${titan.height}</span>
      </div>
      <div class="info-row">
        <span class="info-label">WEIGHT:</span>
        <span class="info-value">${titan.weight}</span>
      </div>
      <div class="info-row">
        <span class="info-label">STATUS:</span>
        <span class="info-value" style="color: ${getStatusColor(titan.status)}">${titan.status}</span>
      </div>
      <div class="info-row">
        <span class="info-label">LAST DETECTED:</span>
        <span class="info-value">${titan.lastDetected}</span>
      </div>
      <div class="info-row">
        <span class="info-label">LOCATION:</span>
        <span class="info-value">${titan.location}</span>
      </div>
    `;

    // Вставляем основную информацию
    document.getElementById('titanBasicInfo').innerHTML = basicInfoHTML;

    // Вставляем детальную информацию
    document.getElementById('titanInfo').innerHTML = titan.info;

    // Скрываем медиа контейнер, если медиа нет
    const mediaContainer = document.getElementById('titanMediaContainer');
    if (titan.photos && titan.photos.length > 0) {
      // Если есть функция createTitanMedia, вызываем её
      if (typeof createTitanMedia === 'function') {
        createTitanMedia(titan);
      }
      mediaContainer.style.display = 'block';
    } else {
      mediaContainer.style.display = 'none';
    }

    // Показываем профиль и скрываем базу данных
    document.getElementById('titan-db').style.display = 'none';
    document.getElementById('titan-profile').style.display = 'block';

    // Прокручиваем к верху профиля
    document.getElementById('titan-profile').scrollTop = 0;
  });
});

// Вспомогательная функция для цвета статуса
function getStatusColor(status) {
  const statusUpper = status.toUpperCase();
  switch (statusUpper) {
    case 'ACTIVE':
      return '#ff5555';
    case 'DORMANT':
      return '#ffaa55';
    case 'MONITORED':
      return '#55ff55';
    default:
      return '#5fd0d4';
  }
}


document.getElementById('backToDashboard').addEventListener('click', () => {
  titanDb.style.display = 'none';
  dashboard.style.display = 'block';
});

document.getElementById('backToDatabase').addEventListener('click', () => {
  titanProfile.style.display = 'none';
  titanDb.style.display = 'block';
});

const fieldOps = document.getElementById('field-ops');

document.getElementById('openFieldOps').addEventListener('click', () => {
  dashboard.style.display = 'none';
  fieldOps.style.display = 'block';
});

document.getElementById('backFromOps').addEventListener('click', () => {
  fieldOps.style.display = 'none';
  dashboard.style.display = 'block';
});

const research = document.getElementById('research');

document.getElementById('openResearch').addEventListener('click', () => {
  dashboard.style.display = 'none';
  research.style.display = 'block';
});

document.getElementById('backFromResearch').addEventListener('click', () => {
  research.style.display = 'none';
  dashboard.style.display = 'block';
});

// ИСПРАВЛЕННАЯ ФУНКЦИЯ ЛОГАУТА
document.getElementById('logout').addEventListener('click', () => {
  // Удаляем доступ из localStorage
  localStorage.removeItem('monarchAccess');

  // Скрываем все внутренние экраны
  dashboard.style.display = 'none';
  fieldOps.style.display = 'none';
  research.style.display = 'none';
  titanDb.style.display = 'none';
  titanProfile.style.display = 'none';
  requestScreen.style.display = 'none';

  // Показываем начальный экран с отпечатком
  fingerprintScreen.style.display = 'block';
  loginScreen.style.display = 'none';

  // Сбрасываем прогресс
  bar.style.width = '0%';
  progress.style.opacity = '0';
  statusText.textContent = 'PLACE FINGER TO INITIATE SESSION';

  // Сбрасываем логотип
  document.querySelector('.logo').classList.remove('active');

  // Очищаем поля ввода
  document.getElementById('userId').value = '';
  document.getElementById('passcode').value = '';
});