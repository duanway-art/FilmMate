/**
 * FilmMate website i18n
 * Locales: en (default), zh-Hans, zh-Hant, ja, ko
 * Auto-detect from navigator.languages; unknown → en
 */
(function (global) {
  const SUPPORTED = ["en", "zh-Hans", "zh-Hant", "ja", "ko"];
  const STORAGE_KEY = "filmmate.site.lang";

  const STRINGS = {
    "en": {
      "support": "Support",
      "dl_cta": "Get FilmMate on the App Store",
      "lang_label": "Language",
      "meta_title": "FilmMate · Film light meter and photo journal",
      "meta_description": "Meter on iPhone, check exposure on Apple Watch and log every frame. Match your scans to lens and exposure settings when your film comes back.",
      "nav_meter": "Light meter",
      "nav_gear": "Film journal",
      "nav_get": "Get the app",
      "preview": "2.0.0 preview",
      "line1": "Meter the light.",
      "line2": "Log each frame.",
      "hero_lede": "What shutter speed works at f/8? Which lens did you use for frame 12? FilmMate puts a light meter and a film journal in your pocket.",
      "hero_cta_more": "Explore features",
      "store_note": "Check the App Store for the version available to download.",
      "alt_meter": "FilmMate on iPhone showing 1/125 second at f/8",
      "alt_watch": "Apple Watch displaying the same locked exposure",
      "alt_journal": "A roll of Kodak Gold 200 with a reference photo and settings for frame 11",
      "gear_eyebrow": "Film journal",
      "gear_h2": "Remember frame 11?",
      "gear_lede": "Pick your camera and film. After each shot, tap Log frame to save the aperture, shutter speed, lens and exposure index with the frame number.",
      "gear_f1_t": "Track each roll",
      "gear_f1_d": "Set a different EI for each roll, even if the stock is the same. A Home Screen widget shows the current roll and remaining frames.",
      "gear_f2_t": "Match your scans",
      "gear_f2_d": "Add notes, a reference photo or a location. When your scans come back, match them to frames to look up your settings.",
      "gear_f3_t": "Take your notes with you",
      "gear_f3_d": "Export a CSV or PDF, or save a JPEG copy with your exposure settings in the EXIF data. Your original stays intact.",
      "meter_eyebrow": "Metering and composition",
      "meter_h2": "From daylight to long exposures",
      "exp_1_t": "Meter, lock and recompose",
      "exp_1_d": "Open the meter in aperture priority, shutter priority or manual mode. Lock the reading to recompose. In backlight, compare highlights and shadows with zone readings and a histogram.",
      "exp_2_t": "Work with your camera",
      "exp_2_d": "Account for exposure compensation and ND filters. Preview 35mm, half-frame, 6×6 or 6×7 framing. Enter a distance for depth of field and hyperfocal estimates, or measure with LiDAR on supported devices.",
      "exp_3_t": "Time long exposures",
      "exp_3_d": "Correct for reciprocity failure on supported films or set a custom exponent. FilmMate tells you when no curve is available. Start the timer and operate the shutter yourself.",
      "exp_4_t": "Glance at your wrist",
      "exp_4_d": "While FilmMate meters in the foreground on iPhone, use your paired Apple Watch to check or lock the reading and see your film and remaining frames.",
      "local_h2": "Your journal stays on your device by default",
      "local_lede": "No account or ads. Metering runs on iPhone. You decide whether to save reference photos, attach locations or sync to a folder.",
      "dl_h2": "Ready for your next roll?",
      "dl_fine": "Requires iOS 17 or later. The companion watch app requires watchOS 10 or later. Meter readings and depth of field estimates are a guide.",
      "local_fine": "Catalog thumbnails may load from public image sources for display only and are not linked to your identity. See {{link}}.",
      "privacy_policy": "Privacy Policy",
      "terms_of_use": "Terms of Use",
      "footer_subtitle": "Film companion",
      "footer_copy": "© 2026 FilmMate",
      "legal_back": "← Back to home",
      "legal_privacy_title": "Privacy Policy",
      "legal_terms_title": "Terms of Use",
      "legal_missing": "Document unavailable.",
      "help_title": "How can we help?",
      "help_intro": "Tell us your device model, system and FilmMate versions, what you tried and what happened. Please leave out private photos and location data.",
      "q1": "Why is there no reading?",
      "a1": "In Settings, allow FilmMate to use the camera. Return to the meter, point it at a well-lit scene and wait for the exposure to settle. Unlock the reading to measure again.",
      "q2": "How do I advance the frame number?",
      "a2": "Load a roll for the current camera. After you take a shot, tap Log frame. Metering alone does not advance the roll. You can undo the most recent entry from the roll details.",
      "q3": "Why is my watch showing a previous reading?",
      "a3": "Open the meter on your paired iPhone and keep it in the foreground. Open FilmMate on Apple Watch. A gray value with a timestamp is a previous reading. Wait for the live indicator before using it.",
      "q4": "How do I keep a backup?",
      "a4": "Export your journal from Settings before moving devices. Store backups in a private folder. They can include saved locations and reference images."
    },
    "zh-Hans": {
      "support": "技术支持",
      "dl_cta": "在 App Store 下载",
      "lang_label": "语言",
      "meta_title": "胶片助手 FilmMate · 胶片测光表与拍摄笔记",
      "meta_description": "用 iPhone 测光，在 Apple Watch 查看光圈与快门。按张号记录每次曝光，冲洗后把扫描件与拍摄参数一一对上。",
      "nav_meter": "测光工具",
      "nav_gear": "拍摄笔记",
      "nav_get": "下载",
      "preview": "2.0.0 功能预览",
      "line1": "拍前测光，",
      "line2": "拍后逐张回看。",
      "hero_lede": "这束光下，f/8 该用多快的快门？冲扫回来，第 12 张用的是哪支镜头？胶片助手把测光表和拍摄笔记放在一起。",
      "hero_cta_more": "了解功能",
      "store_note": "可下载的版本以 App Store 为准。",
      "alt_meter": "iPhone 测光界面，光圈 f/8，建议快门 1/125 秒",
      "alt_watch": "Apple Watch 已锁定同一组曝光读数",
      "alt_journal": "Kodak Gold 200 胶卷逐张记录，含第 11 张的参考图和参数",
      "gear_eyebrow": "逐张记录",
      "gear_h2": "一卷拍完，还记得第 11 张吗？",
      "gear_lede": "选好机身和胶卷，每拍完一张，轻点「记一张」。光圈、快门、镜头和曝光指数 EI 都会存到对应的张号下。",
      "gear_f1_t": "按卷管理",
      "gear_f1_d": "同一款胶卷也可以分别设置 EI。桌面小组件随时显示当前胶卷和剩余张数。",
      "gear_f2_t": "把扫描件对上张号",
      "gear_f2_d": "加上备注、参考图或位置。拿到冲扫图后，按张号关联扫描件，回看当时的设置。",
      "gear_f3_t": "带着参数导出",
      "gear_f3_d": "拍摄记录可以导出为 CSV 或 PDF，也能把参数写入 JPEG 副本，保留原图。",
      "meter_eyebrow": "测光与构图",
      "meter_h2": "从第一束光到长曝光",
      "exp_1_t": "先测光，再构图",
      "exp_1_d": "打开就能测光。选光圈优先、快门优先或手动模式，锁定读数后再构图。逆光时，用分区测光和直方图比较高光与阴影。",
      "exp_2_t": "按手里的器材选档位",
      "exp_2_d": "计入曝光补偿和 ND 滤镜，预览 135、半格、6×6 或 6×7 画幅。输入距离估算景深与超焦距，支持 LiDAR 的设备还能辅助测距。",
      "exp_3_t": "长曝光，少算一步",
      "exp_3_d": "按胶片的倒易律失效曲线修正曝光时间，也可以自定义指数。没有适用曲线时会明确提示。开始倒计时后，由你操作相机快门。",
      "exp_4_t": "抬腕查看光圈与快门",
      "exp_4_d": "iPhone 在前台测光时，可用配对的 Apple Watch 查看或锁定读数，核对当前胶卷和剩余张数。",
      "local_h2": "拍摄记录默认留在本机",
      "local_lede": "无需注册，没有广告。测光在 iPhone 上完成。是否保存参考图、附加位置或开启文件夹同步，由你决定。",
      "dl_h2": "下一卷，从测光开始。",
      "dl_fine": "需要 iOS 17 或更高版本。配套手表应用需要 watchOS 10 或更高版本。测光与景深估算仅供参考。",
      "local_fine": "目录示意图可能从公开图源加载缩略图，仅用于界面展示，不关联个人身份。详见{{link}}。",
      "privacy_policy": "隐私政策",
      "terms_of_use": "用户协议",
      "footer_subtitle": "胶片助手",
      "footer_copy": "© 2026 FilmMate",
      "legal_back": "← 返回首页",
      "legal_privacy_title": "隐私政策",
      "legal_terms_title": "用户协议",
      "legal_missing": "文档暂不可用。",
      "help_title": "遇到问题了？",
      "help_intro": "请说明设备型号、系统和应用版本、操作步骤以及遇到的现象。无需发送私人照片、位置或整份拍摄记录。",
      "q1": "为什么测光没有读数？",
      "a1": "请在系统设置中允许胶片助手访问相机。回到测光页，将手机对准有光的场景，等待曝光稳定。想重新测光时，请先解除读数锁定。",
      "q2": "拍完一张后，张号怎么没变？",
      "a2": "先为当前机身装卷，拍完后在测光页轻点「记一张」。单独测光不会推进张号。误记后可以在胶卷详情中撤销最后一张。",
      "q3": "手表为何显示上次读数？",
      "a3": "让配对的 iPhone 停留在测光页，再在 Apple Watch 上打开胶片助手。带时间的灰色数字是历史读数，请等到恢复实时显示再使用。",
      "q4": "怎么备份拍摄记录？",
      "a4": "换设备前，在设置的拍摄记录与备份中导出备份，存到私有文件夹。备份可能包含参考图和已添加的位置，请谨慎分享。"
    },
    "zh-Hant": {
      "support": "技術支援",
      "dl_cta": "在 App Store 下載",
      "lang_label": "語言",
      "meta_title": "膠片助手 FilmMate · 底片測光表與拍攝筆記",
      "meta_description": "用 iPhone 測光，在 Apple Watch 查看光圈與快門。依格數記下每次曝光，沖洗後將掃描檔與拍攝設定一一對上。",
      "nav_meter": "測光工具",
      "nav_gear": "拍攝筆記",
      "nav_get": "下載",
      "preview": "2.0.0 功能預覽",
      "line1": "拍前測光，",
      "line2": "拍後逐格回看。",
      "hero_lede": "這道光下，f/8 該用多快的快門？底片沖洗回來，第 12 格用的是哪顆鏡頭？膠片助手把測光表和拍攝筆記放在一起。",
      "hero_cta_more": "探索功能",
      "store_note": "可下載的版本以 App Store 為準。",
      "alt_meter": "iPhone 測光畫面，光圈 f/8，建議快門 1/125 秒",
      "alt_watch": "Apple Watch 已鎖定同一組曝光讀數",
      "alt_journal": "Kodak Gold 200 的逐格紀錄，含第 11 格的參考照片與設定",
      "gear_eyebrow": "逐格紀錄",
      "gear_h2": "拍完一捲，還記得第 11 格嗎？",
      "gear_lede": "選好機身與底片，拍完點一下，光圈、快門、鏡頭與曝光指數 EI 都會存到對應的格數。",
      "gear_f1_t": "每捲分開管理",
      "gear_f1_d": "相同底片也能為每一捲設定不同的 EI。主畫面小工具會顯示目前的底片與剩餘張數。",
      "gear_f2_t": "將掃描檔對上格數",
      "gear_f2_d": "加上備註、參考照片或位置。拿到沖掃檔案後，依格數配對，回看當時的曝光設定。",
      "gear_f3_t": "匯出拍攝設定",
      "gear_f3_d": "以 CSV 或 PDF 匯出紀錄，也能將參數寫入 JPEG 副本，保留原始檔。",
      "meter_eyebrow": "測光與構圖",
      "meter_h2": "從第一道光到長時間曝光",
      "exp_1_t": "先測光，再構圖",
      "exp_1_d": "打開就能測光。選擇光圈先決、快門先決或手動模式，鎖定讀數後再構圖。逆光時用分區測光與直方圖比較亮部與暗部。",
      "exp_2_t": "配合手上的器材",
      "exp_2_d": "計入曝光補償與 ND 減光鏡，預覽 135、半格、6×6 或 6×7 畫幅。輸入距離估算景深與超焦距，支援 LiDAR 的裝置也能輔助測距。",
      "exp_3_t": "為長時間曝光計時",
      "exp_3_d": "為支援的底片補償相反律失效，也能自訂指數。沒有適用曲線時會提示。啟動倒數後，由你操作相機快門。",
      "exp_4_t": "抬腕查看光圈與快門",
      "exp_4_d": "iPhone 在前景測光時，用配對的 Apple Watch 查看或鎖定讀數，確認目前的底片與剩餘張數。",
      "local_h2": "拍攝紀錄預設留在裝置上",
      "local_lede": "不用註冊，沒有廣告。iPhone 在本機測光。是否儲存參考照片、附加位置或啟用檔案夾同步，都由你決定。",
      "dl_h2": "下一捲，從測光開始。",
      "dl_fine": "需要 iOS 17 或以上版本。配套手錶 App 需要 watchOS 10 或以上版本。測光與景深估算僅供參考。",
      "local_fine": "目錄示意圖可能從公開圖源載入縮圖，僅用於介面展示，不關聯個人身分。詳見{{link}}。",
      "privacy_policy": "隱私權政策",
      "terms_of_use": "使用者協議",
      "footer_subtitle": "膠片助手",
      "footer_copy": "© 2026 FilmMate",
      "legal_back": "← 返回首頁",
      "legal_privacy_title": "隱私權政策",
      "legal_terms_title": "使用者協議",
      "legal_missing": "文件暫不可用。",
      "help_title": "需要協助嗎？",
      "help_intro": "請提供裝置型號、系統及 App 版本、操作步驟與遇到的狀況。請勿傳送私人照片、位置或完整拍攝紀錄。",
      "q1": "為什麼沒有測光讀數？",
      "a1": "請在系統設定中允許膠片助手使用相機。回到測光畫面，將手機對準有光的場景，等候曝光穩定。重新測光前請先解除鎖定。",
      "q2": "拍完一張後，格數為何沒變？",
      "a2": "先為目前的機身裝上底片，拍完後點一下「記一張」。單純測光不會推進格數。誤記時可以在底片詳情中復原最後一筆。",
      "q3": "為什麼手錶顯示上次讀數？",
      "a3": "讓配對的 iPhone 停留在測光畫面，再到 Apple Watch 開啟膠片助手。帶有時間的灰色數字是上次的讀數，請等到恢復即時顯示再使用。",
      "q4": "如何備份拍攝紀錄？",
      "a4": "更換裝置之前，請從設定中匯出拍攝紀錄備份並存入私人資料夾。備份可能包含參考照片與儲存的位置，請謹慎分享。"
    },
    "ja": {
      "support": "サポート",
      "dl_cta": "App Store でダウンロード",
      "lang_label": "言語",
      "meta_title": "FilmMate · フィルム露出計と撮影ノート",
      "meta_description": "iPhone で測光し、Apple Watch で露出を確認。撮影設定をコマごとに記録して、現像後のスキャン画像と照らし合わせられます。",
      "nav_meter": "露出計",
      "nav_gear": "撮影ノート",
      "nav_get": "入手",
      "preview": "2.0.0 プレビュー",
      "line1": "撮る前に測光。",
      "line2": "一コマずつ記録。",
      "hero_lede": "絞りが F8 ならシャッター速度は？ 12 コマ目に使ったレンズは？ FilmMate はフィルムのための露出計と撮影ノートをひとつにまとめました。",
      "hero_cta_more": "機能を見る",
      "store_note": "入手できるバージョンは App Store でご確認ください。",
      "alt_meter": "iPhone の測光画面。F8 で 1/125 秒を表示",
      "alt_watch": "同じ露出値を固定した Apple Watch の画面",
      "alt_journal": "Kodak Gold 200 の 11 コマ目の参考写真と撮影設定",
      "gear_eyebrow": "撮影ノート",
      "gear_h2": "11 コマ目の設定、覚えていますか？",
      "gear_lede": "カメラとフィルムを選び、撮影後にタップ。絞り、シャッター速度、レンズ、露光指数（EI）をコマ番号と一緒に記録します。",
      "gear_f1_t": "ロールごとに管理",
      "gear_f1_d": "同じ銘柄でもロールごとに EI を設定できます。ホーム画面のウィジェットで使用中のフィルムと残り枚数を確認できます。",
      "gear_f2_t": "スキャン画像と照合",
      "gear_f2_d": "メモや参考写真、位置情報を追加。現像後はコマ番号にスキャン画像を紐づけて、撮影時の設定を振り返れます。",
      "gear_f3_t": "記録を書き出す",
      "gear_f3_d": "CSV や PDF で書き出せます。元画像を残したまま、撮影設定を EXIF に加えた JPEG のコピーも保存できます。",
      "meter_eyebrow": "測光と構図",
      "meter_h2": "日中の撮影から長時間露光まで",
      "exp_1_t": "測光値を固定して構図を決める",
      "exp_1_d": "絞り優先、シャッター優先、マニュアルに対応。逆光では明部と暗部を測り、ゾーンとヒストグラムで明暗差を確認できます。",
      "exp_2_t": "手持ちの機材に合わせる",
      "exp_2_d": "露出補正や ND フィルターを考慮し、35mm、ハーフ、6×6、6×7 などの構図を確認。撮影距離から被写界深度と過焦点距離を計算できます。対応機種では LiDAR で測距できます。",
      "exp_3_t": "長時間露光を計る",
      "exp_3_d": "対応フィルムの相反則不軌を補正し、独自の指数も指定できます。補正データがない場合はお知らせします。タイマーに合わせてカメラのシャッターを操作してください。",
      "exp_4_t": "手首で測光値を確認",
      "exp_4_d": "iPhone で測光画面を開いている間、ペアリングした Apple Watch で測光値の確認や固定、フィルムと残り枚数の確認ができます。",
      "local_h2": "撮影記録は原則として端末に保存",
      "local_lede": "登録不要で広告もありません。測光は iPhone 内で行います。参考写真の保存、位置情報の追加、フォルダとの同期は任意です。",
      "dl_h2": "次の一本を FilmMate と。",
      "dl_fine": "iOS 17 以降が必要です。連携アプリには watchOS 10 以降が必要です。測光値と被写界深度は目安です。",
      "local_fine": "カタログ画像は表示のため公開図源から読み込む場合があり、個人の識別には使いません。詳しくは{{link}}。",
      "privacy_policy": "プライバシーポリシー",
      "terms_of_use": "利用規約",
      "footer_subtitle": "フィルムコンパニオン",
      "footer_copy": "© 2026 FilmMate",
      "legal_back": "← ホームに戻る",
      "legal_privacy_title": "プライバシーポリシー",
      "legal_terms_title": "利用規約",
      "legal_missing": "文書を表示できません。",
      "help_title": "お困りのときは",
      "help_intro": "機種、OS とアプリのバージョン、操作手順、発生した現象をお知らせください。個人の写真や位置情報は送らないでください。",
      "q1": "測光値が表示されません",
      "a1": "設定で FilmMate にカメラへのアクセスを許可します。測光画面に戻り、明るい場所に向けて露出が安定するまで待ちます。再測光の前に固定を解除してください。",
      "q2": "コマ番号が進みません",
      "a2": "使用中のカメラにフィルムを登録し、撮影後に「記録」をタップします。測光だけではコマ番号は進みません。直前の記録はロールの詳細画面から取り消せます。",
      "q3": "Apple Watch に前回の値が表示されます",
      "a3": "ペアリングした iPhone で測光画面を開いたまま、Apple Watch で FilmMate を開いてください。時刻付きのグレーの数字は前回の値です。現在の値に更新されるまでお待ちください。",
      "q4": "撮影記録をバックアップするには？",
      "a4": "機種変更の前に設定からバックアップを書き出し、非公開のフォルダに保存します。参考写真や撮影場所が含まれる場合があります。"
    },
    "ko": {
      "support": "고객 지원",
      "dl_cta": "App Store에서 다운로드",
      "lang_label": "언어",
      "meta_title": "FilmMate · 필름카메라 노출계와 촬영 노트",
      "meta_description": "iPhone으로 측광하고 Apple Watch에서 노출을 확인하세요. 컷마다 설정을 기록하고 현상 후 스캔한 사진과 연결할 수 있습니다.",
      "nav_meter": "노출계",
      "nav_gear": "촬영 노트",
      "nav_get": "받기",
      "preview": "2.0.0 미리보기",
      "line1": "빛을 재고,",
      "line2": "한 컷씩 기록하세요.",
      "hero_lede": "조리개가 f/8이라면 셔터 속도는? 12번째 컷에 쓴 렌즈는? FilmMate에 필름카메라 노출계와 촬영 노트를 함께 담았습니다.",
      "hero_cta_more": "기능 살펴보기",
      "store_note": "다운로드할 수 있는 버전은 App Store에서 확인하세요.",
      "alt_meter": "f/8에서 1/125초를 제안하는 iPhone 측광 화면",
      "alt_watch": "같은 노출값을 고정한 Apple Watch 화면",
      "alt_journal": "Kodak Gold 200의 11번째 컷에 저장한 참고 사진과 촬영 설정",
      "gear_eyebrow": "촬영 노트",
      "gear_h2": "11번째 컷의 설정이 기억나세요?",
      "gear_lede": "카메라와 필름을 고르고 촬영할 때마다 한 번씩 탭하세요. 조리개, 셔터 속도, 렌즈와 노출 지수(EI)가 컷 번호와 함께 저장됩니다.",
      "gear_f1_t": "필름 한 롤씩 관리",
      "gear_f1_d": "같은 종류의 필름도 롤마다 EI를 따로 지정할 수 있습니다. 홈 화면 위젯으로 현재 필름과 남은 컷 수를 확인하세요.",
      "gear_f2_t": "스캔한 사진과 연결",
      "gear_f2_d": "메모, 참고 사진이나 위치를 추가하세요. 현상 후에는 스캔한 사진을 컷 번호에 연결해 촬영 당시의 설정을 볼 수 있습니다.",
      "gear_f3_t": "기록 내보내기",
      "gear_f3_d": "CSV나 PDF로 내보내거나 촬영 설정을 EXIF에 담은 JPEG 사본을 저장하세요. 원본은 그대로 유지됩니다.",
      "meter_eyebrow": "측광과 구도",
      "meter_h2": "한낮의 촬영부터 장노출까지",
      "exp_1_t": "측광값을 고정하고 구도 잡기",
      "exp_1_d": "조리개 우선, 셔터 우선 또는 수동 모드로 시작하세요. 역광에서는 밝은 곳과 어두운 곳을 각각 측광하고 영역별 측광값과 히스토그램을 비교할 수 있습니다.",
      "exp_2_t": "장비에 맞게 설정",
      "exp_2_d": "노출 보정과 ND 필터를 반영하고 35mm, 하프 프레임, 6×6, 6×7 등의 구도를 미리 보세요. 거리를 입력해 피사계 심도와 과초점 거리를 추정하거나 지원 기기에서 LiDAR로 거리를 잴 수 있습니다.",
      "exp_3_t": "장노출 시간 계산",
      "exp_3_d": "지원 필름의 상반칙 불궤를 보정하거나 지수를 직접 설정하세요. 해당 곡선이 없으면 안내가 표시됩니다. 타이머를 시작하고 카메라 셔터를 직접 조작하세요.",
      "exp_4_t": "손목에서 노출 확인",
      "exp_4_d": "iPhone에서 측광 화면을 열어 둔 채 페어링한 Apple Watch로 측광값을 확인하거나 고정하고 필름과 남은 컷 수를 볼 수 있습니다.",
      "local_h2": "촬영 기록은 기본적으로 기기에 저장됩니다",
      "local_lede": "가입과 광고 없이 iPhone에서 측광합니다. 참고 사진 저장, 위치 추가, 폴더 동기화는 직접 선택할 수 있습니다.",
      "dl_h2": "다음 롤도 FilmMate와 함께하세요.",
      "dl_fine": "iOS 17 이상이 필요합니다. 연동 앱에는 watchOS 10 이상이 필요합니다. 측광값과 피사계 심도는 참고용입니다.",
      "local_fine": "카탈로그 썸네일은 표시용으로 공개 이미지 소스에서 불러올 수 있으며 개인 식별에 사용되지 않습니다. 자세한 내용: {{link}}.",
      "privacy_policy": "개인정보 처리방침",
      "terms_of_use": "이용약관",
      "footer_subtitle": "필름 컴패니언",
      "footer_copy": "© 2026 FilmMate",
      "legal_back": "← 홈으로",
      "legal_privacy_title": "개인정보 처리방침",
      "legal_terms_title": "이용약관",
      "legal_missing": "문서를 표시할 수 없습니다.",
      "help_title": "도움이 필요하신가요?",
      "help_intro": "기기 모델, 시스템과 앱 버전, 문제를 재현하는 방법을 알려 주세요. 개인 사진이나 위치 정보는 보내지 마세요.",
      "q1": "측광값이 표시되지 않아요",
      "a1": "설정에서 FilmMate의 카메라 접근을 허용하세요. 측광 화면에서 밝은 곳을 향하고 노출이 안정될 때까지 기다리세요. 다시 측광하려면 고정을 해제하세요.",
      "q2": "컷 번호가 바뀌지 않아요",
      "a2": "사용 중인 카메라에 필름을 넣고 촬영한 후 기록 버튼을 누르세요. 측광만 하면 컷 번호가 바뀌지 않습니다. 롤 상세 화면에서 마지막 기록을 취소할 수 있습니다.",
      "q3": "Apple Watch에 지난 측광값이 보여요",
      "a3": "페어링한 iPhone에서 측광 화면을 열어 둔 채 Apple Watch에서 FilmMate를 여세요. 시간이 표시된 회색 숫자는 이전 값입니다. 실시간 값으로 갱신될 때까지 기다리세요.",
      "q4": "촬영 기록을 백업하려면 어떻게 하나요?",
      "a4": "기기를 바꾸기 전에 설정에서 백업을 내보내 개인 폴더에 저장하세요. 참고 사진과 촬영 위치가 포함될 수 있습니다."
    }
  };

  function normalizeTag(tag) {
    if (!tag) return null;
    const raw = String(tag).replace(/_/g, "-");
    const lower = raw.toLowerCase();
    if (lower === "zh-hans" || lower.startsWith("zh-hans") || lower === "zh-cn" || lower === "zh-sg" || lower === "zh-my") {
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
