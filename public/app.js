const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

let appData = null;
let language = 'tr';
let currentPage = 'home';
let tonConnectUI = null;
let connectProofBusy = false;
let activeWallet = null;
let slideIndex = 0;
let slideTimer = null;
let slidePointer = null;
let suppressCampaignClickUntil = 0;
let toastTimer = null;
const textBase = new WeakMap();
const textNodes = [];

const translations = {
  en: {
    'Arkadaşını getir,':'Bring a friend,',
    'Her gerçek ve doğrulanmış davet topluluğu büyütür.':'Every real, verified invite helps the community grow.',
    '✦ ÖZEL AVANTAJ':'✦ SPECIAL BENEFIT',
    'Cüzdanını bağla,':'Connect your wallet,',
    'bonus fırsatını keşfet.':'unlock a bonus opportunity.',
    'TON cüzdanını güvenli bağlantı ile eşleştir.':'Securely connect your TON wallet.',
    '✦ TOPLULUK DUYURUSU':'✦ COMMUNITY UPDATE',
    'TOPLULUK DUYURUSU':'COMMUNITY UPDATE',
    "Yeni airdrop'ları":'Discover new airdrops',
    "kaçırma.":'before you miss them.',
    'Güncel fırsatlar ve görevler için duyuru kanalını takip et.':'Follow the announcement channel for new opportunities and tasks.',
    'TOPLAM KAZANCIN':'TOTAL EARNINGS',
    'AYRINTILAR':'ACTIVITY',
    'ÇEKİLEBİLİR':'AVAILABLE',
    'BEKLEYEN ÖDÜL':'PENDING REWARDS',
    'TOPLAM DAVET':'TOTAL INVITES',
    'SIRALAMAN':'YOUR RANK',
    'Arkadaşlarını topluluğa getir':'Bring your friends to the community',
    'Bağlantıyı kopyala':'Copy link',
    'Paylaş':'Share',
    'Sonraki hedefin':'Your next milestone',
    'Bir sonraki seviyeye çok yakınsın':'You are close to your next milestone',
    'Çekim hedefine ilerleme':'Progress toward your goal',
    'Görevler':'Tasks',
    'Tamamla, ödülünü bakiyene ekle':'Complete tasks and collect rewards',
    'Tüm görevler ↗':'All tasks ↗',
    'Telegram kanalına katıl':'Join the Telegram channel',
    '@AirdropNoktasiDuyuru · Üyelik kontrolü':'@AirdropNoktasiDuyuru · Membership check',
    'X hesabımızı takip et':'Follow our X account',
    'Günlük giriş bonusu':'Daily check-in bonus',
    'Her gün uygulamaya uğra':'Visit the app every day',
    'Cüzdanını bağla':'Connect your wallet',
    'TON cüzdanını güvenli şekilde bağla':'Securely connect your TON wallet',
    'REWARD WITHDRAWAL':'REWARD WITHDRAWAL',
    'Çekim alanı':'Withdrawals',
    'ÇEKİLEBİLİR BAKİYE':'AVAILABLE BALANCE',
    'TON AĞI':'TON NETWORK',
    'TON cüzdanı':'TON wallet',
    'Çekim talebi için cüzdan bağlantısı gerekir':'A connected wallet is required to request a withdrawal',
    'Telegram Cüzdanı Bağla':'Connect Telegram Wallet',
    'TON Connect · Uyumlu cüzdanlar':'TON Connect · Compatible wallets',
    'BAĞLI CÜZDAN':'CONNECTED WALLET',
    'Bağlantıyı kes':'Disconnect',
    'Adres girişi yok · Bağlantı TON Connect üzerinden açılır':'No manual address · Connect securely via TON Connect',
    'Yeni çekim talebi':'New withdrawal request',
    'Cüzdan bağlandıktan sonra miktarı belirle':'Set an amount after connecting your wallet',
    'ÇEKİM MİKTARI':'WITHDRAWAL AMOUNT',
    'Kullanılabilir:':'Available:',
    'Tümünü kullan':'Use all',
    'Cüzdan bağla ve devam et ↗':'Connect wallet to continue ↗',
    'Çekim geçmişi':'Withdrawal history',
    'TON çekim talebi':'TON withdrawal request',
    'Cüzdan detayları':'Wallet details',
    'TOPLAM KAZANÇ':'TOTAL EARNINGS',
    'Çekilebilir':'Available',
    'Bekleyen ödül':'Pending rewards',
    'İşlem geçmişi':'Transaction history',
    'Kazanç ve bakiye hareketlerin':'Your earnings and balance activity',
    'Filtrele':'Filter',
    'Arkadaş daveti ödülü':'Referral reward',
    'Kanal katılım görevi':'Channel join task',
    'Hoş geldin bonusu':'Welcome bonus',
    'Haftalık yarışma ödülü':'Weekly contest reward',
    'Profil & Ayarlar':'Profile & Settings',
    'Hesabın ve uygulama tercihlerin':'Your account and app preferences',
    'Telegram hesabı':'Telegram account',
    'Uygulama dili':'App language',
    'Destek':'Support',
    'Yardım merkezi ↗':'Help center ↗',
    'Tamam':'Done',
    'Hesap hareketleri':'Account activity',
    'Kazançların ve bakiye değişimlerin':'Your rewards and balance changes',
    'Filtreler yakında':'Filters coming soon',
    'Bildirim merkezi yakında':'Notifications are coming soon',
    'Destek bağlantısı daha sonra eklenecek':'Support link will be added later',
    'Kanal bağlantısı kopyalandı':'Channel link copied',
    'Kopyalama için tarayıcı izni gerekli':'Browser permission is required to copy',
    'Paylaşım açılamadı':'Unable to open sharing',
    'Language set to English':'Language set to English',
    'Uygulama dili Türkçe':'App language set to Turkish',
    'Cüzdan bağlantısı için uygulamanın HTTPS üzerinde yayınlanması gerekiyor.':'Wallet connection requires the app to be published over HTTPS.',
    'TON Connect yüklenemedi. İnternet bağlantını kontrol et.':'TON Connect could not load. Check your internet connection.',
    'Cüzdan bağlantısı açılamadı.':'Could not open wallet connection.',
    'Cüzdan bağlantısı kesildi.':'Wallet disconnected.',
    'Önce TON cüzdanını bağla.':'Connect your TON wallet first.',
    'Geçerli bir çekim miktarı gir.':'Enter a valid withdrawal amount.',
    'Destek bağlantısı daha sonra eklenecek':'Support link will be added later',
    'Ana Sayfa':'Home',
    'Davet':'Invite',
    'Liderlik':'Leaderboard',
    'Çekim':'Withdraw',
    'GROW TOGETHER':'GROW TOGETHER',
    'Davet et. Kazan.':'Invite. Earn.',
    'Birlikte büyü.':'Grow together.',
    'Arkadaşlarını Airdrop Noktası topluluğuna getir, geçerli davetlerin için ödül kazan.':'Bring friends to the Airdrop Noktası community and earn rewards for valid invites.',
    'REFERANS PROGRAMI':'REFERRAL PROGRAM',
    'Her arkadaşın':'Every friend is',
    'bir fırsat.':'an opportunity.',
    'Senin bağlantınla gelen ve kanal üyeliği doğrulanan her yeni kullanıcı ödül kazandırır.':'Every new user who joins through your link and verifies channel membership earns you a reward.',
    '/ geçerli davet':'/ valid invite',
    'Paylaş ↗':'Share ↗',
    'Davet kazancın':'Your referral earnings',
    'DAVET KAZANCIN':'YOUR REFERRAL EARNINGS',
    'Ödül geçmişinde görüntüle':'View in reward history',
    'Davet bağlantın':'Your referral link',
    'AKTİF':'ACTIVE',
    'Son davetlerin':'Recent invites',
    'Davet edilen kullanıcıların durumu':'Status of invited users',
    'Tümü':'All',
    'Bekliyor':'Pending',
    'COMMUNITY RANK':'COMMUNITY RANK',
    'Liderlik tablosu':'Leaderboard',
    'Topluluk liderleri':'Community leaders',
    'En çok kazananlar':'Top earners',
    'Haftalık⌄':'Weekly⌄',
    'Daha üst sıralara çıkabilirsin':'You can climb higher',
  }
};
// Additional production strings. All user-specific and monetary figures come from the API.
Object.assign(translations.en, {
  "Telegram'ı aç": 'Open Telegram',
  'Airdrop Noktası rewards balance': 'Airdrop Noktası rewards balance',
  'Çekim hedefin': 'Your withdrawal goal',
  'İlk çekim eşiğine ilerlemen': 'Progress toward your first withdrawal threshold',
  'INVITE': 'INVITE',
  'LEADERBOARD': 'LEADERBOARD',
  'WITHDRAW': 'WITHDRAW',
  'WALLET DETAIL': 'WALLET DETAIL',
  'Ana Sayfa': 'Home',
  'Telegram Cüzdanı Bağla': 'Connect Telegram Wallet',
  'Cüzdan bağlantısı doğrulandı.': 'Wallet connection verified.',
  'Cüzdan bağlantısı kesildi.': 'Wallet disconnected.',
  'Cüzdan talebi oluşturuldu ve incelemeye gönderildi.': 'Withdrawal request created and sent for review.',
  'Cüzdan talepleri yüklenemedi.': 'Could not load wallet requests.',
  'Destek': 'Support',
  'Yardım merkezi ↗': 'Help center ↗',
  'Telegram üzerinden açın': 'Open through Telegram',
  'Airdrop Noktası Rewards güvenli Telegram oturumu gerektirir. Uygulamayı Telegram botumuzun menüsünden açın.': 'Airdrop Noktası Rewards requires a verified Telegram session. Open the app from our Telegram bot menu.',
  'Telegram oturumu bulunamadı. Mini App\'i yeniden açın.': 'Telegram session not found. Reopen the Mini App.',
  'Uygulama verileri yüklenemedi.': 'Could not load app data.',
  'Görevler yükleniyor': 'Loading tasks',
  'Henüz aktif görev yok.': 'There are no active tasks yet.',
  'Henüz davetin yok.': 'You have no referrals yet.',
  'Henüz sıralama verisi yok.': 'There is no leaderboard data yet.',
  'Henüz çekim talebin yok.': 'You have no withdrawal requests yet.',
  'Henüz işlem kaydı yok.': 'No transactions yet.',
  'Henüz hesap hareketin yok.': 'No account activity yet.',
  'Sana özel Telegram bağlantısı': 'Your personal Telegram link',
  'Doğrulanmış topluluk sıralaması': 'Verified community leaderboard',
  'Sıralaman hesaplanıyor': 'Calculating your rank',
  'Minimum çekim:': 'Minimum withdrawal:',
  'Çekilebilir bakiyeni görüntüle ve TON cüzdanını güvenli bağlantıyla eşleştir.': 'View your available balance and securely connect your TON wallet.',
  'Cüzdan bağlandıktan sonra miktarı belirle': 'Set an amount after connecting your wallet',
  'Çekim talepleri inceleme için yönetime iletilir. Ödeme manuel olarak gerçekleştirilir.': 'Withdrawal requests are sent to the team for review. Payouts are processed manually.',
  'Önce duyuru kanalına katılın, ardından üyeliğinizi tekrar kontrol edin.': 'Join the announcement channel, then verify your membership again.',
  'Önce TON cüzdanınızı doğrulayarak bağlayın.': 'Verify and connect your TON wallet first.',
  'Bu görev için doğrulama sağlayıcısı henüz yapılandırılmadı.': 'A verification provider has not been configured for this task yet.',
  'Kanal üyeliği kontrol edilemedi. Botun @AirdropNoktasiDuyuru kanalında yönetici olduğundan emin olun.': 'Channel membership could not be checked. Ensure the bot is an administrator in @AirdropNoktasiDuyuru.',
  'Cüzdanın ton_proof doğrulama verisi eksik.': 'TON wallet proof data is missing.',
  'Bu çekim talebi daha önce işlenmiş.': 'This withdrawal request has already been processed.',
  'Onay için TON işlem hash değeri gerekli.': 'A TON transaction hash is required for approval.',
  'Yönetici': 'Administrator',
  'Beklemede': 'Pending',
  'Doğrulandı': 'Verified',
  'Reddedildi': 'Rejected',
  'Tamamlandı': 'Completed',
  'İncelemede': 'Under review',
  'İşlem başarılı.': 'Action completed.',
  'Davet bağlantısı kopyalandı': 'Referral link copied',
  'Önce Telegram kanalına katılın. Katıldıktan sonra tekrar kontrol edin.': 'Join the Telegram channel first. Verify again after joining.',
  'Bu görev tamamlandı.': 'This task is complete.',
  'Görev doğrulandı ve ödül hesabınıza işlendi.': 'The task was verified and its reward was credited.',
  'Cüzdan bağlantısını doğrulamak için cüzdanınızda onay verin.': 'Approve the wallet connection in your wallet to verify ownership.',
  'Cüzdan bağlantısı doğrulandı.': 'Wallet connection verified.',
  'Bu cüzdan için desteklenen TON proof alınamadı. Uyumlu cüzdanla yeniden bağlanın.': 'A supported TON proof was not received. Reconnect with a compatible wallet.',
  'Çekim talebi oluşturuldu ve incelemeye gönderildi.': 'Withdrawal request created and sent for review.',
  'Çekilebilir bakiyeniz yetersiz.': 'Your available balance is insufficient.',
  'Minimum çekim tutarına ulaşmadınız.': 'You have not reached the minimum withdrawal amount.',
  'Uygulama Türkçe olarak ayarlandı.': 'App language set to Turkish.',
  'Uygulama İngilizce olarak ayarlandı.': 'App language set to English.',
  'Bu uygulamayı Telegram üzerinden açın': 'Open this app through Telegram',
  'Yeniden dene': 'Retry'
});

