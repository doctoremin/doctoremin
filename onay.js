/* doctoremin.com — yasal uyarı onayı + çerez tercihi (KVKK)
   Yasal uyarı kabul edilmeden site kullanılmaz. Google Analytics yalnızca
   ziyaretçi analitik çerezlere izin verirse yüklenir. */
(function () {
  var KEY = 'eminOnay_v3';
  var GA_ID = 'G-PTS7S530NS';
  var mem = null;
  function oku() {
    try { var v = localStorage.getItem(KEY); return v ? JSON.parse(v) : mem; } catch (e) { return mem; }
  }
  function yaz(v) {
    mem = v;
    try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {}
  }
  function gaYukle() {
    if (window.__eminGA) return; window.__eminGA = true;
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', GA_ID);
  }
  function gaCerezSil() {
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n.indexOf('_ga') === 0) {
        var d = location.hostname.replace(/^www\./, '');
        document.cookie = n + '=; Max-Age=0; path=/';
        document.cookie = n + '=; Max-Age=0; path=/; domain=.' + d;
      }
    });
  }
  var H3 = "<h3 style=\"margin: 0 0 12px 0; color: #991b1b; font-size: 1.15rem; font-weight: 700; display: flex; align-items: center; gap: 6px;\">\n      ⚠️ YASAL BİLGİLENDİRME &amp; SORUMLULUK REDDİ (DISCLAIMER)\n    </h3>";
  var GOVDE = "<div style=\"font-size: 0.84rem; color: #334155; line-height: 1.55; max-height: 42vh; overflow-y: auto; padding-right: 8px; margin-bottom: 16px; border-bottom: 1px solid #e2e8f0;\">\n      <p style=\"margin-top: 0;\"><strong>Değerli Meslektaşım;</strong></p>\n      <p>Bu platform (<code>doctoremin.com</code>), yalnızca tıp hekimleri ve yetkili sağlık profesyonellerine yönelik hazırlanmış bağımsız bir <strong>başucu (bedside) klinik hatırlatma ve eğitim desteğidir</strong>. Resmi bir tanı/tedavi kılavuzu veya mevzuat niteliği taşımaz; halka açık bir tıbbi danışmanlık, uzaktan teşhis ya da reçeteleme aracı değildir.</p>\n      \n      <p style=\"margin-bottom: 6px;\"><strong>Temel Yasal ve Klinik Çerçeve:</strong></p>\n      <ul style=\"margin: 0 0 12px 0; padding-left: 18px;\">\n        <li style=\"margin-bottom: 6px;\"><strong>Hekim-Hasta İlişkisi:</strong> Sitede sunulan içerikler hekim-hasta ilişkisi doğurmaz. Sağlık profesyoneli olmayan kişilerin bu bilgileri doğrudan veya dolaylı olarak tanı/tedavi amacıyla tatbiki kesinlikle uygun değildir.</li>\n        <li style=\"margin-bottom: 6px;\"><strong>Klinik ve Vicdani Sorumluluk:</strong> Her hasta kendine özgüdür. İlaç seçimi, dozaj, infüzyon hızı, endikasyon ve kontrendikasyon değerlendirmesi; hastanın bireysel kliniği, vital parametreleri, laboratuvar sonuçları ve resmi farmakope ışığında <strong>münhasıran hastayı bizzat muayene ve takip eden hekimin kendi mesleki takdir ve sorumluluğundadır</strong>.</li>\n        <li style=\"margin-bottom: 6px;\"><strong>Maddi Bağımsızlık ve Müstahzarlar:</strong> Sitede adı geçen hiçbir ilaç firması, medikal şirket veya ticari marka ile sponsorluk, reklam, maddi çıkar veya organik bir bağ bulunmamaktadır. Bahsi geçen ticari isimler (müstahzarlar), yalnızca sahada çalışan hekimlerin acil pratik hatırlamasını kolaylaştırmak amacıyla emsal olarak paylaşılmıştır; bağlayıcı olan her zaman etken maddedir.</li>\n        <li style=\"margin-bottom: 0;\"><strong>Bilimsel Güncellik ve Sorumluluk Sınırı:</strong> Tıp bilimi ve farmakolojik kılavuzlar dinamiktir. İçeriklerin mutlak güncelliği veya eksiksizliği taahhüt edilmez. İçerik yazarın bilgi ve deneyimine ve belirtilen kaynaklara dayanır; hata içerebilir. Doz, endikasyon ve kontrendikasyonlar uygulamadan önce güncel kılavuz, ürün bilgisi (KÜB) ve kurum protokolüyle doğrulanmalıdır; klinik karar ve uygulama sorumluluğu hastayı değerlendiren hekime aittir.</li>\n      </ul>\n      <p style=\"margin-bottom: 0; font-weight: 600; color: #0f172a;\">Devam ederek bu içeriğin hekimler için hazırlanmış bir hatırlatma ve eğitim aracı olduğunu ve uygulamadan önce doğrulanması gerektiğini okuduğunuzu ve anladığınızı beyan etmiş olursunuz.</p>\n    </div>";
  function pencere() {
    var eski = document.getElementById('legalModal'); if (eski) eski.remove();
    var w = document.createElement('div');
    w.id = 'legalModal'; w.setAttribute('data-nosnippet', '');
    w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true');
    w.innerHTML =
      '<div class="onay-kutu">' + H3 + GOVDE +
      '<p class="onay-kvkk">Kişisel veriler ve çerezler: <a href="/gizlilik">Aydınlatma Metni</a> · Tam metin: <a href="/yasal-uyari">Yasal Uyarı</a></p>' +
      '<p class="onay-soru">Analitik çerezler (Google Analytics) için tercihinizi seçin:</p>' +
      '<div class="onay-dugmeler">' +
      '<button type="button" class="onay-btn" data-analitik="1">Okudum, Kabul Ediyorum<br><small>(analitik çerezlerle)</small></button>' +
      '<button type="button" class="onay-btn" data-analitik="0">Okudum, Kabul Ediyorum<br><small>(yalnız zorunlu çerezler)</small></button>' +
      '</div></div>';
    document.body.appendChild(w);
    document.documentElement.classList.add('onay-acik');
    Array.prototype.forEach.call(w.querySelectorAll('.onay-btn'), function (b) {
      b.addEventListener('click', function () {
        var an = b.getAttribute('data-analitik') === '1';
        var once = oku();
        yaz({ yasal: true, analitik: an, tarih: new Date().toISOString() });
        w.remove(); document.documentElement.classList.remove('onay-acik');
        if (an) gaYukle();
        else if (once && once.analitik) { gaCerezSil(); location.reload(); }
      });
    });
  }
  window.eminCerezTercihleri = pencere;
  var yol = location.pathname.replace(/\.html$/, '');
  var muaf = (yol === '/gizlilik' || yol === '/yasal-uyari');
  var d = oku();
  if (d && d.analitik) gaYukle();
  function basla() { if ((!d || !d.yasal) && !muaf) pencere(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', basla); else basla();
})();
