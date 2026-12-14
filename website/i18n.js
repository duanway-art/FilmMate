/**
 * FilmMate website i18n
 * Locales: en (default), zh-Hans, zh-Hant, ja, ko
 * Auto-detect from navigator.languages; unknown → en
 */
(function (global) {
  const SUPPORTED = ["en", "zh-Hans", "zh-Hant", "ja", "ko"];
  const STORAGE_KEY = "filmmate.site.lang";

  const STRINGS = {
    en: {
      meta_title: "FilmMate — Film Light Meter",
      meta_description:
        "FilmMate is a light meter for film photography: real-time EV, aperture/shutter priority, and camera & film management. Metering stays on your device.",
      og_title: "FilmMate — Film Light Meter",
      og_description: "Load the film. Nail the frame. Real-time metering for film cameras.",
      nav_meter: "Meter",
      nav_gear: "Gear",
      nav_privacy: "Privacy",
      nav_get: "Get the App",
      hero_h1: "Load the film. Nail the frame.",
      hero_lede:
        "Real-time metering built for film cameras. Aperture, shutter, and film ISO—figured out before you press the shutter.",
      hero_cta_store: "Get on the App Store",
      hero_cta_more: "See what it does",
      meter_eyebrow: "Live metering",
      meter_h2: "See the light—don’t guess it",
      meter_lede:
        "Use the rear camera to read ambient brightness, calculate EV100, and show over/underexposure cues. Tap the viewfinder to move the metering point.",
      meter_f1_t: "Average · Center · Spot",
      meter_f1_d: "Cycle three metering modes. Center-weighted emphasizes the middle of the frame.",
      meter_f2_t: "Meter lock",
      meter_f2_d: "Lock the reading so exposure doesn’t drift while you recompose.",
      meter_f3_t: "Sunny 16 reference",
      meter_f3_d: "Match classic daylight steps—sunny, overcast, shade, and more.",
      panel_status: "Normal",
      panel_avg: "Avg",
      panel_center: "Center",
      panel_spot: "Spot",
      exp_eyebrow: "Exposure control",
      exp_h2: "Shoot the way you already think",
      exp_lede:
        "Aperture priority, shutter priority, or manual. Compensation, ND, and focal length are adjustable—and suggested shutters respect your body’s range.",
      exp_1_t: "Aperture / shutter / manual",
      exp_1_d: "Hold one side; solve the other—or set both yourself.",
      exp_2_t: "±3 EV compensation",
      exp_2_d: "Third-stop steps to protect highlights or lift shadows.",
      exp_3_t: "ND 0–10 stops",
      exp_3_d: "Fold filter density into the exposure suggestion.",
      exp_4_t: "Focal length assist",
      exp_4_d: "Tune for the lens you’re on, and lock the reading when needed.",
      gear_eyebrow: "Cameras & film",
      gear_h2: "Your body and this roll",
      gear_lede:
        "Add the film cameras and stocks you use. Switch them on the meter; optionally sync ISO to the active film. Suggested shutters stay within the body’s range.",
      gear_f1_t: "Brand catalogs",
      gear_f1_d: "Pick models from camera and film brand lists to build your library.",
      gear_f2_t: "Shutter range",
      gear_f2_d: "Respect shortest/longest speeds and flash sync.",
      gear_f3_t: "Film ISO",
      gear_f3_d: "Color negative, B&W, slide, cinema—carry ISO into the meter.",
      local_eyebrow: "On-device first",
      local_h2: "Metering stays on your phone",
      local_lede:
        "Brightness and exposure math run locally. Metering frames aren’t uploaded. No account, no ads, no analytics SDK.",
      local_fine:
        "Catalog thumbnails may load from public image sources for display only and are not linked to your identity. See {{link}}.",
      privacy_policy: "Privacy Policy",
      terms_of_use: "Terms of Use",
      dl_h2: "Pocket metering for film",
      dl_cta: "Coming to the App Store",
      dl_waiting: "Available after launch",
      dl_fine:
        "Phone metering varies by device and conditions. Results are a guide—not a substitute for a dedicated light meter.",
      footer_subtitle: "Film companion",
      footer_copy: "© 2026 FilmMate",
      legal_back: "← Back to home",
      legal_privacy_title: "Privacy Policy",
      legal_terms_title: "Terms of Use",
      legal_missing: "Document unavailable.",
      lang_label: "Language",
    },

    "zh-Hans": {
      meta_title: "FilmMate · 胶片助手",
      meta_description:
        "FilmMate 是面向胶片摄影的手机测光工具：实时 EV、光圈/快门优先、相机与胶卷管理。测光在本地完成。",
      og_title: "FilmMate · 胶片助手",
      og_description: "卷上胶片，测准这一格。为胶片机准备的实时测光。",
      nav_meter: "测光",
      nav_gear: "器材",
      nav_privacy: "隐私",
      nav_get: "获取 App",
      hero_h1: "卷上胶片，测准这一格",
      hero_lede: "为胶片机准备的实时测光。光圈、快门、胶卷感光度，在按下快门前就算清楚。",
      hero_cta_store: "在 App Store 获取",
      hero_cta_more: "看看能做什么",
      meter_eyebrow: "实时测光",
      meter_h2: "看见光线，而不是猜",
      meter_lede:
        "用后置相机读取环境亮度，计算 EV100，并给出过曝 / 欠曝提示。点按取景框即可切换测光位置。",
      meter_f1_t: "平均 · 中央 · 点测",
      meter_f1_d: "三种测光方式循环切换，中央重点对画面中心区域加权。",
      meter_f2_t: "测光锁定",
      meter_f2_d: "锁定当前读数，构图时不必跟着光线跳来跳去。",
      meter_f3_t: "Sunny 16 参考",
      meter_f3_d: "按经典日间阶梯对照晴天、阴天、阴影等场景。",
      panel_status: "正常",
      panel_avg: "平均",
      panel_center: "中央",
      panel_spot: "点测",
      exp_eyebrow: "曝光控制",
      exp_h2: "按你的拍摄习惯来",
      exp_lede: "光圈优先、快门优先或手动。补偿、ND 与焦段都可调，建议快门会参考你机身的可用范围。",
      exp_1_t: "光圈 / 快门 / 手动",
      exp_1_d: "固定一档，算出另一档；或完全自己定。",
      exp_2_t: "±3 EV 曝光补偿",
      exp_2_d: "以 1/3 档步进，为亮部或暗部留余地。",
      exp_3_t: "ND 0–10 档",
      exp_3_d: "把滤镜减光算进曝光建议里。",
      exp_4_t: "焦段辅助",
      exp_4_d: "按拍摄焦段微调，并可锁定焦距读数。",
      gear_eyebrow: "相机与胶卷",
      gear_h2: "你的机身与这卷底片",
      gear_lede:
        "添加常用胶片机与胶卷。测光页可一键切换；开启联动后，ISO 跟随当前胶卷。建议快门会落在机身快门范围内。",
      gear_f1_t: "品牌目录",
      gear_f1_d: "从相机与胶卷品牌列表中挑选型号，建立「我的」清单。",
      gear_f2_t: "快门范围",
      gear_f2_d: "参考机身最短 / 最长快门与闪光同步速度。",
      gear_f3_t: "胶卷 ISO",
      gear_f3_d: "彩色负片、黑白、反转、电影卷——感光度带到测光页。",
      local_eyebrow: "本地优先",
      local_h2: "测光留在你的手机里",
      local_lede: "画面亮度与曝光参数在设备本地计算，不上传测光画面。无需注册账号，不含广告与行为分析 SDK。",
      local_fine: "目录示意图可能从公开图源加载缩略图，仅用于界面展示，不关联个人身份。详见{{link}}。",
      privacy_policy: "隐私政策",
      terms_of_use: "用户协议",
      dl_h2: "把测光装进口袋",
      dl_cta: "即将登陆 App Store",
      dl_waiting: "上架后可在此下载",
      dl_fine: "手机测光受机型与环境影响，结果仅供参考，不能替代专业测光表。",
      footer_subtitle: "胶片助手",
      footer_copy: "© 2026 FilmMate",
      legal_back: "← 返回首页",
      legal_privacy_title: "隐私政策",
      legal_terms_title: "用户协议",
      legal_missing: "文档暂不可用。",
      lang_label: "语言",
    },

    "zh-Hant": {
      meta_title: "FilmMate · 膠片助手",
      meta_description:
        "FilmMate 是面向膠片攝影的手機測光工具：即時 EV、光圈/快門優先、相機與膠卷管理。測光在本機完成。",
      og_title: "FilmMate · 膠片助手",
      og_description: "捲上膠片，測準這一格。為膠片機準備的即時測光。",
      nav_meter: "測光",
      nav_gear: "器材",
      nav_privacy: "隱私",
      nav_get: "取得 App",
      hero_h1: "捲上膠片，測準這一格",
      hero_lede: "為膠片機準備的即時測光。光圈、快門、膠卷感光度，在按下快門前就算清楚。",
      hero_cta_store: "在 App Store 取得",
      hero_cta_more: "看看能做什麼",
      meter_eyebrow: "即時測光",
      meter_h2: "看見光線，而不是猜",
      meter_lede:
        "用後置相機讀取環境亮度，計算 EV100，並給出過曝 / 欠曝提示。點一下取景框即可切換測光位置。",
      meter_f1_t: "平均 · 中央 · 點測",
      meter_f1_d: "三種測光方式循環切換，中央重點對畫面中心區域加權。",
      meter_f2_t: "測光鎖定",
      meter_f2_d: "鎖定目前讀數，構圖時不必跟著光線跳動。",
      meter_f3_t: "Sunny 16 參考",
      meter_f3_d: "按經典日間階梯對照晴天、陰天、陰影等場景。",
      panel_status: "正常",
      panel_avg: "平均",
      panel_center: "中央",
      panel_spot: "點測",
      exp_eyebrow: "曝光控制",
      exp_h2: "依你的拍攝習慣來",
      exp_lede: "光圈優先、快門優先或手動。補償、ND 與焦段都可調，建議快門會參考你機身的可用範圍。",
      exp_1_t: "光圈 / 快門 / 手動",
      exp_1_d: "固定一檔，算出另一檔；或完全自己定。",
      exp_2_t: "±3 EV 曝光補償",
      exp_2_d: "以 1/3 檔步進，為亮部或暗部留餘地。",
      exp_3_t: "ND 0–10 檔",
      exp_3_d: "把濾鏡減光算進曝光建議裡。",
      exp_4_t: "焦段輔助",
      exp_4_d: "依拍攝焦段微調，並可鎖定焦距讀數。",
      gear_eyebrow: "相機與膠卷",
      gear_h2: "你的機身與這卷底片",
      gear_lede:
        "新增常用膠片機與膠卷。測光頁可一鍵切換；開啟聯動後，ISO 跟隨目前膠卷。建議快門會落在機身快門範圍內。",
      gear_f1_t: "品牌目錄",
      gear_f1_d: "從相機與膠卷品牌列表中挑選型號，建立「我的」清單。",
      gear_f2_t: "快門範圍",
      gear_f2_d: "參考機身最短 / 最長快門與閃光同步速度。",
      gear_f3_t: "膠卷 ISO",
      gear_f3_d: "彩色負片、黑白、反轉、電影卷——感光度帶到測光頁。",
      local_eyebrow: "本機優先",
      local_h2: "測光留在你的手機裡",
      local_lede: "畫面亮度與曝光參數在裝置本機計算，不上傳測光畫面。無需註冊帳號，不含廣告與行為分析 SDK。",
      local_fine: "目錄示意圖可能從公開圖源載入縮圖，僅用於介面展示，不關聯個人身分。詳見{{link}}。",
      privacy_policy: "隱私權政策",
      terms_of_use: "使用者協議",
      dl_h2: "把測光裝進口袋",
      dl_cta: "即將登陸 App Store",
      dl_waiting: "上架後可在此下載",
      dl_fine: "手機測光受機型與環境影響，結果僅供參考，不能替代專業測光表。",
      footer_subtitle: "膠片助手",
      footer_copy: "© 2026 FilmMate",
      legal_back: "← 返回首頁",
      legal_privacy_title: "隱私權政策",
      legal_terms_title: "使用者協議",
      legal_missing: "文件暫不可用。",
      lang_label: "語言",
    },

    ja: {
      meta_title: "FilmMate — フィルム測光",
      meta_description:
        "FilmMate はフィルム撮影向けのスマートフォン測光アプリ。リアルタイム EV、絞り/シャッター優先、カメラとフィルム管理。測光は端末内で完結します。",
      og_title: "FilmMate — フィルム測光",
      og_description: "フィルムを巻いて、このコマを測る。フィルムカメラのためのリアルタイム測光。",
      nav_meter: "測光",
      nav_gear: "機材",
      nav_privacy: "プライバシー",
      nav_get: "アプリを入手",
      hero_h1: "フィルムを巻いて、このコマを測る",
      hero_lede:
        "フィルムカメラのためのリアルタイム測光。絞り・シャッター・フィルム感度を、シャッターを切る前に把握。",
      hero_cta_store: "App Store で入手",
      hero_cta_more: "できることを見る",
      meter_eyebrow: "リアルタイム測光",
      meter_h2: "光を見て、勘に頼らない",
      meter_lede:
        "背面カメラで環境光を読み取り、EV100 を算出し、オーバー/アンダーを表示。ファインダーをタップして測光位置を移動。",
      meter_f1_t: "平均 · 中央重点 · スポット",
      meter_f1_d: "3つの測光モードを切り替え。中央重点は画面中央を重視します。",
      meter_f2_t: "測光ロック",
      meter_f2_d: "読み取りを固定し、フレーミング中の変動を防ぎます。",
      meter_f3_t: "Sunny 16 参考",
      meter_f3_d: "晴天・曇り・日陰など、古典的な昼光ステップに対応。",
      panel_status: "適正",
      panel_avg: "平均",
      panel_center: "中央",
      panel_spot: "スポット",
      exp_eyebrow: "露出コントロール",
      exp_h2: "いつもの撮り方のまま",
      exp_lede:
        "絞り優先・シャッター優先・マニュアル。補正、ND、焦点距離も調整可能。推奨シャッターはボディの範囲を尊重します。",
      exp_1_t: "絞り / シャッター / マニュアル",
      exp_1_d: "一方を固定してもう一方を算出。または両方を自分で設定。",
      exp_2_t: "±3 EV 露出補正",
      exp_2_d: "1/3段ステップでハイライトやシャドウに余裕を。",
      exp_3_t: "ND 0–10段",
      exp_3_d: "フィルター減光を露出提案に反映。",
      exp_4_t: "焦点距離アシスト",
      exp_4_d: "使用レンズに合わせて微調整し、必要ならロック。",
      gear_eyebrow: "カメラとフィルム",
      gear_h2: "あなたのボディと、このロール",
      gear_lede:
        "よく使うフィルムカメラとフィルムを追加。測光画面で切替、ISO を使用中フィルムに連動可能。推奨シャッターはボディ範囲内。",
      gear_f1_t: "ブランドカタログ",
      gear_f1_d: "カメラ/フィルムのブランド一覧から機種を選び、マイリストを作成。",
      gear_f2_t: "シャッター範囲",
      gear_f2_d: "最短/最長速度とシンクロ速度を参照。",
      gear_f3_t: "フィルム ISO",
      gear_f3_d: "カラーネガ、白黒、リバーサル、シネマ—感度を測光へ。",
      local_eyebrow: "端末内優先",
      local_h2: "測光はスマホの中に",
      local_lede:
        "明るさと露出計算は端末内で実行。測光映像はアップロードしません。アカウント不要、広告・分析 SDK なし。",
      local_fine:
        "カタログ画像は表示のため公開図源から読み込む場合があり、個人の識別には使いません。詳しくは{{link}}。",
      privacy_policy: "プライバシーポリシー",
      terms_of_use: "利用規約",
      dl_h2: "ポケットの測光計",
      dl_cta: "App Store に近日公開",
      dl_waiting: "公開後にこちらから",
      dl_fine: "スマホ測光は機種や条件で差があります。結果は参考であり、専用露出計の代替ではありません。",
      footer_subtitle: "フィルムコンパニオン",
      footer_copy: "© 2026 FilmMate",
      legal_back: "← ホームに戻る",
      legal_privacy_title: "プライバシーポリシー",
      legal_terms_title: "利用規約",
      legal_missing: "文書を表示できません。",
      lang_label: "言語",
    },

    ko: {
      meta_title: "FilmMate — 필름 측광",
      meta_description:
        "FilmMate는 필름 촬영을 위한 스마트폰 측광 앱입니다. 실시간 EV, 조리개/셔터 우선, 카메라·필름 관리. 측광은 기기에서 처리됩니다.",
      og_title: "FilmMate — 필름 측광",
      og_description: "필름을 감고, 이 컷을 측광하세요. 필름 카메라용 실시간 측광.",
      nav_meter: "측광",
      nav_gear: "장비",
      nav_privacy: "개인정보",
      nav_get: "앱 받기",
      hero_h1: "필름을 감고, 이 컷을 측광하세요",
      hero_lede:
        "필름 카메라를 위한 실시간 측광. 조리개·셔터·필름 감도를 셔터를 누르기 전에 파악하세요.",
      hero_cta_store: "App Store에서 받기",
      hero_cta_more: "기능 살펴보기",
      meter_eyebrow: "실시간 측광",
      meter_h2: "빛을 보고, 감으로 찍지 마세요",
      meter_lede:
        "후면 카메라로 환경 광량을 읽고 EV100을 계산하며 과다/부족을 표시합니다. 뷰파인더를 탭해 측광 위치를 옮기세요.",
      meter_f1_t: "평균 · 중앙 · 스팟",
      meter_f1_d: "세 가지 측광 모드를 전환합니다. 중앙 중점은 화면 가운데를 강조합니다.",
      meter_f2_t: "측광 잠금",
      meter_f2_d: "값을 잠가 구도를 바꿀 때 노출이 흔들리지 않게 합니다.",
      meter_f3_t: "Sunny 16 참고",
      meter_f3_d: "맑음·흐림·그늘 등 고전적인 주광 단계를 대조합니다.",
      panel_status: "정상",
      panel_avg: "평균",
      panel_center: "중앙",
      panel_spot: "스팟",
      exp_eyebrow: "노출 제어",
      exp_h2: "익숙한 촬영 방식 그대로",
      exp_lede:
        "조리개 우선, 셔터 우선 또는 수동. 보정·ND·초점 거리를 조절할 수 있고, 추천 셔터는 바디 범위를 따릅니다.",
      exp_1_t: "조리개 / 셔터 / 수동",
      exp_1_d: "한쪽을 고정하고 다른 쪽을 계산하거나, 둘 다 직접 설정하세요.",
      exp_2_t: "±3 EV 노출 보정",
      exp_2_d: "1/3스톱 단위로 하이라이트나 그림자에 여유를 둡니다.",
      exp_3_t: "ND 0–10스톱",
      exp_3_d: "필터 감광을 노출 제안에 반영합니다.",
      exp_4_t: "초점 거리 보조",
      exp_4_d: "사용 렌즈에 맞춰 미세 조정하고 필요 시 잠급니다.",
      gear_eyebrow: "카메라와 필름",
      gear_h2: "내 바디와 이 롤",
      gear_lede:
        "자주 쓰는 필름 카메라와 필름을 추가하세요. 측광 화면에서 전환하고 ISO를 사용 중 필름에 연동할 수 있습니다. 추천 셔터는 바디 범위 안입니다.",
      gear_f1_t: "브랜드 카탈로그",
      gear_f1_d: "카메라·필름 브랜드 목록에서 모델을 골라 내 목록을 만듭니다.",
      gear_f2_t: "셔터 범위",
      gear_f2_d: "최단/최장 속도와 싱크로 속도를 참고합니다.",
      gear_f3_t: "필름 ISO",
      gear_f3_d: "컬러 네거티브, 흑백, 슬라이드, 시네마—감도를 측광으로.",
      local_eyebrow: "기기 우선",
      local_h2: "측광은 휴대폰 안에",
      local_lede:
        "밝기와 노출 계산은 기기에서 이뤄지며 측광 화면은 업로드되지 않습니다. 계정 없음, 광고·분석 SDK 없음.",
      local_fine:
        "카탈로그 썸네일은 표시용으로 공개 이미지 소스에서 불러올 수 있으며 개인 식별에 사용되지 않습니다. 자세한 내용: {{link}}.",
      privacy_policy: "개인정보 처리방침",
      terms_of_use: "이용약관",
      dl_h2: "주머니 속 측광",
      dl_cta: "App Store 곧 출시",
      dl_waiting: "출시 후 여기에서 받기",
      dl_fine: "스마트폰 측광은 기기와 환경에 따라 달라집니다. 결과는 참고용이며 전용 노출계를 대체하지 않습니다.",
      footer_subtitle: "필름 컴패니언",
      footer_copy: "© 2026 FilmMate",
      legal_back: "← 홈으로",
      legal_privacy_title: "개인정보 처리방침",
      legal_terms_title: "이용약관",
      legal_missing: "문서를 표시할 수 없습니다.",
      lang_label: "언어",
    },
  };

  function normalizeTag(tag) {
    if (!tag) return null;
    const raw = String(tag).replace(/_/g, "-");
    const lower = raw.toLowerCase();
    if (lower === "zh-hans" || lower.startsWith("zh-hans") || lower === "zh-cn" || lower === "zh-sg") {
      return "zh-Hans";
    }
    if (
      lower === "zh-hant" ||
      lower.startsWith("zh-hant") ||
      lower === "zh-tw" ||
      lower === "zh-hk" ||
      lower === "zh-mo"
    ) {
      return "zh-Hant";
    }
    if (lower === "zh") return "zh-Hans";
    if (lower.startsWith("ja")) return "ja";
    if (lower.startsWith("ko")) return "ko";
    if (lower.startsWith("en")) return "en";
    const base = lower.split("-")[0];
    if (base === "ja") return "ja";
    if (base === "ko") return "ko";
    if (base === "en") return "en";
    return null;
  }

  function detectLocale() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED.includes(saved)) return saved;
    } catch (_) {}

    const candidates = [];
    if (Array.isArray(navigator.languages)) candidates.push(...navigator.languages);
    if (navigator.language) candidates.push(navigator.language);

    for (const tag of candidates) {
      const n = normalizeTag(tag);
      if (n && SUPPORTED.includes(n)) return n;
    }
    return "en";
  }

  let current = "en";

  function t(key) {
    const table = STRINGS[current] || STRINGS.en;
    return table[key] ?? STRINGS.en[key] ?? key;
  }

  function setLocale(locale, { persist = true } = {}) {
    current = SUPPORTED.includes(locale) ? locale : "en";
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, current);
      } catch (_) {}
    }
    apply();
    global.dispatchEvent(new CustomEvent("filmmate:locale", { detail: { locale: current } }));
  }

  function apply() {
    document.documentElement.lang = current;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const value = t(key);
      if (el.tagName === "META") {
        if (el.getAttribute("property") || el.getAttribute("name") === "description") {
          el.setAttribute("content", value);
        }
      } else if (el.tagName === "TITLE") {
        el.textContent = value;
      } else {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      const linkLabel = t(el.getAttribute("data-i18n-link") || "privacy_policy");
      const href = el.getAttribute("data-i18n-href") || "privacy.html";
      const html = t(key).replace(
        "{{link}}",
        `<a href="${href}">${linkLabel}</a>`
      );
      el.innerHTML = html;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      // format: data-i18n-attr="aria-label:lang_label"
      const spec = el.getAttribute("data-i18n-attr");
      if (!spec) return;
      spec.split(";").forEach((part) => {
        const [attr, key] = part.split(":").map((s) => s.trim());
        if (attr && key) el.setAttribute(attr, t(key));
      });
    });

    const select = document.getElementById("lang-select");
    if (select && select.value !== current) select.value = current;
  }

  function init() {
    current = detectLocale();
    apply();

    const select = document.getElementById("lang-select");
    if (select) {
      select.value = current;
      select.addEventListener("change", () => setLocale(select.value));
    }
  }

  global.FilmMateI18n = {
    SUPPORTED,
    STRINGS,
    t,
    detectLocale,
    setLocale,
    apply,
    init,
    get locale() {
      return current;
    },
  };
})(window);