Object.assign(translations.en, {
  'Airdrop Noktası rewards balance': 'Airdrop Noktası rewards balance',
  'AYRINTILAR': 'ACTIVITY',
  'Davet Et &': 'Invite &',
  'ödül kazan': 'earn rewards',
  'Arkadaşlarını topluluğa getir': 'Bring your friends to the community',
  'Çekim hedefin': 'Withdrawal goal',
  'İlk çekim eşiğine ilerlemen': 'Your progress toward the first withdrawal threshold',
  'İlk çekim eşiğine ilerlemen': 'Your progress toward the first withdrawal threshold',
  'Çekim hedefine ilerleme': 'Progress toward the withdrawal threshold',
  'Görevler': 'Tasks',
  'Tamamla, ödülünü bakiyene ekle': 'Complete tasks and collect rewards',
  'Tüm görevler ↗': 'All tasks ↗',
  'Topluluğa katkı sağlayan üyeler. Sıralama gerçek doğrulanmış kazançlara göre hesaplanır.': 'Members who help grow the community. Rankings use verified activity.',
  'Topluluk liderleri': 'Community leaders',
  'En çok davet yapanlar': 'Top inviters',
  'GÜNCEL': 'UPDATED',
  'Doğrulanmış topluluk sıralaması': 'Verified community ranking',
  'SENİN SIRALAMAN': 'YOUR RANK',
  'Sıralaman hesaplanıyor': 'Calculating your rank',
  'Çekilebilir bakiyeni görüntüle ve TON cüzdanını güvenli bağlantıyla eşleştir.': 'View your available balance and securely connect a TON wallet.',
  'Çekilebilir bakiyeni görüntüle': 'View your available balance',
  'Çekim talebi için cüzdan bağlantısı gerekir': 'A connected wallet is required to request a withdrawal',
  'BAĞLI CÜZDAN': 'CONNECTED WALLET',
  'Bağlantıyı kes': 'Disconnect',
  'Adres girişi yok · Bağlantı TON Connect üzerinden açılır': 'No manual address entry · Connect securely with TON Connect',
  'Yeni çekim talebi': 'New withdrawal request',
  'ÇEKİM MİKTARI': 'WITHDRAWAL AMOUNT',
  'Kullanılabilir:': 'Available:',
  'Tümünü kullan': 'Use maximum',
  'Çekim talepleri inceleme için yönetime iletilir. Ödeme manuel olarak gerçekleştirilir.': 'Withdrawal requests are sent to the team for review. Payouts are processed manually.',
  'Çekim geçmişi': 'Withdrawal history',
  'Gerçek talep durumların': 'Your withdrawal request statuses',
  'Cüzdan detayları': 'Wallet details',
  'TOPLAM KAZANÇ': 'TOTAL EARNINGS',
  'Çekilebilir': 'Available',
  'İşlem geçmişi': 'Transaction history',
  'Kazanç ve bakiye hareketlerin': 'Your earnings and balance activity',
  'P U S U L A': 'C O M P A S S',
  'Ana Sayfa': 'Home',
  'Davet': 'Invite',
  'Liderlik': 'Leaderboard',
  'Çekim': 'Withdraw',
  'Profil & Ayarlar': 'Profile & Settings',
  'Hesabın ve uygulama tercihlerin': 'Your account and app preferences',
  'Telegram hesabı': 'Telegram account',
  'Uygulama dili': 'App language',
  'Destek': 'Support',
  'Yardım merkezi ↗': 'Help center ↗',
  'Tamam': 'Done',
  'Hesap hareketleri': 'Account activity',
  'Kazançların ve bakiye değişimlerin': 'Your rewards and balance changes',
  'Henüz aktif görev yok.': 'There are no active tasks yet.',
  'Henüz davetin yok.': 'You have no referrals yet.',
  'Henüz sıralama verisi yok.': 'There is no leaderboard data yet.',
  'Henüz çekim talebin yok.': 'You have no withdrawal requests yet.',
  'Henüz işlem kaydı yok.': 'No transactions yet.',
  'Henüz hesap hareketin yok.': 'No account activity yet.',
  'Telegram user': 'Telegram user'
});

function t(key) {
  return language === 'en' ? (translations.en[key] || key) : key;
}
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[ch]));
}
function money(value) {
  return new Intl.NumberFormat(language === 'en' ? 'en-US' : 'tr-TR', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(value || 0));
}
function dateLabel(value) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat(language === 'en' ? 'en-US' : 'tr-TR', { day: '2-digit', month: 'short', year: 'numeric' }).format(date);
}
function statusLabel(status) {
  const map = { pending: 'Beklemede', verified: 'Doğrulandı', completed: 'Tamamlandı', approved: 'Onaylandı', rejected: 'Reddedildi' };
  return t(map[status] || status || 'Beklemede');
}
function haptic() {
  try { window.Telegram?.WebApp?.HapticFeedback?.impactOccurred('light'); } catch {}
}
function showToast(message) {
  const toast = $('#toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}
function gate(messageKey = 'Telegram üzerinden açın') {
  $('#launchGate').hidden = false;
  $('#appShell').hidden = true;
  $('#gateTitle').textContent = t('Bu uygulamayı Telegram üzerinden açın');
  $('#gateMessage').textContent = t(messageKey === 'Telegram üzerinden açın'
    ? 'Airdrop Noktası Rewards güvenli Telegram oturumu gerektirir. Uygulamayı Telegram botumuzun menüsünden açın.'
    : messageKey);
}

const telegram = window.Telegram?.WebApp || null;
const rawInitData = telegram?.initData || '';
async function api(path, options = {}) {
  if (!rawInitData) throw new Error(t('Telegram oturumu bulunamadı. Mini App\'i yeniden açın.'));
  const headers = new Headers(options.headers || {});
  headers.set('X-Telegram-Init-Data', rawInitData);
  if (options.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  const response = await fetch(path, { ...options, headers, credentials: 'same-origin', cache: 'no-store' });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(payload.error || `HTTP ${response.status}`);
    error.status = response.status;
    error.code = payload.code;
    throw error;
  }
  return payload;
}

function captureTextNodes() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!node.nodeValue.trim() || ['SCRIPT','STYLE'].includes(node.parentElement?.tagName)) continue;
    textBase.set(node, node.nodeValue);
    textNodes.push(node);
  }
}
function setLanguageDom(lang) {
  language = lang;
  document.documentElement.lang = lang;
  for (const node of textNodes) {
    if (!node.isConnected) continue;
    const base = textBase.get(node);
    if (typeof base !== 'string') continue;
    const trimmed = base.trim();
    const translated = translations.en[trimmed] || trimmed;
    const leading = base.match(/^\s*/)?.[0] || '';
    const trailing = base.match(/\s*$/)?.[0] || '';
    node.nodeValue = leading + (lang === 'en' ? translated : trimmed) + trailing;
  }
  $('#langTR')?.classList.toggle('active', lang === 'tr');
  $('#langEN')?.classList.toggle('active', lang === 'en');
  $('.avatar-btn')?.setAttribute('aria-label', lang === 'en' ? 'Profile' : 'Profil');
  for (const el of $$('[data-empty]')) {
    const current = el.dataset.empty;
    if (lang === 'en') el.dataset.empty = translations.en[current] || current;
    else el.dataset.empty = Object.keys(translations.en).find(key => translations.en[key] === current) || current;
  }
}
async function setLanguage(lang) {
  if (!['tr','en'].includes(lang) || lang === language) return;
  setLanguageDom(lang);
  if (appData) {
    try {
      await api('/api/profile/language', { method: 'POST', body: JSON.stringify({ language: lang }) });
      appData.user.language = lang;
      renderAll();
      showToast(t(lang === 'en' ? 'Uygulama İngilizce olarak ayarlandı.' : 'Uygulama Türkçe olarak ayarlandı.'));
    } catch (error) { showToast(error.message); }
  }
}

function navigate(page) {
  if (!$('#page-' + page)) return;
  haptic();
  currentPage = page;
  $$('.page').forEach(section => section.classList.toggle('active', section.id === 'page-' + page));
  $$('.nav-item').forEach(button => button.classList.toggle('active', button.dataset.page === page));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (page === 'home') scheduleAutoSlide(); else clearAutoSlide();
}
function openWallet() { navigate('wallet'); }
function scrollToTasks() {
  navigate('home');
  requestAnimationFrame(() => $('#homeTasks')?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
}
function openProfile() { haptic(); $('#profileModal').classList.add('show'); }
function closeProfile() { $('#profileModal').classList.remove('show'); }

function renderAvatar(container, initial, photoUrl) {
  if (!container) return;
  container.textContent = '';
  if (photoUrl) {
    const img = document.createElement('img');
    img.className = 'dynamic-avatar';
    img.alt = 'Telegram profile photo';
    img.referrerPolicy = 'no-referrer';
    img.src = photoUrl;
    img.onerror = () => { container.textContent = initial || '?'; };
    container.appendChild(img);
  } else container.textContent = initial || '?';
}
function renderUser() {
  const user = appData.user;
  const initial = (user.first_name || '?').trim().slice(0,1).toLocaleUpperCase(language === 'tr' ? 'tr-TR' : 'en-US');
  $('#userName').textContent = user.first_name || 'Telegram';
  $('#userHandle').textContent = user.username ? '@' + user.username : `Telegram ID ${user.telegram_id}`;
  $('#profileTelegramName').textContent = user.username ? '@' + user.username : user.first_name;
  renderAvatar($('#heroAvatar'), initial, user.photo_url);
  renderAvatar($('.avatar-in'), initial, user.photo_url);
}
function renderBalances() {
  const user = appData.user;
  const total = Number(user.total_earned_usd || 0);
  const available = Number(user.balance_available || 0);
  const pending = Number(user.balance_pending || 0);
  const minWithdraw = Number(appData.config.min_withdraw_usd || 0);
  $('#totalBalance').textContent = total.toFixed(2);
  $('#homeAvailable').textContent = money(available);
  $('#homePending').textContent = money(pending);
  $('#homeReferralCount').textContent = String(appData.stats.total_referrals || 0);
  $('#homeRank').textContent = appData.stats.rank ? '#' + appData.stats.rank : '—';
  $('#walletTotal').textContent = money(total);
  $('#walletAvailable').textContent = money(available);
  $('#walletPending').textContent = money(pending);
  $('#withdrawAvailable').textContent = money(available);
  $('#withdrawAvailable').dataset.amount = available.toFixed(2);
  $('#withdrawAvailableSmall').textContent = money(available);
  $('#sheetTotal').textContent = money(total);
  $('#withdrawMinimum').textContent = `${t('Minimum çekim:')} ${money(minWithdraw)}`;
  $('#referralRewardCta').textContent = money(appData.config.referral_reward_usd);
  const progress = minWithdraw > 0 ? Math.min(100, (available / minWithdraw) * 100) : 0;
  $('#progressPercent').textContent = `${Math.floor(progress)}%`;
  $('.progress-fill').style.width = `${progress}%`;
  $('#progressEarned').textContent = `${money(available)} ${language === 'en' ? 'available' : 'çekilebilir'}`;
  $('#progressGoal').textContent = `${language === 'en' ? 'Minimum withdrawal:' : 'Minimum çekim:'} ${money(minWithdraw)}`;
  $('#nextBadge').textContent = available >= minWithdraw
    ? (language === 'en' ? 'WITHDRAWAL READY' : 'ÇEKİM LİMİTİ TAMAM')
    : `${money(minWithdraw - available)} ${language === 'en' ? 'TO GO' : 'KALDI'}`;
}

function renderBanners() {
  const banners = appData.banners || [];
  const track = $('#campaignTrack');
  const dots = $('#campaignDots');
  track.innerHTML = '';
  dots.innerHTML = '';
  banners.forEach((banner, index) => {
    const badge = language === 'en' ? banner.badge_en : banner.badge_tr;
    const title = language === 'en' ? banner.title_en : banner.title_tr;
    const subtitle = language === 'en' ? banner.subtitle_en : banner.subtitle_tr;
    const art = banner.gradient_style === 'purple' ? '✦' : banner.gradient_style === 'gold' ? 'TON' : banner.gradient_style === 'mint' ? 'AP' : 'TOP';
    const slide = document.createElement('article');
    slide.className = `campaign ${['purple','gold'].includes(banner.gradient_style) ? banner.gradient_style : ''}`;
    slide.dataset.index = String(index);
    slide.innerHTML = `<div class="campaign-copy"><div class="eyebrow"><i class="live-dot"></i>${escapeHtml(badge)}</div><h2>${escapeHtml(title)}</h2><p>${escapeHtml(subtitle)}</p></div><div class="campaign-art"><strong>${escapeHtml(art)}</strong></div>`;
    if (banner.action_type !== 'none') {
      slide.setAttribute('role','button');
      slide.tabIndex = 0;
      slide.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleBannerAction(banner); }
      });
    }
    track.appendChild(slide);
    const dot = document.createElement('button');
    dot.className = `dot${index === 0 ? ' active' : ''}`;
    dot.type = 'button';
    dot.setAttribute('aria-label', `${index + 1}. campaign`);
    dot.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
    dot.addEventListener('click', () => {
      pauseAutoSlide();
      setSlide(index, true);
      scheduleAutoSlide();
    });
    dots.appendChild(dot);
  });
  setSlide(0, false);
  scheduleAutoSlide();
}
function handleBannerAction(banner) {
  if (banner.action_type === 'tab' && ['home','invite','leaderboard','withdraw','wallet'].includes(banner.action_target)) navigate(banner.action_target);
  else if (banner.action_type === 'url' && banner.action_target) {
    if (banner.action_target.startsWith('https://t.me/')) telegram?.openTelegramLink?.(banner.action_target);
    else window.open(banner.action_target, '_blank', 'noopener,noreferrer');
  }
}
function setSlide(index, feedback = true) {
  const count = appData?.banners?.length || 0;
  if (!count) return;
  slideIndex = (index + count) % count;
  const track = $('#campaignTrack');
  track.classList.remove('dragging');
  track.style.transform = `translate3d(-${slideIndex * 100}%,0,0)`;
  $$('.dot', $('#campaignDots')).forEach((dot, i) => {
    dot.classList.toggle('active', i === slideIndex);
    dot.setAttribute('aria-pressed', i === slideIndex ? 'true' : 'false');
  });
  if (feedback) haptic();
}
function clearAutoSlide() { if (slideTimer) clearTimeout(slideTimer); slideTimer = null; }
function pauseAutoSlide() { clearAutoSlide(); }
function scheduleAutoSlide() {
  clearAutoSlide();
  if (currentPage !== 'home' || document.hidden || !appData || (appData.banners || []).length < 2) return;
  slideTimer = setTimeout(() => {
    setSlide(slideIndex + 1, false);
    scheduleAutoSlide();
  }, 4500);
}
function setupCarousel() {
  const viewport = $('#campaignViewport');
  const track = $('#campaignTrack');
  viewport.addEventListener('click', event => {
    if (Date.now() < suppressCampaignClickUntil) return;
    const slide = event.target.closest('.campaign');
    if (!slide) return;
    const banner = appData?.banners?.[Number(slide.dataset.index)];
    if (banner) handleBannerAction(banner);
  });
  viewport.addEventListener('pointerdown', event => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    pauseAutoSlide();
    slidePointer = { id: event.pointerId, x: event.clientX, y: event.clientY, dx: 0, axis: null, moved: false };
    try { viewport.setPointerCapture(event.pointerId); } catch {}
  });
  viewport.addEventListener('pointermove', event => {
    if (!slidePointer || slidePointer.id !== event.pointerId) return;
    const dx = event.clientX - slidePointer.x;
    const dy = event.clientY - slidePointer.y;
    if (!slidePointer.axis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      slidePointer.axis = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y';
    }
    if (slidePointer.axis !== 'x') return;
    slidePointer.dx = dx;
    slidePointer.moved = Math.abs(dx) > 3;
    track.classList.add('dragging');
    track.style.transform = `translate3d(calc(-${slideIndex * 100}% + ${dx}px),0,0)`;
    if (event.cancelable) event.preventDefault();
  });
  const end = event => {
    if (!slidePointer || (event.pointerId !== undefined && slidePointer.id !== event.pointerId)) return;
    const state = slidePointer;
    slidePointer = null;
    if (state.moved) suppressCampaignClickUntil = Date.now() + 350;
    if (state.axis === 'x') {
      const threshold = Math.max(40, viewport.clientWidth * 0.18);
      if (Math.abs(state.dx) >= threshold) setSlide(slideIndex + (state.dx < 0 ? 1 : -1));
      else setSlide(slideIndex, false);
    } else setSlide(slideIndex, false);
    scheduleAutoSlide();
  };
  viewport.addEventListener('pointerup', end);
  viewport.addEventListener('pointercancel', end);
  document.addEventListener('visibilitychange', () => document.hidden ? clearAutoSlide() : scheduleAutoSlide());
}

function taskIcon(type) {
  if (type === 'channel_join') return '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M21.7 3.3a1.2 1.2 0 0 0-1.3-.2L3.1 9.8c-1 .4-.9 1.8.1 2.1l4.4 1.4 1.5 4.8c.3 1 1.5 1.1 2 .3l2.2-3.4 4.4 3.3c.8.6 1.9.2 2.1-.8l2.5-13c.1-.5-.1-1-.6-1.2Z"/></svg>';
  if (type === 'connect_wallet') return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="4"/><path d="M16 12h.01M3 9h18"/></svg>';
  return '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>';
}
function renderTasks() {
  const container = $('#homeTasks');
  const tasks = appData.tasks || [];
  container.innerHTML = '';
  tasks.forEach(task => {
    const completed = task.user_status === 'completed';
    const rejected = task.user_status === 'rejected';
    const title = language === 'en' ? task.title_en : task.title_tr;
    const desc = language === 'en' ? task.description_en : task.description_tr;
    const row = document.createElement('div');
    row.className = `task-row${completed ? ' done' : ''}`;
    row.dataset.taskId = task.id;
    row.innerHTML = `<div class="task-icon">${taskIcon(task.task_type)}</div><div class="task-copy"><div class="task-name">${escapeHtml(title)}</div><div class="task-desc">${escapeHtml(desc)}</div></div><div class="task-right"><span class="reward-chip">${completed ? escapeHtml(t('Tamamlandı')) : rejected ? escapeHtml(t('Reddedildi')) : '+' + money(task.reward_amount)}</span><button class="task-action" type="button" aria-label="${escapeHtml(title)}">${completed ? '✓' : rejected ? '!' : '›'}</button></div>`;
    row.querySelector('.task-action').disabled = completed || rejected;
    row.querySelector('.task-action').addEventListener('click', () => {
      if (completed || rejected) return;
      if (task.task_type === 'connect_wallet') connectWalletFromTask();
      else completeTask(task);
    });
    if (task.task_type === 'channel_join' && task.target_url && !completed) {
      row.querySelector('.task-desc').title = task.target_url;
    }
    container.appendChild(row);
  });
}
async function completeTask(task) {
  try {
    const response = await api(`/api/tasks/${encodeURIComponent(task.id)}/complete`, { method: 'POST', body: '{}' });
    await refreshBootstrap();
    showToast(t('Görev doğrulandı ve ödül hesabınıza işlendi.'));
    haptic();
  } catch (error) {
    if (error.code === 'CHANNEL_MEMBERSHIP_REQUIRED') {
      if (task.target_url) {
        if (telegram?.openTelegramLink) telegram.openTelegramLink(task.target_url);
        else window.open(task.target_url, '_blank', 'noopener,noreferrer');
      }
      showToast(t('Önce duyuru kanalına katılın, ardından üyeliğinizi tekrar kontrol edin.'));
      return;
    }
    showToast(t(error.message));
  }
}

function renderReferrals() {
  const list = $('#referralList');
  list.innerHTML = '';
  const rows = appData.referrals || [];
  rows.forEach(ref => {
    const name = ref.referred?.username ? '@' + ref.referred.username : (ref.referred?.first_name || t('Telegram user'));
    const item = document.createElement('div');
    item.className = 'list-row';
    const initial = (ref.referred?.first_name || name).slice(0,2).toLocaleUpperCase(language === 'tr' ? 'tr-TR' : 'en-US');
    const avatar = document.createElement('div');
    avatar.className = 'person-avatar';
    if (ref.referred?.photo_url) {
      const image = document.createElement('img');
      image.src = ref.referred.photo_url;
      image.alt = '';
      image.referrerPolicy = 'no-referrer';
      image.onerror = () => { avatar.textContent = initial; };
      avatar.appendChild(image);
    } else avatar.textContent = initial;
    const main = document.createElement('div');
    main.className = 'list-main';
    const personName = document.createElement('b');
    personName.textContent = name;
    const joined = document.createElement('span');
    joined.textContent = dateLabel(ref.created_at);
    main.append(personName, joined);
    const status = document.createElement('span');
    status.className = `status ${ref.status === 'verified' ? 'ok' : ref.status === 'pending' ? 'wait' : ''}`;
    status.textContent = statusLabel(ref.status);
    item.append(avatar, main, status);
    list.appendChild(item);
  });
  const s = appData.stats;
  $('#inviteTotalCount').textContent = String(s.total_referrals || 0);
  $('#inviteVerifiedCount').textContent = `${s.verified_referrals || 0} ${language === 'en' ? 'verified' : 'doğrulandı'}`;
  $('#inviteEarnings').textContent = money(s.referral_earnings || 0);
  $('#inviteRewardAmount').firstChild.textContent = '+' + money(appData.config.referral_reward_usd) + ' ';
  $('#referralLink').textContent = appData.referral_link || '—';
}
function renderLeaderboard() {
  const rows = appData.leaderboard || [];
  const podium = $('#leaderboardPodium');
  const list = $('#leaderboardList');
  podium.innerHTML = '';
  list.innerHTML = '';
  const order = rows.slice(0,3);
  const positions = [order[1], order[0], order[2]];
  const css = ['second','first','third'];
  positions.forEach((row, idx) => {
    if (!row) return;
    const person = document.createElement('div');
    person.className = `podium-person ${css[idx]}`;
    const initial = (row.first_name || row.username || '?').slice(0,1).toLocaleUpperCase(language === 'tr' ? 'tr-TR' : 'en-US');
    const avatar = document.createElement('div');
    avatar.className = 'podium-avatar';
    if (row.photo_url) {
      const image = document.createElement('img');
      image.src = row.photo_url;
      image.alt = '';
      image.referrerPolicy = 'no-referrer';
      image.onerror = () => { avatar.textContent = initial; };
      avatar.appendChild(image);
    } else avatar.textContent = initial;
    const name = document.createElement('div'); name.className = 'podium-name'; name.textContent = row.username ? '@' + row.username : row.first_name;
    const earned = document.createElement('div'); earned.className = 'podium-earned'; earned.textContent = money(row.total_earned_usd);
    const base = document.createElement('div'); base.className = 'podium-base'; base.textContent = String(row.rank);
    person.append(avatar, name, earned, base);
    podium.appendChild(person);
  });
  rows.slice(3,30).forEach(row => {
    const item = document.createElement('div');
    item.className = 'rank-entry';
    const initial = (row.first_name || row.username || '?').slice(0,2).toLocaleUpperCase(language === 'tr' ? 'tr-TR' : 'en-US');
    const number = document.createElement('div'); number.className = 'rank-no'; number.textContent = String(row.rank).padStart(2,'0');
    const avatar = document.createElement('div'); avatar.className = 'person-avatar'; avatar.style.cssText = 'width:31px;height:31px';
    if (row.photo_url) {
      const image = document.createElement('img'); image.src = row.photo_url; image.alt = ''; image.referrerPolicy = 'no-referrer';
      image.onerror = () => { avatar.textContent = initial; }; avatar.appendChild(image);
    } else avatar.textContent = initial;
    const main = document.createElement('div'); main.className = 'list-main';
    const name = document.createElement('b'); name.textContent = row.username ? '@' + row.username : row.first_name;
    const detail = document.createElement('span'); detail.textContent = `${row.referral_count} ${language === 'en' ? 'verified invites' : 'doğrulanmış davet'}`;
    main.append(name, detail);
    const amount = document.createElement('div'); amount.className = 'rank-amount'; amount.textContent = money(row.total_earned_usd);
    item.append(number, avatar, main, amount);
    list.appendChild(item);
  });
  $('#myRank').textContent = appData.stats.rank ? '#' + appData.stats.rank : '—';
  $('#homeRank').textContent = appData.stats.rank ? '#' + appData.stats.rank : '—';
  $('#myRankCaption').textContent = appData.stats.rank ? (language === 'en' ? 'Your current community position' : 'Topluluk içindeki mevcut sıran') : (language === 'en' ? 'You are not ranked yet' : 'Henüz sıralamaya girmedin');
}
function renderTransactionRows(rows, container) {
  container.innerHTML = '';
  rows.forEach(tx => {
    const description = language === 'en' ? tx.description_en : tx.description_tr;
    const positive = Number(tx.amount) >= 0;
    const row = document.createElement('div');
    row.className = 'transaction';
    row.innerHTML = `<div class="tx-icon ${tx.status === 'pending' ? 'pending' : ''}">${positive ? '+' : '↗'}</div><div class="tx-copy"><b>${escapeHtml(description)}</b><span>${escapeHtml(dateLabel(tx.created_at))} · ${escapeHtml(statusLabel(tx.status))}</span></div><div class="tx-amount ${tx.status === 'pending' ? 'pending' : ''}">${positive ? '+' : '−'}${money(Math.abs(Number(tx.amount)))}</div>`;
    container.appendChild(row);
  });
}
function renderTransactions() {
  renderTransactionRows(appData.transactions || [], $('#walletTransactions'));
  renderTransactionRows(appData.transactions || [], $('#sheetTransactions'));
}
function renderWithdrawals() {
  const list = $('#withdrawalList');
  list.innerHTML = '';
  (appData.withdrawals || []).forEach(withdrawal => {
    const row = document.createElement('div');
    row.className = 'transaction';
    row.innerHTML = `<div class="tx-icon ${withdrawal.status === 'pending' ? 'pending' : ''}">↗</div><div class="tx-copy"><b>${language === 'en' ? 'TON withdrawal request' : 'TON çekim talebi'}</b><span>${escapeHtml(dateLabel(withdrawal.created_at))} · ${escapeHtml(statusLabel(withdrawal.status))}</span></div><div class="tx-amount ${withdrawal.status === 'pending' ? 'pending' : ''}">${money(withdrawal.amount)}</div>`;
    list.appendChild(row);
  });
}
function renderAll() {
  renderUser();
  renderBalances();
  renderBanners();
  renderTasks();
  renderReferrals();
  renderLeaderboard();
  renderTransactions();
  renderWithdrawals();
  renderWalletStatus();
}
async function refreshBootstrap() {
  appData = await api('/api/bootstrap', { method: 'POST', body: JSON.stringify({}) });
  renderAll();
}

async function copyReferral() {
  const link = appData?.referral_link;
  if (!link) { showToast(language === 'en' ? 'Referral link is not configured.' : 'Davet bağlantısı yapılandırılmamış.'); return; }
  try {
    await navigator.clipboard.writeText(link);
    showToast(t('Davet bağlantısı kopyalandı'));
  } catch { showToast(language === 'en' ? 'Clipboard permission required.' : 'Kopyalama izni gerekli.'); }
  haptic();
}
async function shareReferral() {
  const link = appData?.referral_link;
  if (!link) return;
  try {
    if (telegram?.openTelegramLink) telegram.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(link)}`);
    else if (navigator.share) await navigator.share({ title: 'Airdrop Noktası Rewards', url: link });
    else await navigator.clipboard.writeText(link);
  } catch (error) { if (error.name !== 'AbortError') showToast(language === 'en' ? 'Share failed.' : 'Paylaşım açılamadı.'); }
  haptic();
}

function compactAddress(address) { return address && address.length > 14 ? `${address.slice(0,6)}…${address.slice(-5)}` : (address || ''); }
function toFriendlyAddress(address) {
  try { return window.TON_CONNECT_UI?.toUserFriendlyAddress?.(address) || address; } catch { return address; }
}
function canonicalTonAddress(address) {
  const value = String(address || '').trim();
  const raw = /^(-?\d+):([a-f0-9]{64})$/i.exec(value);
  if (raw) return `${Number(raw[1])}:${raw[2].toLowerCase()}`;
  try {
    const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
    const binary = atob(base64 + '='.repeat((4 - base64.length % 4) % 4));
    if (binary.length !== 36) return value;
    const bytes = Uint8Array.from(binary, ch => ch.charCodeAt(0));
    const workchain = new DataView(bytes.buffer).getInt8(1);
    const hash = Array.from(bytes.slice(2, 34), byte => byte.toString(16).padStart(2, '0')).join('');
    return `${workchain}:${hash}`;
  } catch { return value; }
}
function renderWalletStatus() {
  if (!appData) return;
  const saved = appData.user.ton_wallet_address;
  const sessionAddress = activeWallet?.account?.address ? toFriendlyAddress(activeWallet.account.address) : null;
  const connected = Boolean(saved);
  $('#tonWalletCard').classList.toggle('connected', connected);
  $('#walletConnectedInfo').hidden = !connected;
  $('#connectWalletButton').hidden = connected;
  $('#connectedAddress').textContent = connected ? compactAddress(saved) : '';
  $('#withdrawSubmit').disabled = !connected;
  $('#withdrawSubmit').textContent = connected ? (language === 'en' ? 'Create withdrawal request ↗' : 'Çekim talebi oluştur ↗') : t('Cüzdan bağla ve devam et ↗');
  $('#walletConnectFoot').textContent = connected
    ? (language === 'en' ? 'Wallet ownership verified · TON mainnet' : 'Cüzdan sahipliği doğrulandı · TON mainnet')
    : (language === 'en' ? 'Connect with TON Connect and prove wallet ownership' : 'TON Connect ile bağlan ve cüzdan sahipliğini doğrula');
  $('#connectWalletLabel').textContent = connected ? (language === 'en' ? 'Wallet connected' : 'Cüzdan bağlandı') : t('Telegram Cüzdanı Bağla');
}
async function initTonConnect() {
  if (!window.TON_CONNECT_UI?.TonConnectUI) {
    showToast(language === 'en' ? 'TON Connect could not load.' : 'TON Connect yüklenemedi.');
    return;
  }
  try {
    const manifestUrl = `${location.origin}/tonconnect-manifest.json`;
    tonConnectUI = new window.TON_CONNECT_UI.TonConnectUI({ manifestUrl, uiPreferences: { theme: 'DARK' } });
    tonConnectUI.onStatusChange(async wallet => {
      activeWallet = wallet || null;
      if (!wallet) { renderWalletStatus(); return; }
      const accountAddress = toFriendlyAddress(wallet.account?.address || '');
      if (appData?.user?.ton_wallet_address && canonicalTonAddress(accountAddress) === canonicalTonAddress(appData.user.ton_wallet_address)) {
        renderWalletStatus();
        return;
      }
      const proofItem = wallet.connectItems?.tonProof;
      if (!proofItem || !proofItem.proof || connectProofBusy) {
        try { await tonConnectUI.disconnect(); } catch {}
        activeWallet = null;
        renderWalletStatus();
        showToast(t('Bu cüzdan için desteklenen TON proof alınamadı. Uyumlu cüzdanla yeniden bağlanın.'));
        return;
      }
      connectProofBusy = true;
      try {
        const proof = { ...proofItem.proof, state_init: wallet.account.walletStateInit };
        const response = await api('/api/ton-proof/verify', {
          method: 'POST',
          body: JSON.stringify({ address: wallet.account.address, network: wallet.account.chain, public_key: wallet.account.publicKey, proof })
        });
        await refreshBootstrap();
        showToast(t('Cüzdan bağlantısı doğrulandı.'));
        haptic();
      } catch (error) {
        try { await tonConnectUI.disconnect(); } catch {}
        activeWallet = null;
        showToast(error.message);
      } finally { connectProofBusy = false; }
    });
  } catch (error) {
    console.error(error);
    showToast(language === 'en' ? 'Could not initialize TON Connect.' : 'TON Connect başlatılamadı.');
  }
}
async function connectTonWallet() {
  haptic();
  if (!tonConnectUI) { showToast(language === 'en' ? 'TON Connect is unavailable.' : 'TON Connect kullanılamıyor.'); return; }
  try {
    const challenge = await api('/api/ton-proof/payload', { method: 'POST', body: '{}' });
    tonConnectUI.setConnectRequestParameters({ state: 'ready', value: { tonProof: challenge.payload } });
    await tonConnectUI.openModal();
  } catch (error) { showToast(error.message); }
}
function connectWalletFromTask() {
  navigate('withdraw');
  connectTonWallet();
}
async function disconnectTonWallet() {
  if (!tonConnectUI) return;
  try {
    await api('/api/wallet/disconnect', { method: 'POST', body: '{}' });
    await tonConnectUI.disconnect();
    activeWallet = null;
    await refreshBootstrap();
    showToast(language === 'en' ? 'Wallet disconnected.' : 'Cüzdan bağlantısı kesildi.');
  } catch (error) { showToast(error.message); }
}

$('#withdrawForm').addEventListener('submit', async event => {
  event.preventDefault();
  const amount = Number($('#withdrawAmount').value);
  if (!Number.isFinite(amount) || amount <= 0) { showToast(language === 'en' ? 'Enter a valid amount.' : 'Geçerli bir tutar girin.'); return; }
  $('#withdrawSubmit').disabled = true;
  try {
    await api('/api/withdrawals', { method: 'POST', body: JSON.stringify({ amount }) });
    $('#withdrawAmount').value = '';
    await refreshBootstrap();
    showToast(t('Çekim talebi oluşturuldu ve incelemeye gönderildi.'));
    haptic();
  } catch (error) { showToast(t(error.message)); }
  finally { renderWalletStatus(); }
});

// Account activity bottom sheet retains the current visual behavior and supports swipe-to-dismiss.
function openActivitySheet() {
  haptic();
  const backdrop = $('#activitySheetBackdrop');
  backdrop.classList.add('show');
  backdrop.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeActivitySheet() {
  const backdrop = $('#activitySheetBackdrop');
  backdrop.classList.remove('show', 'dragging');
  backdrop.setAttribute('aria-hidden', 'true');
  $('#activitySheet').style.transform = '';
  document.body.style.overflow = '';
}
const sheetDragZone = $('#sheetDragZone');
const sheetBackdrop = $('#activitySheetBackdrop');
const activitySheet = $('#activitySheet');
let sheetPointer = null;
sheetDragZone.addEventListener('pointerdown', e => {
  sheetPointer = { id: e.pointerId, y: e.clientY, delta: 0 };
  sheetBackdrop.classList.add('dragging');
  try { sheetDragZone.setPointerCapture(e.pointerId); } catch {}
});
sheetDragZone.addEventListener('pointermove', e => {
  if (!sheetPointer || e.pointerId !== sheetPointer.id) return;
  sheetPointer.delta = Math.max(0, e.clientY - sheetPointer.y);
  activitySheet.style.transform = `translateY(${sheetPointer.delta}px)`;
});
function endSheetDrag(e) {
  if (!sheetPointer || (e.pointerId !== undefined && e.pointerId !== sheetPointer.id)) return;
  const delta = sheetPointer.delta;
  sheetPointer = null;
  sheetBackdrop.classList.remove('dragging');
  if (delta > 82) closeActivitySheet(); else activitySheet.style.transform = '';
}
sheetDragZone.addEventListener('pointerup', endSheetDrag);
sheetDragZone.addEventListener('pointercancel', endSheetDrag);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeActivitySheet(); closeProfile(); } });

async function boot() {
  if (!telegram || !rawInitData) {
    gate();
    return;
  }
  try {
    telegram.ready();
    telegram.expand();
    appData = await api('/api/bootstrap', { method: 'POST', body: JSON.stringify({}) });
    captureTextNodes();
    setLanguageDom(appData.user.language === 'en' ? 'en' : 'tr');
    $('#launchGate').hidden = true;
    $('#appShell').hidden = false;
    renderAll();
    setupCarousel();
    await initTonConnect();
  } catch (error) {
    console.error(error);
    gate(error.message || 'Telegram üzerinden açın');
  }
}

window.navigate = navigate;
window.openWallet = openWallet;
window.scrollToTasks = scrollToTasks;
window.openProfile = openProfile;
window.closeProfile = closeProfile;
window.setLanguage = setLanguage;
window.copyReferral = copyReferral;
window.shareReferral = shareReferral;
window.connectTonWallet = connectTonWallet;
window.connectWalletFromTask = connectWalletFromTask;
window.disconnectTonWallet = disconnectTonWallet;
window.openActivitySheet = openActivitySheet;
window.closeActivitySheet = closeActivitySheet;
window.showToast = showToast;

boot();
