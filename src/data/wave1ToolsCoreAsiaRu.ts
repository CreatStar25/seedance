import type { ToolBodyPack, ToolRelatedTarget, Wave1ToolSlug } from './wave1Tools';

const IMG_I2V_AUDIO = 'https://img.seedance22.com/aiweb/seedance2-5-260623-1.png';
const IMG_EDIT_FREE = 'https://img.seedance22.com/aiweb/seedance2-260812-1.png';

const RELATED_TARGETS: Record<Wave1ToolSlug, ToolRelatedTarget[]> = {
  'image-to-video': [
    { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
    { collection: 'guide', slug: 'seedance-2-0-prompt-manual' },
    { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
  ],
  'video-editor': [
    { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
    { collection: 'blog', slug: 'seedance-2-5-launch-30s-50-assets-preview' },
    { collection: 'blog', slug: 'seedance-2-5-vs-2-0-pricing-comparison-guide' },
  ],
  'ai-voice-lip-sync': [
    { collection: 'guide', slug: 'seedance2-multi-shot-voice-consistency' },
    { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
    { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
  ],
  'free-online': [
    { collection: 'blog', slug: 'seedance-2-5-vs-2-0-pricing-comparison-guide' },
    { collection: 'blog', slug: 'seedance2-official-entry-guide' },
    { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
  ],
};

export const WAVE1_TOOLS_CORE_ASIA_RU: Record<
  Wave1ToolSlug,
  Record<'ja' | 'ko' | 'ru' | 'th' | 'vi', ToolBodyPack>
> = {
  'image-to-video': {
    ja: {
      badge: 'Seedance 2.5 画像から動画生成 & 30枚R2V参照',
      highlights: ['最大30枚の @Image 参照に対応', '開始・終了フレーム（首尾フレーム）精密制御', 'ネイティブ1080p • 4〜30秒連続生成'],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt: 'Seedance 2.5 の画像から動画生成と最大30枚のマルチモーダル画像参照ワークフロー',
      builder: {
        placeholder: 'カメラワーク、被写体の動き、@Image1 / @Image2 の役割分担を入力...',
        helperText: '下のプリセットを選ぶかプロンプトを調整して起動すると、そのまま Seedance 2.5 スタジオへ入力内容が引き継がれます。',
        modes: [
          {
            label: 'ポートレート動画化',
            tag: '単一写真 I2V',
            prompt: '@Image1 の人物の顔立ちと髪質を100%維持したまま、そよ風に髪が揺れ、自然にまばたきをして微笑む。夕暮れのやわらかな逆光、35mmレンズのゆっくりとしたドリーイン、1080pシネマティック質感。',
          },
          {
            label: 'EC商品プロモーション',
            tag: '文字崩れ防止',
            prompt: '@Image1 の香水ボトルの造形と正面ラベルの文字を完全に保持。濡れた黒スレート台の上でカメラが45度ゆっくり回り込み、繊細なミスト粒子とスタジオのリムライトが輝く高級広告カット。',
          },
          {
            label: '開始→終了フレーム接続',
            tag: 'キーフレーム遷移',
            prompt: '@Image1 の朝日が差し込む寝室から @Image2 の夕暮れの屋上シティビューへ、滑らかな連続カメラグライドでシームレスに遷移。自然な光変化を伴う12秒のワンカット映像。',
          },
          {
            label: '複数画像ロック R2V',
            tag: '30枚 @Image 参照',
            prompt: '@Image1 のキャラクターが @Image2 の衣装を着て、@Image4 の傘を差しながら @Image3 の雨夜のネオン路地を歩く。手持ちトラッキングショット、リアルな足音と雨音を同時生成。',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 画像から動画生成・マルチ画像参照スペック',
        subtitle: 'Seedance 2.5 Pro、2.5 Flash / Lite、2.0 における参照画像上限・キーフレーム制御・文字再現性を比較できます。',
        headers: ['機能・指標', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: '最大参照画像枚数', pro25: '最大30枚の @Image（各30MB以下）', flash25: '最大10枚の @Image', v20: '最大9枚' },
          { feature: 'マルチモーダル素材総数', pro25: '最大50素材（画像＋動画＋音声）', flash25: '最大12素材', v20: '最大12素材' },
          { feature: 'キーフレーム・被写体固定', pro25: '開始フレーム＋終了フレーム＋@Image アンカー', flash25: '開始・終了フレーム対応', v20: '基本的な開始・終了フレーム' },
          { feature: '1クリップの最大尺', pro25: '4秒〜30秒の連続生成', flash25: '4秒〜15秒の高速ドラフト', v20: '4秒〜15秒' },
          { feature: '出力解像度・商品文字精度', pro25: 'ネイティブ1080p / 2K（極小ロゴも鮮明）', flash25: '720p / 1080p 高速プレビュー', v20: '1080p 標準出力' },
        ],
      },
      steps: {
        title: 'Seedance 2.5 で静止画を映画品質の動画にする3ステップ',
        subtitle: 'まず高精細な基準画像で被写体を固定し、シンプルな自然言語でカメラ物理を演出します。',
        items: [
          {
            title: '鮮明な基準画像をアップロード（@Image1〜@Image30）',
            desc: '見切れや逆光のない正面ポートレートや高解像度の商品カットを用意し、@Image1 は顔、@Image2 は衣装、@Image3 は背景のように役割を明確に割り当てます。',
          },
          {
            title: 'カメラワークと「変えない要素」を明記する',
            desc: 'カメラの動きは1つに絞り（ゆっくり寄る、三脚固定、30度回り込みなど）、パッケージの印字や顔の輪郭、生地の質感など維持すべき要素を明示します。',
          },
          {
            title: '2.5 Flash で試作し、2.5 Pro 1080p で仕上げる',
            desc: '低コストで高速な 2.5 Flash で構図と動きのテンポを検証してから 2.5 Pro 1080p へ切り替えることで、クレジット消費を抑えつつ商用レベルの精細感を得られます。',
          },
        ],
      },
      prompts: {
        title: 'そのままコピーして使える画像→動画プロンプト4選',
        subtitle: '人物ポートレート、EC商品広告、複数画像ストーリーボード、開始・終了フレーム遷移で検証済みの構成です。',
        items: [
          {
            category: 'ポートレート動画化',
            title: '自然な呼吸感と微表情のシネマティック演出',
            prompt: '@Image1 の人物を完全に保持。午後の柔らかな日差しが頬を横切るなか、彼女がゆっくり窓辺へ視線を向け、優しく微笑む。細い髪がそよ風に揺れ、50mm浅い被写界深度で緩やかにドリーイン。',
          },
          {
            category: 'EC商品広告',
            title: 'パッケージ文字が崩れない商品ヒーローカット',
            prompt: '@Image1 のスキンケアボトルの形状と正面印刷テキストを厳密に固定。陽光の当たるトラバーチン石の上に置き、水面が穏やかに波打つ中をカメラが30度弧を描いて移動。水滴がリムライトに輝く高級CMトーン。',
          },
          {
            category: 'マルチ参照 R2V',
            title: '人物＋衣装＋ロケーションの一貫性ロック',
            prompt: '@Image1 の主人公が @Image2 のトレンチコートを着用し、@Image3 の雨に濡れた夜の東京の横断歩道を足早に歩く。アスファルトに反射するネオン、安定したミディアムトラッキング、雨の環境音付き。',
          },
          {
            category: '開始・終了フレーム',
            title: '朝から夜へシームレスにつながる建築タイムラプス',
            prompt: '@Image1 の朝のカフェテラスから @Image2 の提灯が灯る夕暮れの通りへ、滑らかなタイムラプスとゆっくりしたクレーン上昇で連続遷移。自然な人通りのモーションブラーと暖色照明の点灯。',
          },
        ],
      },
      pitfalls: {
        title: '画像から動画生成でよくある失敗と確実な解決策',
        subtitle: '顔の崩れ、ロゴ文字のにじみ、カメラ暴走を事前に防ぎ、クレジットの無駄打ちを減らします。',
        items: [
          {
            problem: '商品のラベル文字が途中で溶けたり文字化けする',
            cause: 'カメラの急激なパンや回転、または低解像度（480p）プレビューで細かい文字を処理している。',
            fix: '2.5 Pro ネイティブ1080p に切り替え、カメラは緩やかなプッシュインまたは30度以内のアークに制限し、「@Image1 正面の印字をそのまま維持」と明記します。',
          },
          {
            problem: '10秒以降のロングショットで人物の顔立ちが徐々に変わる',
            cause: '横顔のみ、または暗い逆光の1枚しか基準画像を与えていない。',
            fix: '同一人物の正面（@Image1）と斜め45度（@Image2）など2〜3角度の鮮明な画像を登録し、急激な首振り動作を避けます。',
          },
          {
            problem: '意図しないオブジェクト同士が混ざったり変質する',
            cause: 'テイストの異なる画像を15枚以上まとめて投入し、どの @Image が何を担当するか書いていない。',
            fix: '「顔は @Image1、ジャケットは @Image2、ライティングは @Image3」のように各素材の役割をプロンプト内で明示的に紐づけます。',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },
    ko: {
      badge: 'Seedance 2.5 이미지 투 비디오 & 30장 R2V 참조',
      highlights: ['최대 30장 @Image 멀티 참조', '첫 프레임·끝 프레임 정밀 제어', '네이티브 1080p • 4–30초 연속 생성'],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt: 'Seedance 2.5 이미지 투 비디오 및 30장 멀티모달 레퍼런스 워크플로우 미리보기',
      builder: {
        placeholder: '카메라 무빙, 피사체 동작, @Image1 / @Image2 역할 지정 내용을 입력하세요...',
        helperText: '아래 프리셋을 선택하거나 프롬프트를 수정한 뒤 실행하면 입력 내용이 Seedance 2.5 스튜디오로 바로 전달됩니다.',
        modes: [
          {
            label: '인물 사진 생동감',
            tag: '단일 사진 I2V',
            prompt: '@Image1 인물의 이목구비와 헤어 디테일을 100% 유지하면서 잔잔한 바람에 머리카락이 흩날리고 자연스럽게 눈을 깜빡이며 미소 짓는 장면. 노을빛 림 라이트, 35mm 슬로우 돌리인, 1080p 시네마틱.',
          },
          {
            label: '이커머스 상품 쇼케이스',
            tag: '라벨 글자 유지',
            prompt: '@Image1 향수 병의 형태와 전면 라벨 텍스트를 왜곡 없이 완벽하게 고정. 젖은 블랙 슬레이트 위에서 45도 천천히 회전하는 카메라, 은은한 미스트 입자와 스튜디오 림 라이트.',
          },
          {
            label: '첫 프레임 → 끝 프레임',
            tag: '키프레임 전환',
            prompt: '@Image1 아침 햇살이 드는 침실에서 @Image2 노을 진 도심 루프탑으로 부드럽게 이어지는 연속 카메라 글라이드. 자연스러운 조명 전환, 12초 원테이크 모션.',
          },
          {
            label: '다중 이미지 락 R2V',
            tag: '30장 @Image 고정',
            prompt: '@Image1 인물이 @Image2 의상을 입고 @Image4 우산을 든 채 @Image3 비 오는 밤 네온 골목을 걸어가는 장면. 핸드헬드 트래킹 샷, 자연스러운 발소리와 빗소리 동시 생성.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 이미지 투 비디오 및 멀티 참조 스펙 비교',
        subtitle: 'Seedance 2.5 Pro, 2.5 Flash / Lite, 2.0 간 참조 이미지 한도, 키프레임 제어, 출력 선명도를 한눈에 비교하세요.',
        headers: ['핵심 항목', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: '최대 참조 이미지 수', pro25: '최대 30장 @Image (장당 ≤30MB)', flash25: '최대 10장 @Image', v20: '최대 9장' },
          { feature: '총 멀티모달 에셋 한도', pro25: '50개 에셋 (이미지+비디오+오디오)', flash25: '최대 12개 에셋', v20: '최대 12개 에셋' },
          { feature: '키프레임 및 피사체 고정', pro25: '첫 프레임 + 끝 프레임 + @Image 앵커', flash25: '첫 / 끝 프레임 지원', v20: '기본 첫 / 끝 프레임' },
          { feature: '단일 클립 생성 길이', pro25: '4초–30초 연속 출력', flash25: '4초–15초 고속 초안', v20: '4초–15초' },
          { feature: '네이티브 화질 및 텍스트 보존', pro25: '1080p / 2K (상품 소형 문구 선명)', flash25: '720p / 1080p 빠른 미리보기', v20: '1080p 표준 화질' },
        ],
      },
      steps: {
        title: 'Seedance 2.5로 정지 사진을 영상으로 만드는 3단계',
        subtitle: '선명한 기준 사진으로 정체성을 먼저 고정하고, 간결한 자연어로 카메라 물리 움직임을 연출하세요.',
        items: [
          {
            title: '선명한 기준 이미지 업로드 (@Image1–@Image30)',
            desc: '잘림 없고 조명이 균일한 정면 인물 사진이나 고해상도 제품 컷을 올린 뒤 @Image1 얼굴, @Image2 의상, @Image3 배경처럼 역할을 명확히 지정하세요.',
          },
          {
            title: '단일 카메라 무빙과 고정할 요소 명시',
            desc: '한 클립에는 하나의 메인 카메라 움직임(슬로우 푸시인, 고정 삼각대, 30도 아크)만 지정하고, 패키지 글자·얼굴 윤곽·원단 질감 등 변하면 안 되는 요소를 함께 적습니다.',
          },
          {
            title: '2.5 Flash로 빠르게 검증 후 2.5 Pro 1080p 완성',
            desc: '크레딧 부담이 적은 2.5 Flash로 구도와 타이밍을 먼저 확인한 다음 2.5 Pro 1080p로 최종 렌더링하면 상업용 선명도와 장기 일관성을 모두 챙길 수 있습니다.',
          },
        ],
      },
      prompts: {
        title: '바로 복사해 쓰는 이미지 투 비디오 프롬프트 4선',
        subtitle: '인물 애니메이션, 이커머스 광고, 다중 참조 스토리보드, 첫/끝 프레임 전환에 최적화된 실전 템플릿입니다.',
        items: [
          {
            category: '인물 애니메이션',
            title: '시네마틱 인물 호흡감과 미세 표정',
            prompt: '@Image1 인물을 그대로 유지한 채, 오후의 따스한 햇살이 얼굴을 스치며 창가 쪽으로 천천히 고개를 돌리고 은은하게 미소 짓는다. 잔머리가 미풍에 흔들리고 50mm 얕은 심도로 천천히 돌리인.',
          },
          {
            category: '이커머스 광고',
            title: '왜곡 없는 제품 히어로 턴테이블',
            prompt: '@Image1 스킨케어 병과 인쇄된 모든 라벨 텍스트를 엄격히 고정. 햇살 비치는 트래버틴 석재 위 잔잔한 물결, 30도 부드러운 아크 카메라 이동, 림 라이트를 받는 물방울, 럭셔리 광고 톤.',
          },
          {
            category: '멀티 참조 R2V',
            title: '캐릭터 + 의상 + 배경 완벽 고정',
            prompt: '@Image1 주인공이 @Image2 트렌치코트를 입고 @Image3 비에 젖은 밤 도쿄 횡단보도를 경쾌하게 걷는다. 아스팔트 네온 반사, 안정적인 미디엄 트래킹 샷, 빗소리 앰비언스 오디오 포함.',
          },
          {
            category: '첫/끝 프레임',
            title: '낮에서 밤으로 이어지는 건축 타임랩스 전환',
            prompt: '@Image1 아침 카페 테라스에서 @Image2 등불이 켜진 저녁 거리로 끊김 없는 타임랩스와 완만한 크레인 상승으로 전환. 자연스러운 보행자 모션 블러와 따뜻한 텅스텐 조명 점등.',
          },
        ],
      },
      pitfalls: {
        title: '이미지 투 비디오 자주 겪는 오류와 정확한 해결법',
        subtitle: '얼굴 변형, 로고 뭉개짐, 과도한 카메라 흔들림을 미리 방지해 크레딧 낭비를 줄이세요.',
        items: [
          {
            problem: '영상 중간에 제품 라벨 글자가 녹거나 깨짐',
            cause: '카메라 회전이나 휩 팬이 너무 빠르거나, 480p 저해상도 초안에서 작은 텍스트를 표현하려 했을 때 발생합니다.',
            fix: '2.5 Pro 네이티브 1080p로 전환하고 카메라 속도를 슬로우 푸시인 또는 30° 아크로 제한하며 "@Image1 전면 인쇄 텍스트를 정확히 유지"라고 명시하세요.',
          },
          {
            problem: '10초 이상 긴 샷에서 인물 얼굴이 조금씩 달라짐',
            cause: '측면 사진 한 장이나 어두운 역광 사진만 제공해 입체 정보가 부족한 경우입니다.',
            fix: '같은 인물의 정면(@Image1)과 45도 반측면(@Image2) 등 2–3개 각도 사진을 함께 넣고 급격한 고개 회전 동작을 피하세요.',
          },
          {
            problem: '서로 무관한 요소가 섞이거나 엉뚱하게 변형됨',
            cause: '스타일이 충돌하는 이미지를 15장 이상 올리면서 각 @Image의 역할을 프롬프트에 적지 않았기 때문입니다.',
            fix: '"얼굴은 @Image1, 재킷은 @Image2, 조명은 @Image3"처럼 업로드한 이미지마다 역할을 명확히 매핑하세요.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },
    ru: {
      badge: 'Seedance 2.5 Фото в видео & 30 референсов R2V',
      highlights: ['До 30 референсов @Image', 'Фиксация первого и последнего кадра', 'Нативное 1080p • 4–30 сек'],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt: 'Превью генерации видео из фото и мультимодального референса до 30 изображений в Seedance 2.5',
      builder: {
        placeholder: 'Опишите движение камеры, действие в кадре и роли для @Image1 / @Image2...',
        helperText: 'Выберите пресет ниже или отредактируйте промпт — при запуске текст автоматически перенесётся в студию Seedance 2.5.',
        modes: [
          {
            label: 'Оживление портрета',
            tag: '1 фото I2V',
            prompt: 'Оживить @Image1: лёгкое движение волос на ветру, естественное моргание, мягкий контровой свет золотого часа, медленный наезд камерой 35 мм, 100% сохранение черт лица, кинематографичное 1080p.',
          },
          {
            label: 'Товарный ролик (E-com)',
            tag: 'Чёткий текст',
            prompt: 'Полностью сохранить форму флакона духов и все надписи на этикетке @Image1; медленный облёт на 45 градусов над влажным чёрным сланцем, искрящаяся дымка, студийный контровой свет.',
          },
          {
            label: 'Первый → Последний кадр',
            tag: 'Морфинг кадров',
            prompt: 'Плавный непрерывный пролёт камеры с переходом от рассветной спальни @Image1 к вечерней крыше мегаполиса @Image2, бесшовная смена освещения, 12 секунд плавного движения.',
          },
          {
            label: 'Мульти-референс R2V',
            tag: 'До 30 @Image',
            prompt: 'Персонаж из @Image1 в одежде с @Image2 идёт по дождливому неоновому переулку @Image3, держа зонт из @Image4, съёмка с рук в движении, естественный звук шагов и дождя.',
          },
        ],
      },
      specs: {
        title: 'Характеристики генерации видео из фото в Seedance 2.5',
        subtitle: 'Сравнение лимита референс-изображений, ключевых кадров и точности деталей в Seedance 2.5 Pro, 2.5 Flash / Lite и 2.0.',
        headers: ['Параметр', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: 'Максимум референс-фото', pro25: 'До 30 @Image (≤30 МБ каждое)', flash25: 'До 10 @Image', v20: 'До 9 изображений' },
          { feature: 'Всего мультимодальных ассетов', pro25: 'До 50 файлов (фото + видео + аудио)', flash25: 'До 12 файлов', v20: 'До 12 файлов' },
          { feature: 'Контроль ключевых кадров', pro25: 'Первый кадр + последний кадр + якорь @Image', flash25: 'Первый / последний кадр', v20: 'Базовый первый / последний кадр' },
          { feature: 'Длительность одного клипа', pro25: '4–30 сек непрерывно', flash25: '4–15 сек быстрый черновик', v20: '4–15 сек' },
          { feature: 'Качество и читаемость логотипов', pro25: 'Нативное 1080p / 2K (чёткий текст)', flash25: '720p / 1080p быстрое превью', v20: 'Стандартное 1080p' },
        ],
      },
      steps: {
        title: 'Как оживить фото в Seedance 2.5 за 3 шага',
        subtitle: 'Сначала закрепите облик объекта чёткими исходниками, а затем задайте простую и точную физику камеры.',
        items: [
          {
            title: 'Загрузите чистые исходники (@Image1–@Image30)',
            desc: 'Выбирайте хорошо освещённые фронтальные портреты или чёткие packshot-фото товаров без обрезки. Явно распределите роли: @Image1 — лицо, @Image2 — одежда, @Image3 — локация.',
          },
          {
            title: 'Задайте одно движение камеры и неизменные детали',
            desc: 'Опишите один понятный проход камеры (медленный наезд, штатив, дуга 30°) и отдельно укажите, что нельзя менять: шрифт на упаковке, черты лица или фактуру ткани.',
          },
          {
            title: 'Тестируйте в 2.5 Flash, финализируйте в 2.5 Pro 1080p',
            desc: 'Проверьте композицию и тайминг на быстром и экономичном 2.5 Flash, а затем переключитесь на 2.5 Pro 1080p для коммерческой чёткости и стабильности на длинных планах.',
          },
        ],
      },
      prompts: {
        title: '4 готовых шаблона промптов «Фото в видео»',
        subtitle: 'Проверенные схемы с @Image для портретов, рекламы товаров, раскадровок и бесшовных переходов.',
        items: [
          {
            category: 'Анимация портрета',
            title: 'Кинематографичное дыхание и микромимика',
            prompt: 'Сохраняя точный облик человека на @Image1, она медленно поворачивается к окну, тёплый дневной свет скользит по лицу, лёгкая улыбка, пряди волос колышутся на ветерке, малая глубина резкости 50 мм, плавный наезд.',
          },
          {
            category: 'Реклама E-com',
            title: 'Облёт товара без искажения этикетки',
            prompt: 'Жёсткая фиксация флакона косметики @Image1 и всех печатных надписей. Установлен на освещённом солнцем травертине с мягкой рябью воды, медленная дуга камеры на 30 градусов, капли в контровом свете, премиальная реклама.',
          },
          {
            category: 'Мульти-референс R2V',
            title: 'Фиксация персонажа, одежды и сцены',
            prompt: 'Главный герой с @Image1 в тренче с @Image2 уверенно пересекает мокрый ночной перекрёсток Токио из @Image3, отражения на асфальте, стабильный средний трекинг-план, атмосферный звук дождя.',
          },
          {
            category: 'Первый/последний кадр',
            title: 'Архитектурный переход от дня к ночи',
            prompt: 'Бесшовный таймлапс и плавный подъём крана от утренней террасы кафе @Image1 к вечерней улице с фонарями @Image2, естественное размытие движения прохожих, тёплый свет загорающихся ламп.',
          },
        ],
      },
      pitfalls: {
        title: 'Частые ошибки при оживлении фото и точные решения',
        subtitle: 'Избавьтесь от «плывущих» лиц, искажённых логотипов и хаотичной тряски камеры до траты кредитов.',
        items: [
          {
            problem: 'Текст на этикетке товара расплывается или искажается',
            cause: 'Слишком резкое панорамирование камеры или проверка мелкого текста на черновиках 480p.',
            fix: 'Переключитесь на нативное 1080p в 2.5 Pro, ограничьте движение камеры медленным наездом или дугой до 30° и явно напишите: «сохранить точную типографику на @Image1».',
          },
          {
            problem: 'Черты лица начинают меняться после 10-й секунды',
            cause: 'Загружен только один профильный или тёмный контровой снимок.',
            fix: 'Добавьте 2–3 ракурса одного лица (@Image1 анфас, @Image2 три четверти) и избегайте резких поворотов головы на 180°.',
          },
          {
            problem: 'Несвязанные объекты внезапно сливаются или меняют стиль',
            cause: 'Загружено 15+ противоречивых референсов без указания, за что отвечает каждый @Image.',
            fix: 'Привяжите каждый файл напрямую в промпте: «лицо из @Image1, куртка из @Image2, освещение из @Image3».',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },
    th: {
      badge: 'Seedance 2.5 เปลี่ยนภาพเป็นวิดีโอ & อ้างอิง 30 ภาพ R2V',
      highlights: ['อ้างอิงภาพ @Image สูงสุด 30 ภาพ', 'ล็อกเฟรมแรกและเฟรมสุดท้ายแม่นยำ', '1080p แท้ • ต่อเนื่อง 4–30 วินาที'],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt: 'ตัวอย่างเวิร์กโฟลว์เปลี่ยนภาพนิ่งเป็นวิดีโอและอ้างอิงภาพมัลติโมดัล 30 ภาพบน Seedance 2.5',
      builder: {
        placeholder: 'ระบุการเคลื่อนไหวกล้อง แอ็กชันตัวแบบ และบทบาทของ @Image1 / @Image2...',
        helperText: 'เลือกพรีเซ็ตด้านล่างหรือปรับแต่ง Prompt ได้ตามต้องการ เมื่อกดเปิดระบบจะส่ง Prompt เข้าสู่สตูดิโอ Seedance 2.5 ทันที',
        modes: [
          {
            label: 'ภาพบุคคลมีชีวิต (I2V)',
            tag: 'ภาพเดี่ยว',
            prompt: 'ทำให้บุคคลใน @Image1 เคลื่อนไหวอย่างเป็นธรรมชาติ ผมปลิวเบาๆ ตามลม กะพริบตาและยิ้มอ่อนๆ แสงริมไลต์ยามเย็น นุ่มนวล กล้อง 35mm ดอลลี่อินช้าๆ ล็อกใบหน้าเหมือนเดิม 100% คมชัดระดับภาพยนตร์ 1080p',
          },
          {
            label: 'โชว์สินค้าอีคอมเมิร์ซ',
            tag: 'ตัวอักษรไม่เพี้ยน',
            prompt: 'ล็อกรูปทรงขวดน้ำหอมและตัวอักษรบนฉลากด้านหน้าของ @Image1 ให้คมชัดสมบูรณ์แบบ วางบนหินชนวนสีดำเปียกน้ำ กล้องหมุนโค้งช้าๆ 45 องศา มีละอองน้ำระยิบระยับและแสงริมไลต์สตูดิโอ',
          },
          {
            label: 'เฟรมแรก → เฟรมสุดท้าย',
            tag: 'เชื่อมต่อคีย์เฟรม',
            prompt: 'กล้องเคลื่อนไหลลื่นต่อเนื่องจาก @Image1 ห้องนอนแสงเช้าไปยัง @Image2 ดาดฟ้าเมืองยามโพล้เพล้ แสงเปลี่ยนอย่างเป็นธรรมชาติไร้รอยต่อ ความยาว 12 วินาที',
          },
          {
            label: 'ล็อกหลายภาพ R2V',
            tag: 'ล็อก 30 @Image',
            prompt: 'ตัวละครจาก @Image1 สวมชุดจาก @Image2 ถือร่มจาก @Image4 เดินผ่านซอยนีออนยามฝนตกใน @Image3 ถ่ายแบบแฮนด์เฮลด์ติดตาม พร้อมเสียงฝีเท้าและสายฝนสมจริง',
          },
        ],
      },
      specs: {
        title: 'เปรียบเทียบสเปกภาพเป็นวิดีโอและการอ้างอิงภาพ Seedance 2.5',
        subtitle: 'เทียบขีดจำกัดภาพอ้างอิง การควบคุมคีย์เฟรม และความคมชัดระหว่าง Seedance 2.5 Pro, 2.5 Flash / Lite และ 2.0',
        headers: ['ความสามารถ', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: 'จำนวนภาพอ้างอิงสูงสุด', pro25: 'สูงสุด 30 ภาพ @Image (≤30MB/ภาพ)', flash25: 'สูงสุด 10 ภาพ @Image', v20: 'สูงสุด 9 ภาพ' },
          { feature: 'ไฟล์มัลติโมดัลรวมสูงสุด', pro25: '50 ไฟล์ (ภาพ + วิดีโอ + เสียง)', flash25: 'สูงสุด 12 ไฟล์', v20: 'สูงสุด 12 ไฟล์' },
          { feature: 'การควบคุมคีย์เฟรม', pro25: 'เฟรมแรก + เฟรมสุดท้าย + ล็อก @Image', flash25: 'เฟรมแรก / เฟรมสุดท้าย', v20: 'เฟรมแรก / เฟรมสุดท้ายพื้นฐาน' },
          { feature: 'ความยาวต่อคลิป', pro25: 'ต่อเนื่อง 4–30 วินาที', flash25: 'ดราฟต์ไว 4–15 วินาที', v20: '4–15 วินาที' },
          { feature: 'ความละเอียดและความคมตัวอักษร', pro25: '1080p / 2K แท้ (ฉลากสินค้าคมชัด)', flash25: '720p / 1080p พรีวิวเร็ว', v20: '1080p มาตรฐาน' },
        ],
      },
      steps: {
        title: 'เปลี่ยนภาพนิ่งเป็นวิดีโอระดับภาพยนตร์ใน 3 ขั้นตอนด้วย Seedance 2.5',
        subtitle: 'ล็อกเอกลักษณ์ตัวแบบด้วยภาพต้นฉบับที่คมชัดก่อน แล้วค่อยกำกับฟิสิกส์ของกล้องด้วยคำสั่งที่กระชับ',
        items: [
          {
            title: 'อัปโหลดภาพอ้างอิงที่คมชัด (@Image1–@Image30)',
            desc: 'เลือกภาพหน้าตรงแสงสม่ำเสมอไม่ถูกตัดขอบ หรือภาพสินค้าความละเอียดสูง แล้วระบุหน้าที่แต่ละภาพให้ชัดเจน เช่น @Image1 คือใบหน้า @Image2 คือชุด และ @Image3 คือฉากหลัง',
          },
          {
            title: 'ระบุการเคลื่อนไหวกล้องและจุดที่ห้ามเปลี่ยน',
            desc: 'เลือกมุมกล้องหลักเพียง 1 รูปแบบต่อคลิป (เช่น ซูมเข้าช้าๆ ตั้งขาตั้งนิ่ง หรือแพนโค้ง 30°) พร้อมระบุสิ่งที่ต้องคงไว้ เช่น ตัวหนังสือบนแพ็กเกจ โครงหน้า หรือเนื้อผ้า',
          },
          {
            title: 'ลองจังหวะด้วย 2.5 Flash แล้วจบงานที่ 2.5 Pro 1080p',
            desc: 'เช็กองค์ประกอบและจังหวะการเคลื่อนไหวใน 2.5 Flash ที่ประหยัดเครดิตก่อน เมื่อได้ช็อตที่ถูกใจค่อยสลับเป็น 2.5 Pro 1080p เพื่อความคมชัดระดับงานโฆษณา',
          },
        ],
      },
      prompts: {
        title: '4 เทมเพลต Prompt ภาพเป็นวิดีโอพร้อมคัดลอกใช้งาน',
        subtitle: 'โครงสร้างคำสั่ง @Image ที่ผ่านการทดสอบแล้วสำหรับภาพบุคคล โฆษณาอีคอมเมิร์ซ สตอรีบอร์ด และเปลี่ยนฉากคีย์เฟรม',
        items: [
          {
            category: 'ภาพบุคคลมีชีวิต',
            title: 'พอร์ตเทรตสายลมและสีหน้าสมจริงระดับหนัง',
            prompt: 'ใช้บุคคลจาก @Image1 เป็นต้นแบบ เธอหันหน้าช้าๆ ไปทางหน้าต่างขณะที่แสงแดดยามบ่ายอุ่นๆ พาดผ่านใบหน้า ยิ้มบางๆ เส้นผมปลิวเบาๆ ตามลม ระยะชัดตื้นเลนส์ 50mm ดอลลี่อินช้าๆ',
          },
          {
            category: 'โฆษณาสินค้า',
            title: 'หมุนโชว์ขวดสินค้าโดยฉลากไม่บิดเบี้ยว',
            prompt: 'ล็อกรูปทรงขวดสกินแคร์ @Image1 และตัวอักษรพิมพ์บนฉลากทุกตัวให้ชัดเจน วางบนหินทราเวอร์ทีนรับแสงแดดพร้อมระลอกน้ำอ่อนๆ กล้องเคลื่อนโค้งช้าๆ 30 องศา หยดน้ำมาโครสะท้อนแสงขอบ โทนโฆษณาหรูหรา',
          },
          {
            category: 'อ้างอิงหลายภาพ R2V',
            title: 'ล็อกตัวละคร + ชุด + ฉากครบจบในคลิปเดียว',
            prompt: 'ตัวเอกจาก @Image1 สวมเสื้อโค้ตจาก @Image2 เดินฉับไวข้ามทางม้าลายโตเกียวยามค่ำคืนที่เปียกฝนใน @Image3 แสงสะท้อนบนพื้นยางมะตอย ช็อตติดตามระดับกลางนิ่งๆ พร้อมเสียงฝนบรรยากาศ',
          },
          {
            category: 'เฟรมแรก/เฟรมสุดท้าย',
            title: 'เปลี่ยนบรรยากาศสถาปัตยกรรมจากเช้าสู่ค่ำ',
            prompt: 'ไทม์แลปส์ต่อเนื่องไร้รอยต่อพร้อมยกกล้องเครนขึ้นช้าๆ จาก @Image1 ระเบียงคาเฟ่ยามเช้าสู่ @Image2 ถนนโคมไฟยามค่ำ ผู้คนเคลื่อนไหวเบลออย่างเป็นธรรมชาติ แสงไฟวอร์มไวต์ค่อยๆ สว่างขึ้น',
          },
        ],
      },
      pitfalls: {
        title: 'ปัญหาที่พบบ่อยเวลาทำภาพเป็นวิดีโอและวิธีแก้ตรงจุด',
        subtitle: 'แก้ปัญหาหน้าเพี้ยน โลโก้ละลาย และกล้องสั่นมั่วก่อนเสียเครดิตฟรี',
        items: [
          {
            problem: 'ตัวหนังสือบนฉลากสินค้าละลายหรืออ่านไม่ออกกลางคลิป',
            cause: 'สั่งกล้องแพนเร็วเกินไป หรือเรนเดอร์ดราฟต์ความละเอียดต่ำ 480p ซึ่งเก็บตัวอักษรเล็กไม่ไหว',
            fix: 'สลับไปใช้ 2.5 Pro 1080p แท้ จำกัดความเร็วกล้องเป็นซูมเข้าช้าๆ หรือโค้งไม่เกิน 30° และเขียนย้ำว่า "คงตัวอักษรด้านหน้าบน @Image1 ให้คมชัดเหมือนเดิม"',
          },
          {
            problem: 'ใบหน้าตัวละครเริ่มเปลี่ยนหลังผ่านไป 10 วินาที',
            cause: 'อัปโหลดแค่ภาพหันข้างหรือภาพย้อนแสงมืดๆ เพียงภาพเดียว',
            fix: 'ใส่ภาพใบหน้าเดิม 2–3 มุม (@Image1 หน้าตรง, @Image2 มุมเฉียง 3/4) และหลีกเลี่ยงการสั่งให้หันศีรษะเร็วเกินไป',
          },
          {
            problem: 'วัตถุที่ไม่เกี่ยวข้องกลืนเข้าหากันหรือสไตล์เพี้ยน',
            cause: 'ยัดภาพอ้างอิง 15+ ภาพที่โทนต่างกันโดยไม่บอกโมเดลว่า @Image ไหนใช้ทำอะไร',
            fix: 'ระบุหน้าที่แต่ละไฟล์ให้ชัดใน Prompt เช่น "ใบหน้าจาก @Image1, แจ็กเก็ตจาก @Image2, โทนแสงจาก @Image3"',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },
    vi: {
      badge: 'Seedance 2.5 Ảnh Thành Video & 30 Ảnh Tham Chiếu R2V',
      highlights: ['Tối đa 30 ảnh tham chiếu @Image', 'Khóa khung hình đầu & cuối chuẩn xác', '1080p gốc • Dài 4–30 giây'],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt: 'Xem trước quy trình tạo video từ ảnh và tham chiếu đa phương thức 30 ảnh trên Seedance 2.5',
      builder: {
        placeholder: 'Mô tả chuyển động máy quay, hành động chủ thể và vai trò của @Image1 / @Image2...',
        helperText: 'Chọn mẫu sẵn bên dưới hoặc tùy chỉnh prompt — nhấn nút khởi chạy để chuyển thẳng prompt vào Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Chân dung sống động',
            tag: 'Ảnh đơn I2V',
            prompt: 'Làm sống động @Image1 với làn gió nhẹ làm bay tóc, chớp mắt tự nhiên, ánh sáng viền giờ vàng dịu nhẹ, máy quay 35mm dolly-in chậm rãi, giữ nguyên 100% đường nét khuôn mặt, chuẩn điện ảnh 1080p.',
          },
          {
            label: 'Quay sản phẩm TMĐT',
            tag: 'Giữ nét nhãn chữ',
            prompt: 'Giữ nguyên hoàn toàn hình dáng chai nước hoa và chữ in mặt trước của @Image1; máy quay xoay cung tròn 45 độ chậm trên phiến đá đen ướt, hạt sương lấp lánh, ánh sáng viền studio.',
          },
          {
            label: 'Khung đầu → Khung cuối',
            tag: 'Chuyển cảnh Keyframe',
            prompt: 'Cú máy lướt liền mạch chuyển tiếp từ phòng ngủ bình minh @Image1 sang sân thượng thành phố hoàng hôn @Image2, ánh sáng biến chuyển mượt mà không lộ vết cắt, dài 12 giây.',
          },
          {
            label: 'Khóa đa ảnh R2V',
            tag: 'Khóa 30 @Image',
            prompt: 'Nhân vật từ @Image1 mặc trang phục @Image2 cầm ô @Image4 bước qua con hẻm neon mưa đêm @Image3, cú máy cầm tay bám theo nhân vật, có tiếng bước chân và tiếng mưa tự nhiên.',
          },
        ],
      },
      specs: {
        title: 'Thông Số Tạo Video Từ Ảnh & Tham Chiếu Đa Ảnh Seedance 2.5',
        subtitle: 'So sánh giới hạn ảnh tham chiếu, kiểm soát khung hình và độ sắc nét giữa Seedance 2.5 Pro, 2.5 Flash / Lite và 2.0.',
        headers: ['Tính năng', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash / Lite', 'Seedance 2.0'],
        rows: [
          { feature: 'Số ảnh tham chiếu tối đa', pro25: 'Tối đa 30 ảnh @Image (≤30MB/ảnh)', flash25: 'Tối đa 10 ảnh @Image', v20: 'Tối đa 9 ảnh' },
          { feature: 'Tổng tài nguyên đa phương thức', pro25: '50 tệp (Ảnh + Video + Âm thanh)', flash25: 'Tối đa 12 tệp', v20: 'Tối đa 12 tệp' },
          { feature: 'Kiểm soát khung hình', pro25: 'Khung đầu + Khung cuối + Neo @Image', flash25: 'Khung đầu / Khung cuối', v20: 'Khung đầu / cuối cơ bản' },
          { feature: 'Thời lượng mỗi clip', pro25: '4–30 giây liền mạch', flash25: '4–15 giây nháp nhanh', v20: '4–15 giây' },
          { feature: 'Độ phân giải & độ nét chữ', pro25: '1080p / 2K gốc (rõ chữ bao bì)', flash25: '720p / 1080p xem trước nhanh', v20: '1080p tiêu chuẩn' },
        ],
      },
      steps: {
        title: '3 Bước Biến Ảnh Tĩnh Thành Video Điện Ảnh Với Seedance 2.5',
        subtitle: 'Khóa nhận diện chủ thể bằng ảnh gốc sắc nét trước, rồi điều khiển chuyển động máy quay thật gọn gàng.',
        items: [
          {
            title: 'Tải lên ảnh neo sắc nét (@Image1–@Image30)',
            desc: 'Chọn ảnh chân dung chính diện đủ sáng không bị cắt xén hoặc ảnh sản phẩm độ phân giải cao. Gán rõ vai trò từng ảnh: @Image1 cho khuôn mặt, @Image2 cho trang phục, @Image3 cho bối cảnh.',
          },
          {
            title: 'Nêu rõ 1 cú máy và chi tiết cần giữ nguyên',
            desc: 'Chỉ dùng một chuyển động máy quay chính (tiến chậm, cố định chân máy, xoay cung 30°) và ghi rõ những gì không được thay đổi như chữ trên bao bì, đường nét gương mặt hay chất liệu vải.',
          },
          {
            title: 'Nháp bằng 2.5 Flash, chốt bản đẹp ở 2.5 Pro 1080p',
            desc: 'Kiểm tra bố cục và nhịp chuyển động bằng 2.5 Flash tiết kiệm tín dụng trước, sau đó chuyển sang 2.5 Pro 1080p để xuất thành phẩm sắc nét chuẩn thương mại.',
          },
        ],
      },
      prompts: {
        title: '4 Mẫu Prompt Ảnh Thành Video Sao Chép Dùng Ngay',
        subtitle: 'Cấu trúc tham chiếu @Image đã được kiểm chứng cho chân dung, quảng cáo TMĐT, storyboard và chuyển cảnh keyframe.',
        items: [
          {
            category: 'Chân dung sống động',
            title: 'Hơi thở điện ảnh & vi biểu cảm tự nhiên',
            prompt: 'Giữ chính xác chủ thể từ @Image1, cô ấy chậm rãi quay nhìn ra cửa sổ khi nắng chiều ấm áp lướt qua gương mặt, mỉm cười nhẹ, những sợi tóc mảnh khẽ bay trong gió, xóa phông ống kính 50mm dolly-in chậm.',
          },
          {
            category: 'Quảng cáo TMĐT',
            title: 'Quay sản phẩm không méo chữ nhãn mác',
            prompt: 'Khóa chặt hình dáng chai dưỡng da @Image1 và toàn bộ chữ in trên nhãn. Đặt trên phiến đá travertine đón nắng với gợn nước nhẹ, máy quay xoay cung 30 độ chậm, giọt nước macro bắt sáng viền, phong cách quảng cáo cao cấp.',
          },
          {
            category: 'Đa tham chiếu R2V',
            title: 'Khóa đồng bộ Nhân vật + Trang phục + Bối cảnh',
            prompt: 'Nhân vật chính từ @Image1 mặc áo khoác trench coat từ @Image2 sải bước qua vạch sang đường Tokyo đêm mưa ướt ở @Image3, ánh đèn phản chiếu mặt nhựa đường, cú máy tracking tầm trung ổn định, kèm tiếng mưa.',
          },
          {
            category: 'Khung đầu/cuối',
            title: 'Chuyển cảnh kiến trúc từ ngày sang đêm',
            prompt: 'Timelapse liền mạch kết hợp máy quay cẩu nâng chậm từ sân hiên quán cà phê buổi sáng @Image1 sang con phố lồng đèn buổi tối @Image2, dòng người chuyển động mờ tự nhiên, ánh đèn vàng dần bật sáng.',
          },
        ],
      },
      pitfalls: {
        title: '3 Lỗi Thường Gặp Khi Tạo Video Từ Ảnh & Cách Khắc Phục',
        subtitle: 'Tránh lệch mặt, nhòe logo và rung lắc máy quay trước khi tốn tín dụng không cần thiết.',
        items: [
          {
            problem: 'Chữ trên nhãn sản phẩm bị chảy hoặc biến dạng giữa clip',
            cause: 'Lia máy quay quá nhanh hoặc kiểm tra chi tiết chữ nhỏ ở bản nháp độ phân giải thấp 480p.',
            fix: 'Chuyển sang 2.5 Pro 1080p gốc, giới hạn chuyển động máy ở mức tiến chậm hoặc xoay cung 30° và ghi rõ "giữ nguyên chính xác chữ in mặt trước của @Image1".',
          },
          {
            problem: 'Khuôn mặt nhân vật bị lệch dần sau giây thứ 10',
            cause: 'Chỉ cung cấp một ảnh góc nghiêng hoặc ảnh ngược sáng tối.',
            fix: 'Tải lên 2–3 góc chụp rõ của cùng khuôn mặt (@Image1 chính diện, @Image2 góc 3/4) và tránh yêu cầu quay đầu quá đột ngột.',
          },
          {
            problem: 'Các vật thể không liên quan tự biến hình hoặc lẫn phong cách',
            cause: 'Nhồi nhét trên 15 ảnh đối chọi phong cách mà không chỉ rõ vai trò của từng @Image.',
            fix: 'Gán rõ từng tệp bằng câu ngắn gọn: "khuôn mặt theo @Image1, áo khoác theo @Image2, ánh sáng theo @Image3".',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['image-to-video'],
    },
  },

  'video-editor': {
    ja: {
      badge: 'Seedance 2.5 動画部分編集（Edit）& シームレス延長（Extend）',
      highlights: ['元の画を壊さない部分編集（Edit）', '最大30秒まで自然に延長（Extend）', 'カメラワークとライティングを維持'],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt: 'Seedance 2.5 AI動画エディターによる部分編集（Edit）とシームレス延長（Extend）のプレビュー',
      builder: {
        placeholder: '@Video1 で差し替えたい要素、または末尾フレームから続ける展開を入力...',
        helperText: '下の Edit / Extend プリセットを選んで微調整すれば、そのまま Seedance 2.5 スタジオで編集を開始できます。',
        modes: [
          {
            label: '衣装・小物の差し替え',
            tag: '部分 Edit',
            prompt: '@Video1 のカメラワーク、被写体のポーズ、ライティングを完全に維持し、人物のジャケットだけを @Image1 の赤いレザージャケットに差し替える。動きに沿った自然な生地のシワを再現。',
          },
          {
            label: '背景を違和感なく置換',
            tag: '背景差し替え',
            prompt: '@Video1 の話し手の動き、タイミング、リップシンクをそのまま保持し、オフィスの背景だけを @Image1 の自然光が差すミニマルスタジオへシームレスに置換。輪郭の逆光も一致させる。',
          },
          {
            label: '最大30秒シームレス延長',
            tag: 'Video Extend',
            prompt: '@Video1 の最終フレームからさらに10秒間シームレスに延長。カメラが同じ速度でゆっくり引き続け、夕暮れの賑やかな港の全景を映し出す。色調と波・海風の環境音も途切れず維持。',
          },
          {
            label: '映像そのままBGM・効果音変更',
            tag: '音声 Edit',
            prompt: '@Video1 の映像は一切変えず、BGMを @Audio1 の軽快なローファイビートへ差し替え、エスプレッソを注ぐ音やカフェの自然な環境音を動作に合わせて追加する。',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 動画編集（Edit）& 延長（Extend）機能比較',
        subtitle: '一部だけ直したいときに最初から作り直す無駄を省き、商業映像の修正コストを大幅に削減します。',
        headers: ['ワークフロー', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: '部分編集（In-Place Edit）', pro25: '@Video1 を基準に衣装・小物・背景・音声を差し替え', flash25: '高速な部分プレビュー編集', v20: '原則として全体を再生成' },
          { feature: 'シームレス延長（Extend）', pro25: '色味や動きを維持して最大30秒まで連続延長', flash25: '最大15秒まで延長', v20: '簡易フレーム連結のみ' },
          { feature: 'カメラ・動作転写', pro25: '最大10本の @Video からカメラワーク・振付を参照', flash25: '最大3本の @Video 参照', v20: '最大3本の動画参照' },
          { feature: '光と色調の連続性', pro25: '露出・影・フィルムグレインを自動マッチング', flash25: '標準レベルの連続性', v20: '後処理での色補正が必要になりやすい' },
          { feature: '音画リシンク編集', pro25: '口元を崩さずBGM・効果音のみ再構成可能', flash25: '基本的な効果音同期', v20: '外部編集ソフトでの対応が必要' },
        ],
      },
      steps: {
        title: '既存クリップを3ステップで部分編集・延長する手順',
        subtitle: 'ゼロから再抽選する代わりに、「維持する部分」と「変える1点」を明確に伝えます。',
        items: [
          {
            title: '元動画を @Video1 としてアップロード',
            desc: '生成済みのクリップや実写素材（最大15秒区間）を @Video1 に設定し、差し替えたい衣装や商品・音源があれば @Image1 や @Audio1 として追加します。',
          },
          {
            title: '「維持すること」と「変えること」を明示する',
            desc: '冒頭で「@Video1 のカメラ軌道・顔・照明を完全に維持」と固定してから、「マグカップだけを @Image1 に置換」のように変更点を1つに絞って指定します。',
          },
          {
            title: '必要に応じて30秒へ Extend し1080p書き出し',
            desc: '部分修正が決まったら最終フレームから Extend を繋ぎ、ジャンプカットや色ズレのない自然なエンディングまで仕上げます。',
          },
        ],
      },
      prompts: {
        title: 'そのまま使える動画 Edit・Extend プロンプト4選',
        subtitle: '衣装チェンジ、商品差し替え、長尺シーン延長、人気カットのカメラワーク再現に対応した実践例です。',
        items: [
          {
            category: '衣装チェンジ',
            title: 'ダンスの動きを崩さずジャケットだけ置換',
            prompt: '@Video1 のダンサーの体の動き、表情、スタジオ照明、手持ちカメラ軌道を100%維持したまま、パーカーだけを @Image1 のシルバーメタリックのボンバージャケットに差し替える。',
          },
          {
            category: '商品差し替え',
            title: '実写・生成映像への自然なプロダクト置換',
            prompt: '@Video1 の手振りやテーブルの反射をすべて保持し、演者が持つ無地の白いボトルを @Image1 のブランドボトルに置換。ラベルの視認性と指の重なり・影をリアルに保つ。',
          },
          {
            category: 'シームレス延長',
            title: '15秒以降のストーリーを滑らかに続行',
            prompt: '@Video1 の最後のフレームから滑らかに続行。主人公が重厚な木の扉を開けて雪山のバルコニーへ踏み出し、カメラが肩越しに追従。フィルムグレインと冷たい風の環境音を維持。',
          },
          {
            category: 'カメラワーク転写',
            title: 'プロのカメラリズムを別被写体へ適用',
            prompt: '@Video1 のローアングル高速パンとズームインのリズムを正確に再現し、被写体と舞台を @Image2 のネオントンネルを疾走する @Image1 のスポーツカーへ置き換える。',
          },
        ],
      },
      pitfalls: {
        title: '動画編集・延長でよくある失敗と回避法',
        subtitle: '継ぎ目のチラつき、色味ジャンプ、背景の意図しない変化を防ぎます。',
        items: [
          {
            problem: '1か所だけ変えたいのにシーン全体が別物に描き換わる',
            cause: '新しい要素ばかり書いてしまい、@Video1 のカメラワークや構図を固定する指示が抜けている。',
            fix: '必ず冒頭に「@Video1 のカメラ移動・照明・背景を完全に維持し、〜のみ変更する」と明記し、変更対象を1つに絞ります。',
          },
          {
            problem: 'Extend の継ぎ目で明るさや色調が急に跳ねる',
            cause: '接続フレームの直後に急激な昼夜変化や大幅な画角切り替えを指示している。',
            fix: '接続直後の2秒間は同じ光方向とレンズ焦点距離を保ち、カット割りせず滑らかなカメラ移動で展開させます。',
          },
          {
            problem: '動作転写で人物の動きが不自然・硬く見える',
            cause: '参照元の @Video1 に強いモーションブラーや手足の重なり・遮蔽が多い。',
            fix: '輪郭がくっきりしていて遮蔽の少ない、1〜2個の明確な動作を含む @Video1 を参照素材に選びます。',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },
    ko: {
      badge: 'Seedance 2.5 비디오 부분 편집(Edit) & 자연 연장(Extend)',
      highlights: ['원본 유지 부분 편집(Edit)', '최대 30초 자연 연장(Extend)', '기존 카메라·조명 일관성 유지'],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt: 'Seedance 2.5 AI 비디오 에디터 부분 편집(Edit) 및 클립 연장(Extend) 미리보기',
      builder: {
        placeholder: '@Video1에서 교체할 요소나 마지막 프레임 이후 이어질 장면을 입력하세요...',
        helperText: '아래 Edit 또는 Extend 프리셋을 고른 뒤 프롬프트를 다듬어 바로 Seedance 2.5 스튜디오에서 편집하세요.',
        modes: [
          {
            label: '의상 / 소품 교체',
            tag: '부분 Edit',
            prompt: '@Video1의 카메라 무빙, 인물 포즈, 조명을 그대로 유지하고, 인물의 재킷만 @Image1의 레드 가죽 재킷으로 교체. 움직임에 따른 자연스러운 주름 표현.',
          },
          {
            label: '배경 자연 교체',
            tag: '배경 전환',
            prompt: '@Video1 화자의 동작, 타이밍, 입 모양을 완벽하게 유지하면서 사무실 배경만 @Image1의 햇살 드는 미니멀 스튜디오로 이질감 없이 교체하고 림 라이트를 자연스럽게 맞춤.',
          },
          {
            label: '30초 자연스러운 연장',
            tag: 'Video Extend',
            prompt: '@Video1 마지막 프레임에서 10초 더 자연스럽게 연장: 카메라가 기존 속도로 부드럽게 뒤로 빠지며 노을 지는 활기찬 항구 전경을 드러내고, 색감과 바닷바람 소리를 일관되게 유지.',
          },
          {
            label: '화면 유지 음향 교체',
            tag: '오디오 Edit',
            prompt: '@Video1의 모든 영상은 변경하지 않고 배경음악만 @Audio1의 경쾌한 로파이 비트로 교체하며, 에스프레소 따르는 소리와 카페 웅성거림 효과음을 동작에 맞춰 추가.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 비디오 편집(Edit) 및 연장(Extend) 성능 비교',
        subtitle: '작은 수정 때문에 영상 전체를 다시 뽑는 비용을 없애고, 필요한 요소만 정밀하게 다듬습니다.',
        headers: ['워크플로우', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: '부분 정밀 편집(Edit)', pro25: '@Video1 기반 의상·소품·배경·오디오 교체', flash25: '빠른 부분 미리보기 편집', v20: '대부분 전체 재생성 필요' },
          { feature: '자연스러운 클립 연장(Extend)', pro25: '점프컷 없이 최대 30초 연속 연장', flash25: '최대 15초 연장', v20: '기본 프레임 이어붙이기' },
          { feature: '모션 / 카메라 전이', pro25: '최대 10개 @Video 카메라·안무 참조', flash25: '최대 3개 @Video 참조', v20: '최대 3개 비디오 참조' },
          { feature: '조명 및 색감 연속성', pro25: '원본 노출·그림자·필름 그레인 자동 매칭', flash25: '표준 연속성', v20: '후반 색보정 작업 필요' },
          { feature: '오디오·비디오 재동기화', pro25: '립싱크 손상 없이 BGM/SFX만 재편집', flash25: '기본 효과음 동기화', v20: '외부 편집 프로그램 필요' },
        ],
      },
      steps: {
        title: '3단계로 AI 영상 부분 수정 및 자연 연장하기',
        subtitle: '전체 재뽑기 대신 "유지할 요소"를 먼저 잠그고 "바꿀 1가지"만 정확히 지시하세요.',
        items: [
          {
            title: '원본 클립을 @Video1로 업로드',
            desc: '기존 Seedance 생성 클립이나 실사 촬영 영상(최대 15초 구간)을 @Video1로 불러오고, 교체할 이미지나 음원을 @Image1 또는 @Audio1로 함께 올립니다.',
          },
          {
            title: '"유지"와 "변경" 대상을 명확히 구분 작성',
            desc: '먼저 "@Video1의 카메라 동선, 얼굴, 조명을 그대로 유지"라고 선언한 뒤, "손에 든 머그컵만 @Image1로 교체"처럼 단일 수정 목표만 지정합니다.',
          },
          {
            title: '30초까지 Extend 연장 후 1080p 완성',
            desc: '부분 수정 결과가 안정적이면 마지막 프레임에서 Extend를 연결해 색감 튐이나 끊김 없이 자연스러운 엔딩까지 마무리합니다.',
          },
        ],
      },
      prompts: {
        title: '바로 쓰는 비디오 Edit & Extend 프롬프트 4선',
        subtitle: '의상 교체, 제품 PPL 삽입, 장편 스토리 연장, 레퍼런스 카메라워크 복제에 바로 적용할 수 있습니다.',
        items: [
          {
            category: '의상 교체',
            title: '움직임은 유지하고 아우터만 바꾸기',
            prompt: '@Video1 댄서의 신체 움직임, 얼굴, 스튜디오 조명, 핸드헬드 카메라 동선을 100% 그대로 유지하고, 후드티만 @Image1의 실버 메탈릭 봄버 재킷으로 교체.',
          },
          {
            category: '제품 교체',
            title: '실사 영상 속 소품 자연스러운 브랜딩 교체',
            prompt: '@Video1의 모든 손동작과 테이블 반사를 보존하고, 배우가 들고 있는 무지 흰색 병을 @Image1 브랜드 병으로 교체. 라벨 가독성과 손가락 가림·그림자를 사실적으로 유지.',
          },
          {
            category: '자연 연장',
            title: '15초 이후 이어지는 시네마틱 확장',
            prompt: '@Video1 마지막 프레임에서 부드럽게 이어가기: 주인공이 무거운 나무 문을 열고 눈 덮인 산장 발코니로 걸어 나오며 카메라가 어깨 너머로 따라간다. 기존 필름 그레인과 찬 바람 소리 유지.',
          },
          {
            category: '카메라 전이',
            title: '인기 영상의 카메라 리듬을 새 피사체에 복제',
            prompt: '@Video1의 로우 앵글 휩 팬과 줌인 리듬을 그대로 복제하되, 피사체와 배경을 @Image2 네온 터널을 질주하는 @Image1 스포츠카로 교체.',
          },
        ],
      },
      pitfalls: {
        title: '비디오 편집·연장 시 흔한 문제와 해결법',
        subtitle: '점프컷, 색감 튐, 원치 않는 배경 왜곡을 미리 차단하세요.',
        items: [
          {
            problem: '소품 하나만 바꾸려 했는데 장면 전체가 새로 생성됨',
            cause: '새로 넣을 물건만 설명하고 @Video1의 카메라와 구도를 잠그는 문장을 생략했기 때문입니다.',
            fix: '항상 "@Video1의 카메라 무빙, 조명, 배경을 변경 없이 유지하고 오직 ~만 교체"로 문장을 시작하고 한 번에 한 요소만 수정하세요.',
          },
          {
            problem: '클립 연장(Extend) 이음새에서 밝기나 색감이 튐',
            cause: '연결되는 순간에 급격한 낮/밤 전환이나 과도한 화각 변화를 요구한 경우입니다.',
            fix: '연장 시작 후 처음 2초는 기존 마지막 프레임과 동일한 조명 방향과 초점 거리를 유지하며 부드럽게 이동시키세요.',
          },
          {
            problem: '모션 전이 결과가 다른 체형에서 뻣뻣하게 보임',
            cause: '원본 @Video1에 모션 블러가 심하거나 팔다리가 가려진 구간이 많기 때문입니다.',
            fix: '실루엣이 선명하고 가림이 적으며 1–2개의 명확한 동작을 담은 @Video1 클립을 참조로 사용하세요.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },
    ru: {
      badge: 'Seedance 2.5 Редактирование (Edit) и Продление (Extend)',
      highlights: ['Точечное редактирование (Edit)', 'Бесшовное продление до 30 сек', 'Сохранение камеры и света'],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt: 'Превью ИИ-видеоредактора Seedance 2.5: локальное редактирование Edit и бесшовное продление Extend',
      builder: {
        placeholder: 'Опишите, что заменить в @Video1 или как продолжить финальную сцену...',
        helperText: 'Выберите пресет Edit или Extend ниже, подкорректируйте промпт и перейдите прямо в студию Seedance 2.5.',
        modes: [
          {
            label: 'Замена одежды / реквизита',
            tag: 'Локальный Edit',
            prompt: 'Полностью сохранить движение камеры, позу героя и освещение из @Video1; заменить только куртку персонажа на красную кожаную куртку из @Image1 с естественными складками ткани.',
          },
          {
            label: 'Замена фона без швов',
            tag: 'Смена сцены',
            prompt: 'Сохранить все движения, тайминг и артикуляцию спикера из @Video1; бесшовно заменить офисный фон на светлую минималистичную студию из @Image1 с подходящим контровым светом.',
          },
          {
            label: 'Бесшовное продление 30 сек',
            tag: 'Video Extend',
            prompt: 'Бесшовно продлить @Video1 с последнего кадра ещё на 10 секунд: камера плавно продолжает отъезжать назад, открывая панораму оживлённой гавани на закате, с тем же цветокором и шумом моря.',
          },
          {
            label: 'Новая музыка и SFX',
            tag: 'Аудио Edit',
            prompt: 'Оставить весь видеоряд @Video1 без изменений; заменить саундтрек на бодрый lo-fi бит из @Audio1 и добавить чёткие звуки наливаемого эспрессо и гул кофейни в такт действиям.',
          },
        ],
      },
      specs: {
        title: 'Возможности Video Edit и Extend в Seedance 2.5',
        subtitle: 'Почему локальные правки и нативное продление клипов выгоднее полного перерендера с нуля.',
        headers: ['Сценарий', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Точечное редактирование (Edit)', pro25: 'Замена одежды, объектов, фона или аудио в @Video1', flash25: 'Быстрые превью-правки', v20: 'Обычно требуется полный перерендер' },
          { feature: 'Бесшовное продление (Extend)', pro25: 'Плавное продолжение клипа до 30 сек без скачков', flash25: 'Продление до 15 сек', v20: 'Базовая склейка кадров' },
          { feature: 'Перенос камеры и движений', pro25: 'До 10 видео-референсов @Video для хореографии', flash25: 'До 3 референсов @Video', v20: 'До 3 видео-референсов' },
          { feature: 'Единство света и цвета', pro25: 'Автоподстройка экспозиции, теней и зерна', flash25: 'Стандартная согласованность', v20: 'Часто нужен ручной цветокор' },
          { feature: 'Аудио-видео ресинк', pro25: 'Переозвучка SFX и музыки без сбоя липсинка', flash25: 'Базовая синхронизация SFX', v20: 'Отдельный постпродакшн' },
        ],
      },
      steps: {
        title: 'Как отредактировать или продлить клип за 3 шага',
        subtitle: 'Исправляйте одну конкретную деталь вместо того, чтобы заново перегенерировать удачный дубль.',
        items: [
          {
            title: 'Загрузите базовый клип как @Video1',
            desc: 'Импортируйте готовый ролик Seedance или живую съёмку (до 15 сек) в слот @Video1, а нужный элемент замены добавьте как @Image1 или @Audio1.',
          },
          {
            title: 'Чётко разделите «Сохранить» и «Изменить»',
            desc: 'Сначала закрепите базу («Сохранить траекторию камеры, лицо и свет из @Video1»), затем укажите ровно одну правку («заменить только кружку на @Image1»).',
          },
          {
            title: 'Продлите до 30 сек (Extend) и выведите 1080p',
            desc: 'Когда локальная правка идеальна, запустите бесшовный Extend с последнего кадра, чтобы логично завершить сцену без скачков цвета.',
          },
        ],
      },
      prompts: {
        title: '4 готовых промпта для редактирования и продления видео',
        subtitle: 'Рабочие формулы для смены гардероба, продакт-плейсмента, продолжения сцен и переноса операторской работы.',
        items: [
          {
            category: 'Смена одежды',
            title: 'Замена куртки без искажения танца',
            prompt: 'На 100% сохранить пластику танцора, лицо, студийный свет и ручную камеру из @Video1; заменить только худи на серебристый металлический бомбер с @Image1.',
          },
          {
            category: 'Замена товара',
            title: 'Интеграция бренда в живое видео',
            prompt: 'Сохранить все жесты и отражения на столе в @Video1; заменить белую бутылку без этикетки в руках актёра на брендированный флакон из @Image1 с читаемой этикеткой и реалистичными тенями.',
          },
          {
            category: 'Бесшовный Extend',
            title: 'Продолжение действия за пределы 15 секунд',
            prompt: 'Плавно продолжить @Video1 с последнего кадра: герой открывает тяжёлую деревянную дверь и выходит на заснеженный горный балкон, камера следует из-за плеча, прежнее зерно плёнки и шум холодного ветра.',
          },
          {
            category: 'Перенос камеры',
            title: 'Копирование операторского ритма на новый объект',
            prompt: 'В точности повторить нижний ракурс, резкий панорамный проход и ритм наезда из @Video1, заменив объект и локацию на спорткар из @Image1, мчащийся по неоновому тоннелю @Image2.',
          },
        ],
      },
      pitfalls: {
        title: 'Ошибки при редактировании и продлении видео и как их исправить',
        subtitle: 'Избегайте резких склеек, сдвига цветокоррекции и случайной перерисовки фона.',
        items: [
          {
            problem: 'Вместо замены одного объекта перерисовывается вся сцена',
            cause: 'В промпте описан только новый предмет, но не зафиксированы камера и композиция @Video1.',
            fix: 'Всегда начинайте с фразы: «Сохранить движение камеры, свет и фон @Video1 без изменений; изменить ТОЛЬКО...» и меняйте по одному параметру.',
          },
          {
            problem: 'На стыке продления (Extend) видна вспышка или скачок яркости',
            cause: 'В момент перехода запрошена резкая смена времени суток или крупности плана.',
            fix: 'Сохраняйте одинаковое направление света и фокусное расстояние на стыке и ведите камеру плавно без монтажной склейки.',
          },
          {
            problem: 'Перенос движений выглядит скованно на другом персонаже',
            cause: 'В исходном @Video1 сильное смазывание движения или перекрытые конечности.',
            fix: 'Берите чёткий @Video1 с хорошо читаемым силуэтом и 1–2 основными движениями без частых склеек.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },
    th: {
      badge: 'Seedance 2.5 แก้ไขวิดีโอเฉพาะจุด (Edit) & ต่อคลิปไร้รอยต่อ (Extend)',
      highlights: ['แก้ไขเฉพาะจุดไม่พังทั้งคลิป (Edit)', 'ต่อความยาวไร้รอยต่อถึง 30 วินาที', 'คงมุมกล้องและแสงเดิมครบถ้วน'],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt: 'ตัวอย่างโปรแกรมตัดต่อวิดีโอ AI Seedance 2.5 สำหรับการแก้ไขเฉพาะจุด Edit และการต่อคลิป Extend',
      builder: {
        placeholder: 'ระบุจุดที่ต้องการเปลี่ยนใน @Video1 หรืออธิบายฉากที่จะต่อจากเฟรมสุดท้าย...',
        helperText: 'เลือกพรีเซ็ต Edit หรือ Extend ด้านล่าง ปรับแต่งคำสั่ง แล้วเปิดใช้งานในสตูดิโอ Seedance 2.5 ได้ทันที',
        modes: [
          {
            label: 'เปลี่ยนชุด / เปลี่ยนพร็อพ',
            tag: 'Edit เฉพาะจุด',
            prompt: 'คงการเคลื่อนไหวกล้อง ท่าทางตัวแบบ และแสงจาก @Video1 ไว้ทั้งหมด เปลี่ยนเฉพาะแจ็กเก็ตของตัวแบบเป็นแจ็กเก็ตหนังสีแดงจาก @Image1 ให้รอยยับผ้าพริ้วตามการเคลื่อนไหวสมจริง',
          },
          {
            label: 'เปลี่ยนฉากหลังเนียนกริบ',
            tag: 'สลับฉากหลัง',
            prompt: 'คงท่าทาง จังหวะ และปากพูดของผู้บรรยายจาก @Video1 เหมือนเดิมทุกประการ เปลี่ยนเฉพาะฉากหลังออฟฟิศเป็นสตูดิโอมินิมอลแสงธรรมชาติใน @Image1 พร้อมปรับแสงริมไลต์ให้กลมกลืน',
          },
          {
            label: 'ต่อคลิปไร้รอยต่อ 30 วินาที',
            tag: 'Video Extend',
            prompt: 'ต่อยอด @Video1 จากเฟรมสุดท้ายอย่างลื่นไหลอีก 10 วินาที: กล้องถอยออกช้าๆ ต่อเนื่องจนเห็นภาพมุมกว้างของท่าเรือคึกคักยามพระอาทิตย์ตก คงโทนสีและเสียงลมทะเลต่อเนื่อง',
          },
          {
            label: 'เปลี่ยนเพลงและใส่ SFX ใหม่',
            tag: 'แก้ไขเสียง',
            prompt: 'คงภาพทั้งหมดของ @Video1 ไว้เหมือนเดิม เปลี่ยนเพลงประกอบเป็นจังหวะโลไฟสนุกๆ จาก @Audio1 และเพิ่มเสียงรินเอสเปรสโซคมชัดกับเสียงบรรยากาศคาเฟ่ให้ตรงจังหวะภาพ',
          },
        ],
      },
      specs: {
        title: 'เปรียบเทียบความสามารถ Video Edit และ Extend ของ Seedance 2.5',
        subtitle: 'แก้เฉพาะจุดที่ต้องการแทนการสุ่มสร้างใหม่ทั้งคลิป ประหยัดทั้งเวลาและเครดิตสำหรับงานเชิงพาณิชย์',
        headers: ['รูปแบบงาน', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'แก้ไขเฉพาะจุด (Edit)', pro25: 'เปลี่ยนชุด วัตถุ ฉากหลัง หรือเสียงจาก @Video1', flash25: 'พรีวิวแก้ไขเฉพาะจุดแบบเร็ว', v20: 'ส่วนใหญ่ต้องสร้างใหม่ทั้งคลิป' },
          { feature: 'ต่อวิดีโอไร้รอยต่อ (Extend)', pro25: 'ต่อคลิปเนียนยาวสุด 30 วินาทีไม่สะดุด', flash25: 'ต่อความยาวสูงสุด 15 วินาที', v20: 'ต่อเฟรมพื้นฐานเท่านั้น' },
          { feature: 'ถ่ายทอดมุมกล้องและท่าทาง', pro25: 'อ้างอิง @Video สูงสุด 10 คลิป', flash25: 'อ้างอิง @Video สูงสุด 3 คลิป', v20: 'อ้างอิงวิดีโอสูงสุด 3 คลิป' },
          { feature: 'ความต่อเนื่องของแสงและสี', pro25: 'แมตช์แสง เงา และเกรนฟิล์มอัตโนมัติ', flash25: 'ความต่อเนื่องระดับมาตรฐาน', v20: 'มักต้องเกรดสีเพิ่มภายหลัง' },
          { feature: 'ปรับเสียงซิงก์ภาพใหม่', pro25: 'เปลี่ยน SFX/เพลงโดยไม่ทำลายลิปซิงก์เดิม', flash25: 'ซิงก์ SFX พื้นฐาน', v20: 'ต้องแยกไปตัดต่อภายนอก' },
        ],
      },
      steps: {
        title: 'แก้ไขหรือต่อคลิปวิดีโอด้วย AI ใน 3 ขั้นตอน',
        subtitle: 'ล็อกสิ่งที่อยากเก็บไว้ก่อน แล้วค่อยระบุจุดเปลี่ยนแปลงเพียงอย่างเดียวเพื่อรักษาช็อตดีๆ เดิมเอาไว้',
        items: [
          {
            title: 'อัปโหลดคลิปต้นฉบับเป็น @Video1',
            desc: 'นำเข้าวิดีโอที่สร้างจาก Seedance หรือฟุตเทจถ่ายจริง (ไม่เกิน 15 วินาที) เป็น @Video1 พร้อมแนบภาพหรือเสียงที่จะนำมาแทนที่เป็น @Image1 หรือ @Audio1',
          },
          {
            title: 'แยกคำสั่ง "คงไว้" และ "เปลี่ยนเฉพาะ" ให้ชัด',
            desc: 'ขึ้นต้นด้วยการล็อกความนิ่ง ("คงมุมกล้อง ใบหน้า และแสงเดิมจาก @Video1") แล้วค่อยระบุจุดเดียวที่อยากแก้ ("เปลี่ยนเฉพาะแก้วน้ำเป็น @Image1")',
          },
          {
            title: 'ต่อยอด Extend ถึง 30 วินาทีและส่งออก 1080p',
            desc: 'เมื่อจุดที่แก้ลงตัวแล้ว สามารถสั่ง Extend ต่อจากเฟรมสุดท้ายเพื่อปิดจบเรื่องราวได้เนียนตาโดยไม่มีอาการสีกระโดด',
          },
        ],
      },
      prompts: {
        title: '4 เทมเพลต Prompt แก้ไขและต่อคลิปวิดีโอพร้อมใช้',
        subtitle: 'สูตรคำสั่งสำหรับเปลี่ยนเสื้อผ้า เปลี่ยนสินค้าโฆษณา ต่อฉากยาว และก๊อปปี้จังหวะมุมกล้องระดับโปร',
        items: [
          {
            category: 'เปลี่ยนเสื้อผ้า',
            title: 'เปลี่ยนแจ็กเก็ตโดยท่าเต้นไม่เพี้ยน',
            prompt: 'คงท่าเต้น ใบหน้า แสงสตูดิโอ และมุมกล้องแฮนด์เฮลด์ของนักเต้นใน @Video1 ไว้ 100% เปลี่ยนเฉพาะเสื้อฮู้ดเป็นแจ็กเก็ตบอมเบอร์สีเงินเมทัลลิกจาก @Image1',
          },
          {
            category: 'เปลี่ยนสินค้าโฆษณา',
            title: 'วางขวดแบรนด์แทนพร็อพในคลิปจริง',
            prompt: 'คงทุกการเคลื่อนไหวของมือและเงาสะท้อนบนโต๊ะใน @Video1 เปลี่ยนขวดสีขาวไม่มีฉลากในมือนักแสดงเป็นขวดสินค้าแบรนด์จาก @Image1 ให้ฉลากอ่านชัดและเงาสมจริง',
          },
          {
            category: 'ต่อคลิปไร้รอยต่อ',
            title: 'เล่าเรื่องต่อจากวินาทีที่ 15 อย่างลื่นไหล',
            prompt: 'ต่อยอด @Video1 จากเฟรมสุดท้ายอย่างนุ่มนวล: ตัวเอกเปิดประตูไม้บานใหญ่เดินออกไปที่ระเบียงภูเขาหิมะ กล้องตามหลังเหนือไหล่ คงเกรนฟิล์มและเสียงลมหนาวต่อเนื่อง',
          },
          {
            category: 'ถ่ายทอดมุมกล้อง',
            title: 'ก๊อปปี้จังหวะกล้องมือโปรใส่ตัวแบบใหม่',
            prompt: 'ถอดแบบจังหวะแพนเร็วมุมต่ำและซูมอินจาก @Video1 อย่างแม่นยำ แต่เปลี่ยนตัวแบบและฉากเป็นรถสปอร์ตจาก @Image1 ซิ่งผ่านอุโมงค์นีออนใน @Image2',
          },
        ],
      },
      pitfalls: {
        title: 'ปัญหาที่พบบ่อยเวลาแก้ไขและต่อคลิป พร้อมวิธีแก้',
        subtitle: 'เลี่ยงอาการภาพกระตุก สีโดด และฉากหลังถูกสร้างใหม่โดยไม่ได้ตั้งใจ',
        items: [
          {
            problem: 'อยากแก้แค่วัตถุเดียว แต่ระบบสร้างฉากใหม่หมดทั้งคลิป',
            cause: 'Prompt อธิบายแต่ของใหม่โดยไม่ล็อกมุมกล้องและองค์ประกอบเดิมของ @Video1',
            fix: 'ขึ้นต้นเสมอด้วย "คงมุมกล้อง แสง และฉากหลังของ @Video1 ไว้เหมือนเดิม เปลี่ยนเฉพาะ..." และแก้ทีละ 1 จุด',
          },
          {
            problem: 'รอยต่อตอน Extend มีอาการแสงกระพริบหรือสว่างโดด',
            cause: 'สั่งเปลี่ยนช่วงเวลาหรือแสงกะทันหันตรงเฟรมรอยต่อพอดี',
            fix: 'คงทิศทางแสงและระยะเลนส์เดิมในช่วง 2 วินาทีแรกของการต่อคลิป แล้วปล่อยให้กล้องเคลื่อนไหลต่อเนื่องแทนการตัดภาพ',
          },
          {
            problem: 'ถ่ายทอดท่าทางแล้วตัวละครดูแข็งไม่เป็นธรรมชาติ',
            cause: 'คลิปต้นแบบ @Video1 มีโมชันเบลอหนักหรือแขนขาถูกบัง',
            fix: 'เลือกคลิป @Video1 ที่คมชัด เห็นสรีระชัดเจน ไม่มีวัตถุบัง และมีแอ็กชันหลักเพียง 1–2 จังหวะ',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },
    vi: {
      badge: 'Seedance 2.5 Chỉnh Sửa (Edit) & Kéo Dài Video (Extend)',
      highlights: ['Chỉnh sửa cục bộ giữ nguyên góc máy', 'Kéo dài mượt mà lên đến 30 giây', 'Bảo toàn ánh sáng & màu sắc gốc'],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt: 'Xem trước trình chỉnh sửa video AI Seedance 2.5 với tính năng Edit cục bộ và Extend liền mạch',
      builder: {
        placeholder: 'Mô tả chi tiết cần thay đổi trong @Video1 hoặc diễn biến nối tiếp từ khung hình cuối...',
        helperText: 'Chọn mẫu Edit hoặc Extend bên dưới, tùy chỉnh prompt rồi mở thẳng trong Seedance 2.5 Studio.',
        modes: [
          {
            label: 'Đổi trang phục / đạo cụ',
            tag: 'Edit cục bộ',
            prompt: 'Giữ nguyên hoàn toàn chuyển động máy quay, tư thế nhân vật và ánh sáng của @Video1; chỉ thay áo khoác của nhân vật thành áo khoác da màu đỏ từ @Image1, nếp gấp vải tự nhiên.',
          },
          {
            label: 'Thay phông nền không vết cắt',
            tag: 'Đổi bối cảnh',
            prompt: 'Bảo toàn chính xác cử chỉ, nhịp điệu và khẩu hình của người dẫn từ @Video1; thay phông nền văn phòng sang studio tối giản ngập nắng trong @Image1, khớp ánh sáng viền tự nhiên.',
          },
          {
            label: 'Kéo dài mượt tới 30 giây',
            tag: 'Video Extend',
            prompt: 'Nối dài @Video1 mượt mà từ khung hình cuối thêm 10 giây: máy quay tiếp tục lùi chậm để lộ toàn cảnh bến cảng nhộn nhịp lúc hoàng hôn, giữ nguyên màu phim và tiếng gió biển.',
          },
          {
            label: 'Đổi nhạc nền & thêm SFX',
            tag: 'Edit âm thanh',
            prompt: 'Giữ nguyên toàn bộ hình ảnh của @Video1; thay nhạc nền bằng giai điệu lo-fi sôi động từ @Audio1 và thêm tiếng rót cà phê sắc nét cùng tiếng trò chuyện quán xá khớp từng hành động.',
          },
        ],
      },
      specs: {
        title: 'So Sánh Tính Năng Chỉnh Sửa (Edit) & Kéo Dài (Extend) Seedance 2.5',
        subtitle: 'Sửa đúng một chi tiết thay vì tốn công và tín dụng tạo lại cả đoạn video từ đầu.',
        headers: ['Quy trình', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Chỉnh sửa cục bộ (Edit)', pro25: 'Đổi trang phục, đồ vật, bối cảnh hoặc âm thanh từ @Video1', flash25: 'Xem trước bản sửa nhanh', v20: 'Thường phải tạo lại toàn bộ' },
          { feature: 'Kéo dài mượt mà (Extend)', pro25: 'Nối tiếp liền mạch tối đa 30 giây không giật khung', flash25: 'Kéo dài tối đa 15 giây', v20: 'Chỉ ghép khung cơ bản' },
          { feature: 'Sao chép chuyển động / góc máy', pro25: 'Tối đa 10 video tham chiếu @Video', flash25: 'Tối đa 3 @Video tham chiếu', v20: 'Tối đa 3 video tham chiếu' },
          { feature: 'Đồng nhất ánh sáng & màu sắc', pro25: 'Tự động khớp ánh sáng, đổ bóng và hạt phim', flash25: 'Đồng nhất tiêu chuẩn', v20: 'Thường cần chỉnh màu hậu kỳ' },
          { feature: 'Đồng bộ lại âm thanh', pro25: 'Thay SFX / nhạc nền không làm lệch khẩu hình', flash25: 'Đồng bộ SFX cơ bản', v20: 'Cần hậu kỳ phần mềm ngoài' },
        ],
      },
      steps: {
        title: '3 Bước Chỉnh Sửa Hoặc Kéo Dài Video AI Chuẩn Xác',
        subtitle: 'Cố định những gì đã đẹp trước rồi mới thay đổi đúng một chi tiết mục tiêu.',
        items: [
          {
            title: 'Tải clip gốc lên làm @Video1',
            desc: 'Nhập video vừa tạo từ Seedance hoặc cảnh quay thực tế (tối đa 15 giây) vào @Video1, kèm hình ảnh hoặc âm thanh thay thế ở @Image1 hoặc @Audio1.',
          },
          {
            title: 'Ghi rõ phần "Giữ nguyên" và phần "Chỉ thay đổi"',
            desc: 'Mở đầu bằng việc khóa ổn định ("Giữ nguyên quỹ đạo máy quay, gương mặt và ánh sáng của @Video1"), sau đó nêu đúng 1 chỉnh sửa duy nhất ("chỉ thay chiếc cốc bằng @Image1").',
          },
          {
            title: 'Kéo dài Extend lên 30 giây hoặc xuất 1080p',
            desc: 'Khi bản chỉnh sửa đã đạt chuẩn, chạy thêm bước Extend từ khung hình cuối để khép lại cảnh quay trọn vẹn mà không bị nhảy màu.',
          },
        ],
      },
      prompts: {
        title: '4 Mẫu Prompt Chỉnh Sửa & Kéo Dài Video Dùng Ngay',
        subtitle: 'Cấu trúc thực chiến cho đổi trang phục, ghép sản phẩm quảng cáo, nối dài cảnh quay và sao chép góc máy.',
        items: [
          {
            category: 'Đổi trang phục',
            title: 'Thay áo khoác mà không vỡ động tác nhảy',
            prompt: 'Giữ nguyên 100% chuyển động cơ thể vũ công, khuôn mặt, ánh sáng studio và góc máy cầm tay của @Video1; chỉ thay áo hoodie thành áo khoác bomber bạc ánh kim trong @Image1.',
          },
          {
            category: 'Thay sản phẩm',
            title: 'Chèn sản phẩm thương hiệu vào video quay thật',
            prompt: 'Bảo toàn mọi cử chỉ tay và bóng phản chiếu trên mặt bàn trong @Video1; thay chai trắng trơn trên tay diễn viên bằng chai có nhãn thương hiệu từ @Image1, giữ chữ sắc nét và đổ bóng thật.',
          },
          {
            category: 'Kéo dài liền mạch',
            title: 'Tiếp nối diễn biến vượt mốc 15 giây',
            prompt: 'Tiếp tục @Video1 mượt mà từ khung cuối: nhân vật chính đẩy cánh cửa gỗ nặng bước ra ban công núi tuyết, máy quay bám theo qua vai, đồng bộ hạt phim và tiếng gió lạnh.',
          },
          {
            category: 'Sao chép góc máy',
            title: 'Áp dụng nhịp máy quay chuyên nghiệp cho chủ thể mới',
            prompt: 'Tái hiện chính xác cú lia máy góc thấp và nhịp zoom-in của @Video1, nhưng thay chủ thể và bối cảnh thành chiếc siêu xe từ @Image1 lao qua đường hầm neon ở @Image2.',
          },
        ],
      },
      pitfalls: {
        title: '3 Lỗi Khi Chỉnh Sửa & Kéo Dài Video Và Cách Khắc Phục',
        subtitle: 'Tránh lộ vết ghép, lệch màu và biến dạng phông nền ngoài ý muốn.',
        items: [
          {
            problem: 'Muốn sửa một chi tiết nhưng toàn bộ cảnh bị vẽ lại',
            cause: 'Prompt chỉ mô tả vật thể mới mà quên khóa góc máy và bố cục của @Video1.',
            fix: 'Luôn bắt đầu bằng "Giữ nguyên chuyển động máy quay, ánh sáng và bối cảnh của @Video1; CHỈ thay đổi..." và sửa từng yếu tố một.',
          },
          {
            problem: 'Đoạn nối Extend bị chớp sáng hoặc nhảy tông màu',
            cause: 'Yêu cầu đổi thời điểm ngày/đêm hoặc thay đổi cỡ cảnh quá gắt ngay tại điểm nối.',
            fix: 'Giữ nguyên hướng sáng và tiêu cự ống kính trong 2 giây chuyển tiếp đầu tiên, để máy quay trượt mượt thay vì cắt cảnh.',
          },
          {
            problem: 'Sao chép chuyển động bị cứng trên nhân vật có vóc dáng khác',
            cause: 'Clip gốc @Video1 bị nhòe chuyển động mạnh hoặc tay chân bị che khuất.',
            fix: 'Chọn clip tham chiếu @Video1 sắc nét, đường nét cơ thể rõ ràng không bị che và chỉ có 1–2 động tác chính.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['video-editor'],
    },
  },

  'ai-voice-lip-sync': {
    ja: {
      badge: 'Seedance 2.5 ネイティブ音声生成 & 多言語リップシンク',
      highlights: ['10言語以上の高精度リップシンク', '最大10本の @Audio 声質ロック', 'セリフ＋効果音を1パス同時生成'],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt: 'Seedance 2.5 のネイティブAI音声生成、多言語リップシンク、@Audio 声質ロックのプレビュー',
      builder: {
        placeholder: 'セリフを引用符で囲み、話し方・言語・@Audio1 の声質参照を指定...',
        helperText: '下のナレーション・会話・ビート同期・ASMRプリセットから選んで Seedance 2.5 スタジオでそのまま試せます。',
        modes: [
          {
            label: 'トーク・解説リップシンク',
            tag: '高精度リップシンク',
            prompt: '温かみのあるポッドキャストスタジオで @Image1 のプレゼンターをミディアムクローズアップ撮影。@Audio1 の声質で明瞭な日本語で話す：「Seedance 2.5なら、映像と自然なリップシンク音声を一度で同時生成できます。」自然な手振りと正確な口元同期、スタジオマイク収録音質。',
          },
          {
            label: '複数カット声質ロック',
            tag: 'ショートドラマ向け',
            prompt: '雨粒の伝う深夜のダイナーで、主人公 @Image1（声質を @Audio1 に固定）と師匠 @Image2（声質を @Audio2 に固定）が掛け合い会話をするツーショット。自然なやり取り、控えめなジャズと窓を打つ雨音。',
          },
          {
            label: 'ビート同期ミュージックビデオ',
            tag: '@Audio リズム同期',
            prompt: '@Image1 のパフォーマーがネオン輝くストリートで @Audio1 のドラムドロップとボーカルのリズムに厳密に合わせて踊る。スネアの拍ごとにジンバルで力強くプッシュイン、1080p高コントラスト映像。',
          },
          {
            label: 'ASMR・物理フォーリー効果音',
            tag: '空間オーディオ',
            prompt: '熱々の鉄板ステーキにガーリックバターを注ぐマクロ料理カット。澄み切ったバイノーラルなジュワッという焼き音とナイフで切る音、ドラマチックなトップライトに立ち上る湯気、BGMなし。',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 ネイティブ音声・リップシンク仕様比較',
        subtitle: '映像と音声を同時に統合生成することで、後付け吹き替え特有の機械的なズレを解消します。',
        headers: ['音声機能', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: '音声リファレンス上限', pro25: '最大10本の @Audio（声・BGM・SFX）', flash25: '最大3本の @Audio', v20: '最大3ファイル' },
          { feature: '対応リップシンク言語', pro25: '日・英・中・韓・西・仏など10言語以上＆アクセント', flash25: '主要グローバル言語に対応', v20: '基本的な英・中同期' },
          { feature: 'カット跨ぎの声質一貫性', pro25: '@Audio1 で別カットでも同じ声色を維持', flash25: '単一クリップ内で安定', v20: 'カット切替で声色が変わりやすい' },
          { feature: 'ステレオ空間音・フォーリー', pro25: 'セリフ＋立体SFX＋BGMを1パス同時出力', flash25: '高速な音画同時生成', v20: '基本的な同時音声' },
          { feature: '最大連続セリフ尺', pro25: '最大30秒の途切れない発話', flash25: '最大15秒', v20: '最大15秒' },
        ],
      },
      steps: {
        title: '違和感ゼロのリップシンクAI動画を3ステップで作成',
        subtitle: 'ノイズの少ない声素材、尺に合った文字数、口元が見える構図の3点がスタジオ品質の鍵です。',
        items: [
          {
            title: 'クリアな声の基準素材（@Audio1）を用意',
            desc: 'BGMや環境雑音の入っていない5〜10秒のドライな音声クリップを @Audio1 としてアップロードすると、声の高さ・抑揚・声質を正確に固定できます。',
          },
          {
            title: 'セリフを引用符で囲み、秒間文字数を調整',
            desc: '日本語は1秒あたり4〜5文字（10秒で約40〜45文字）、英語は毎秒2.5語程度が目安です。引用符で発話内容を明記し、「落ち着いた温かみのある口調」などトーンを添えます。',
          },
          {
            title: '口元を明瞭にフレーミングし 1080p で出力',
            desc: '目線高さのバストアップ〜ミディアムクローズアップで唇を遮らない構図にし、環境音を控えめに指定することで声がクリアに際立ちます。',
          },
        ],
      },
      prompts: {
        title: 'そのまま使える音声・リップシンク用プロンプト4選',
        subtitle: 'ブランド解説アバター、AIショートドラマ、多言語ローカライズ広告、リズム同期MVに最適です。',
        items: [
          {
            category: 'ブランド紹介',
            title: 'クリアな日本語プレゼン＆口元同期',
            prompt: '明るいモダンスタジオでスピーカー @Image1 を目線高さのミディアムクローズアップ撮影。@Audio1 の落ち着いた声質で温かく日本語で話す：「商品写真を1枚アップロードするだけで、スタジオ品質のCM動画が完成します。」自然な頷き、クリアなピンマイク音質。',
          },
          {
            category: 'AIショートドラマ',
            title: '2人の感情的な掛け合いシーン',
            prompt: '薄暗い地下鉄車内の肩越し切り返しカット。女性 @Image1（声質 @Audio1）が切迫した小声で囁く：「次の駅が最後のチャンスよ。」男性 @Image2（声質 @Audio2）が静かに応える：「なら、後ろは振り返るな。」控えめな電車の走行音。',
          },
          {
            category: '多言語ローカライズ',
            title: '自然な発音と顎の動きまで連動するインタビュー',
            prompt: '暖かい光のカフェでシェフ @Image1 が丁寧で生き生きとした日本語でハンドドリップの魅力を語るインタビューカット。唇と顎の動きが正確に連動し、背景に陶器のカップ音と控えめなスチーム音。',
          },
          {
            category: 'ビート同期MV',
            title: 'ボーカルとベースライン駆動のステージ演出',
            prompt: 'ボリュームライトのスポット照明の下で歌手 @Image1 が @Audio1 のボーカルと重低音にピタリと合わせて熱唱。サビの瞬間にカメラが鋭くパンチイン、臨場感あるライブホールの残響音。',
          },
        ],
      },
      pitfalls: {
        title: 'AI音声・リップシンクでよくある失敗と確実な対処法',
        subtitle: '早口での途中切れ、別カットでの声変わり、BGM被りによる誤作動を解消します。',
        items: [
          {
            problem: '話し手が異常な早口になる、またはセリフの途中で動画が終わる',
            cause: '8〜10秒の尺に対して文字数を詰め込みすぎている。',
            fix: '10秒あたり日本語40〜45文字（英語20〜25語）以内に抑えるか、生成尺を15〜20秒へ延ばして自然な間を確保します。',
          },
          {
            problem: 'カット2に切り替わると同じキャラクターの声が変わる',
            cause: '「低い男性の声」といったテキスト指定だけで、@Audio 基準を使っていない。',
            fix: 'キャラクターごとに5〜8秒の純粋な声サンプルを決め、全カットで共通の @Audio1 / @Audio2 として紐づけます。',
          },
          {
            problem: 'BGMが大きすぎて声が埋もれる、または無言なのに口が動く',
            cause: '強いBGMが混ざった音声を @Audio1 にアップロードしている。',
            fix: '声だけのドライ音源を @Audio1 として使用し、環境音は「ごく小さな室内アンビエンス」と明記します。',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },
    ko: {
      badge: 'Seedance 2.5 네이티브 AI 오디오 & 다국어 립싱크',
      highlights: ['10개 이상 언어 정밀 립싱크', '최대 10개 @Audio 음색 고정', '대사 + 효과음 원패스 동시 생성'],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt: 'Seedance 2.5 네이티브 AI 오디오 생성, 다국어 립싱크 및 @Audio 음색 고정 미리보기',
      builder: {
        placeholder: '따옴표 안에 정확한 대사, 감정 톤, 언어, @Audio1 음성 레퍼런스를 입력하세요...',
        helperText: '아래 대사·더빙·비트 싱크·ASMR 프리셋을 선택하면 Seedance 2.5 스튜디오에서 바로 테스트할 수 있습니다.',
        modes: [
          {
            label: '스피킹 립싱크',
            tag: '네이티브 립싱크',
            prompt: '따뜻한 팟캐스트 스튜디오에서 @Image1 진행자를 미디엄 클로즈업 촬영. @Audio1 음색을 사용해 또렷한 한국어로 말함: "Seedance 2.5는 시네마틱 영상과 정확한 립싱크 음성을 한 번에 생성합니다." 자연스러운 손짓, 정교한 입 모양 동기화, 깔끔한 스튜디오 마이크 음질.',
          },
          {
            label: '멀티샷 음색 고정',
            tag: '숏폼 드라마',
            prompt: '빗방울이 흐르는 심야 다이너에서 주인공 @Image1(@Audio1 음색 고정)과 멘토 @Image2(@Audio2 음색 고정)가 주고받는 투샷 대화. 자연스러운 턴테이킹, 잔잔한 재즈와 창문을 두드리는 빗소리.',
          },
          {
            label: '비트 싱크 뮤직비디오',
            tag: '@Audio 리듬 동기화',
            prompt: '네온 스트리트웨어 차림의 @Image1 퍼포머가 @Audio1의 드럼 드롭과 보컬 리듬에 정확히 맞춰 춤추는 빠른 컷 편집. 스네어 박자마다 다이내믹한 짐벌 푸시인, 1080p 고대비.',
          },
          {
            label: 'ASMR & 물리 폴리 효과음',
            tag: '공간 음향',
            prompt: '달궈진 주물 팬의 스테이크 위에 갈릭 버터를 붓는 매크로 요리 샷. 생생한 바이노럴 지글거림과 칼질 사운드, 드라마틱한 탑 라이트 속 피어오르는 김, 배경음악 없음.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 네이티브 오디오 & 립싱크 스펙 비교',
        subtitle: '영상과 오디오를 한 번에 통합 생성해 어색한 후반 더빙 없이 자연스러운 발화와 공간감을 구현합니다.',
        headers: ['오디오 기능', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: '오디오 레퍼런스 입력', pro25: '최대 10개 @Audio (음성·BGM·SFX)', flash25: '최대 3개 @Audio', v20: '최대 3개 오디오 파일' },
          { feature: '립싱크 지원 언어', pro25: '한·영·중·일·스페인어 등 10+ 언어 및 억양', flash25: '주요 글로벌 언어 지원', v20: '기본 영/중 립싱크' },
          { feature: '멀티샷 캐릭터 음색 일관성', pro25: '@Audio1으로 컷 전환 시에도 음색 유지', flash25: '단일 클립 내 안정적 유지', v20: '컷 전환 시 음색 변동 발생' },
          { feature: '듀얼 스테레오 & 폴리 SFX', pro25: '대사 + 공간 SFX + BGM 원패스 동시 출력', flash25: '빠른 영상·오디오 동시 생성', v20: '기본 통합 오디오' },
          { feature: '최대 연속 대사 길이', pro25: '최대 30초 끊김 없는 발화', flash25: '최대 15초', v20: '최대 15초' },
        ],
      },
      steps: {
        title: '완벽한 립싱크 AI 영상을 만드는 3단계',
        subtitle: '깔끔한 보컬 레퍼런스, 길이에 맞는 대사 분량, 입이 잘 보이는 구도가 핵심입니다.',
        items: [
          {
            title: '잡음 없는 순수 보컬 샘플 업로드 (@Audio1)',
            desc: '배경음악이나 잡음이 없는 5–10초 분량의 깨끗한 음성 클립을 @Audio1로 올리면 Seedance 2.5가 음높이, 억양, 성별 음색을 정확하게 고정합니다.',
          },
          {
            title: '대사는 따옴표로 묶고 초당 글자 수 조절',
            desc: '한국어 기준 1초당 약 3.5–4.5음절(10초에 약 35–42자), 영어는 초당 2.5단어가 적당합니다. 따옴표 안에 대사를 적고 "차분하고 따뜻한 톤"처럼 감정 지시를 함께 넣으세요.',
          },
          {
            title: '입 모양이 선명한 구도로 1080p 렌더링',
            desc: '눈높이 미디엄 클로즈업으로 입술이 가려지지 않게 프레이밍하고, 배경 효과음은 작게 분리 지정하면 목소리가 또렷하게 살아납니다.',
          },
        ],
      },
      prompts: {
        title: '바로 쓰는 보이스 & 립싱크 프롬프트 4선',
        subtitle: '브랜드 발표자, AI 숏드라마, 다국어 로컬라이징 광고, 리듬 싱크 MV에 즉시 활용할 수 있습니다.',
        items: [
          {
            category: '브랜드 발표자',
            title: '깔끔한 한국어 제품 소개 립싱크',
            prompt: '밝고 모던한 스튜디오에서 발표자 @Image1을 눈높이 미디엄 클로즈업 촬영. @Audio1의 따뜻한 음색으로 또렷한 한국어로 말함: "제품 사진 한 장만으로 스튜디오급 상업 광고를 가장 빠르게 완성해 보세요." 부드러운 고개 끄덕임, 깨끗한 핀마이크 오디오.',
          },
          {
            category: 'AI 숏드라마',
            title: '두 인물의 감정선 있는 대화 씬',
            prompt: '어둑한 지하철 객차 안 어깨 너머 리버스 앵글 대화. 여성 @Image1(음성 @Audio1)이 다급하게 속삭임: "이제 한 정거장밖에 안 남았어." 남성 @Image2(음성 @Audio2)가 낮게 답함: "그럼 절대 뒤돌아보지 마." 은은한 전철 진동음 SFX.',
          },
          {
            category: '다국어 로컬라이징',
            title: '자연스러운 일본어·외국어 발음과 턱 움직임 연동',
            prompt: '따뜻한 카페 인터뷰 샷에서 셰프 @Image1이 친절하고 활기찬 톤의 일본어로 자연스럽게 이야기한다. 정확한 입술과 턱 움직임, 배경에 잔잔한 도자기 컵 부딪히는 소리와 멀리서 들리는 에스프레소 스팀 소리.',
          },
          {
            category: '비트 싱크 MV',
            title: '보컬과 베이스라인에 맞춘 무대 연출',
            prompt: '볼류메트릭 무대 스포트라이트 아래 가수 @Image1이 @Audio1의 보컬과 베이스라인에 정확히 맞춰 열창. 후렴 드롭 순간 카메라 돌리 펀치인, 생생한 콘서트홀 잔향.',
          },
        ],
      },
      pitfalls: {
        title: 'AI 음성 & 립싱크 자주 발생하는 문제와 해결책',
        subtitle: '대사 잘림, 컷 전환 시 목소리 바뀜, 배경음 간섭 문제를 한 번에 해결합니다.',
        items: [
          {
            problem: '화자가 너무 빨리 말하거나 문장 도중에 영상이 끊김',
            cause: '8–10초 길이의 클립에 너무 긴 대사를 한꺼번에 넣었기 때문입니다.',
            fix: '10초당 한국어 40자 내외(영어 20–25단어)로 분량을 맞추거나, 생성 길이를 15–20초로 늘려 자연스러운 호흡을 확보하세요.',
          },
          {
            problem: '두 번째 컷으로 넘어가면 같은 인물 목소리가 달라짐',
            cause: '"중저음 남성 목소리"처럼 텍스트 설명에만 의존하고 @Audio 앵커를 쓰지 않은 경우입니다.',
            fix: '캐릭터마다 동일한 5–8초 깨끗한 보컬 샘플을 지정해 모든 샷에서 @Audio1 / @Audio2로 일관되게 바인딩하세요.',
          },
          {
            problem: '음악이 대사를 덮거나 대사 없는 구간에 입이 잘못 움직임',
            cause: '배경음악이 크게 섞인 오디오 샘플을 @Audio1로 업로드했기 때문입니다.',
            fix: '배경음이 제거된 드라이 보컬만 @Audio1로 올리고, 배경 소리는 "아주 잔잔한 실내 앰비언스"로 명시하세요.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },
    ru: {
      badge: 'Seedance 2.5 Нативный AI-звук и Липсинк',
      highlights: ['Липсинк на 10+ языках', 'До 10 голосовых якорей @Audio', 'Речь + SFX за один проход'],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt: 'Превью нативной генерации аудио, мультиязычного липсинка и фиксации голоса @Audio в Seedance 2.5',
      builder: {
        placeholder: 'Укажите точную реплику в кавычках, интонацию, язык и голосовой референс @Audio1...',
        helperText: 'Выберите пресет для диалога, озвучки, клипа под бит или ASMR и запустите его прямо в студии Seedance 2.5.',
        modes: [
          {
            label: 'Речь и липсинк',
            tag: 'Нативный липсинк',
            prompt: 'Средний крупный план ведущего @Image1 в тёплой подкаст-студии. Говорит чётко по-русски тембром голоса @Audio1: «Seedance 2.5 создаёт кинематографичное видео и точный липсинк за один проход». Естественная жестикуляция, точное совпадение губ, чистый студийный микрофон.',
          },
          {
            label: 'Фиксация голосов в сценах',
            tag: 'Сериал / драма',
            prompt: 'Двухплановая сцена в ночном кафе с каплями дождя на стекле: герой @Image1 (голос закреплён за @Audio1) и наставник @Image2 (голос закреплён за @Audio2) ведут живой диалог. Тихий джаз на фоне, стук дождя по окну.',
          },
          {
            label: 'Клип в ритм музыки',
            tag: 'Ритм @Audio',
            prompt: 'Динамичный неоновый стритвир-перформанс с @Image1, строго синхронизированный с ударами барабанов и вокалом @Audio1, резкие наезды стабилизатора на каждый снэйр, контрастное 1080p.',
          },
          {
            label: 'ASMR и фоли-эффекты',
            tag: 'Пространственный звук',
            prompt: 'Макросъёмка: растопленное чесночное масло льётся на стейк в чугунной сковороде, кристально чёткое бинауральное шкворчание, хруст ножа, пар в драматичном верхнем свете, без фоновой музыки.',
          },
        ],
      },
      specs: {
        title: 'Характеристики нативного аудио и липсинка Seedance 2.5',
        subtitle: 'Совместная генерация звука и картинки избавляет от неестественной ручной переозвучки в одиночных роликах и многокадровых историях.',
        headers: ['Аудио-параметр', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Аудио-референсы', pro25: 'До 10 треков @Audio (голос, BGM, SFX)', flash25: 'До 3 треков @Audio', v20: 'До 3 аудиофайлов' },
          { feature: 'Языки липсинка', pro25: '10+ языков и акцентов (RU/EN/ZH/JA/KO/ES...)', flash25: 'Основные мировые языки', v20: 'Базовый EN/ZH липсинк' },
          { feature: 'Стабильность голоса на склейках', pro25: 'Тембр спикера держится через @Audio1 во всех шотах', flash25: 'Стабильно в одном клипе', v20: 'Тембр может «плавать» на склейках' },
          { feature: 'Стерео и фоли-эффекты', pro25: 'Речь + пространственный SFX + BGM за 1 проход', flash25: 'Быстрый совместный рендер', v20: 'Базовый синхронный звук' },
          { feature: 'Макс. непрерывная речь', pro25: 'До 30 сек непрерывного монолога/диалога', flash25: 'До 15 сек', v20: 'До 15 сек' },
        ],
      },
      steps: {
        title: 'Как сделать идеальный AI-липсинк за 3 шага',
        subtitle: 'Сочетайте чистый голосовой образец с выверенной длиной реплики для студийной синхронизации губ.',
        items: [
          {
            title: 'Загрузите чистый образец голоса (@Audio1)',
            desc: 'Добавьте 5–10 секунд чистой речи без шумов и громкой фоновой музыки, чтобы Seedance 2.5 точно зафиксировал высоту, темп и тембр голоса.',
          },
          {
            title: 'Возьмите реплику в кавычки и проверьте темп',
            desc: 'Ориентируйтесь примерно на 2–2,5 слова в секунду (около 18–22 слов на 10-секундный ролик). Обязательно добавьте подачу («спокойно, тепло, уверенно»).',
          },
          {
            title: 'Откройте губы в кадре и рендерите в 1080p',
            desc: 'Используйте средний крупный план на уровне глаз без перекрытия губ, а фоновые шумы прописывайте тихими, чтобы речь звучала чисто.',
          },
        ],
      },
      prompts: {
        title: '4 готовых промпта для озвучки и липсинка',
        subtitle: 'Подходят для говорящих аватаров, AI-мини-сериалов, локализации рекламы и музыкальных клипов.',
        items: [
          {
            category: 'Спикер бренда',
            title: 'Чистая презентация продукта с точным липсинком',
            prompt: 'Средний крупный план на уровне глаз: ведущий @Image1 в светлой современной студии. Голосом @Audio1 тепло и уверенно говорит по-русски: «Превратите фото товара в студийный рекламный ролик за пару минут». Лёгкий кивок, живой взгляд в камеру, звук петличного микрофона.',
          },
          {
            category: 'AI-мини-сериал',
            title: 'Эмоциональный диалог двух персонажей',
            prompt: 'Восьмёрка через плечо в полутёмном вагоне метро. Женщина @Image1 (голос @Audio1) тревожно шепчет: «У нас осталась всего одна станция». Мужчина @Image2 (голос @Audio2) тихо отвечает: «Тогда не оглядывайся». Приглушённый гул поезда.',
          },
          {
            category: 'Мультиязычная локализация',
            title: 'Естественный акцент и точная артикуляция',
            prompt: 'Уютное интервью в кафе: шеф-повар @Image1 естественно и живо говорит по-японски с дружелюбной интонацией, точное движение губ и челюсти, на фоне тихий звон фарфора и пар кофемашины.',
          },
          {
            category: 'Клип под бит',
            title: 'Сценический монтаж в такт вокалу и басу',
            prompt: 'Выступление вокалиста @Image1 в объёмных лучах прожекторов строго в такт вокалу и басу @Audio1, резкий наезд камеры на дропе припева, живая реверберация концертного зала.',
          },
        ],
      },
      pitfalls: {
        title: 'Типичные проблемы AI-голоса и липсинка и их решения',
        subtitle: 'Устраняем спешку в речи, смену тембра между кадрами и перебивающий фоновый шум.',
        items: [
          {
            problem: 'Персонаж тараторит или фраза обрывается на полуслове',
            cause: 'В 8–10-секундный клип добавлено слишком много текста.',
            fix: 'Сократите текст до 18–22 слов на 10 секунд либо увеличьте длительность генерации до 15–20 секунд для естественных пауз.',
          },
          {
            problem: 'Во втором кадре у того же героя меняется голос',
            cause: 'Использовалось только текстовое описание («глубокий мужской голос») без якоря @Audio.',
            fix: 'Закрепите один и тот же чистый 5–8-секундный сэмпл как @Audio1 для всех сцен с этим персонажем.',
          },
          {
            problem: 'Музыка заглушает речь или губы шевелятся без диалога',
            cause: 'В качестве голосового образца загружена дорожка с громким BGM.',
            fix: 'Загружайте сухой вокал без музыки в @Audio1, а фон явно указывайте как «тихая ненавязчивая атмосфера помещения».',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },
    th: {
      badge: 'Seedance 2.5 สร้างเสียงเนทีฟ & ลิปซิงก์หลายภาษา',
      highlights: ['ลิปซิงก์แม่นยำกว่า 10 ภาษา', 'ล็อกโทนเสียง @Audio สูงสุด 10 ไฟล์', 'เสียงพูด + เอฟเฟกต์ SFX จบในรอบเดียว'],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt: 'ตัวอย่างระบบสร้างเสียง AI เนทีฟ ลิปซิงก์หลายภาษา และการล็อกเสียง @Audio บน Seedance 2.5',
      builder: {
        placeholder: 'พิมพ์บทพูดในเครื่องหมายคำพูด ระบุน้ำเสียง ภาษา และเสียงอ้างอิง @Audio1...',
        helperText: 'ลองเลือกพรีเซ็ตบทสนทนา พากย์เสียง ตัดต่อตามจังหวะ หรือ ASMR ด้านล่างแล้วเปิดใช้งานใน Seedance 2.5 Studio ทันที',
        modes: [
          {
            label: 'พูดพรีเซนต์ลิปซิงก์',
            tag: 'ลิปซิงก์เนทีฟ',
            prompt: 'ถ่ายโคลสอัประดับกลางของพิธีกรจาก @Image1 ในสตูดิโอพอดแคสต์แสงอุ่น พูดภาษาไทยชัดเจนด้วยโทนเสียงจาก @Audio1 ว่า "Seedance 2.5 สร้างวิดีโอระดับหนังพร้อมเสียงพูดตรงปากได้ครบในครั้งเดียว" ขยับมืออย่างเป็นธรรมชาติ ปากตรงเป๊ะ เสียงไมค์สตูดิโอคมชัด',
          },
          {
            label: 'ล็อกเสียงตัวละครข้ามช็อต',
            tag: 'ละครสั้น AI',
            prompt: 'ช็อตสองคนในร้านอาหารยามฝนตก ตัวเอก @Image1 (ล็อกเสียง @Audio1) และอาจารย์ @Image2 (ล็อกเสียง @Audio2) สลับกันสนทนาอย่างเป็นธรรมชาติ มีเสียงแจ๊สเบาๆ และเสียงฝนกระทบกระจก',
          },
          {
            label: 'มิวสิกวิดีโอตรงจังหวะบีต',
            tag: 'จังหวะ @Audio',
            prompt: 'โชว์สตรีตแวร์แสงนีออนของ @Image1 ตัดจังหวะเป๊ะตามเสียงกลองและจังหวะร้องของ @Audio1 ดันกล้องกิมบอลเข้าอย่างมีพลังทุกจังหวะสแนร์ คอนทราสต์คมชัด 1080p',
          },
          {
            label: 'ASMR & เสียงประกอบสมจริง',
            tag: 'เสียงรอบทิศทาง',
            prompt: 'ช็อตมาโครอาหารขณะราดเนยกระเทียมร้อนๆ ลงบนสเต๊กในกระทะเหล็กหล่อ เสียงฉ่าแบบไบเนอรัลคมชัด เสียงมีดหั่น ควันลอยขึ้นใต้แสงท็อปไลต์ ไม่มีเพลงประกอบ',
          },
        ],
      },
      specs: {
        title: 'สเปกเสียงเนทีฟและลิปซิงก์ของ Seedance 2.5',
        subtitle: 'ประมวลผลภาพและเสียงร่วมกันแบบ End-to-End หมดปัญหาปากไม่ตรงเสียงหรือเสียงพากย์แข็งทื่อเหมือนหุ่นยนต์',
        headers: ['ความสามารถด้านเสียง', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'ไฟล์เสียงอ้างอิงสูงสุด', pro25: 'สูงสุด 10 คลิป @Audio (เสียงพูด/เพลง/SFX)', flash25: 'สูงสุด 3 คลิป @Audio', v20: 'สูงสุด 3 ไฟล์เสียง' },
          { feature: 'ภาษาที่รองรับลิปซิงก์', pro25: 'มากกว่า 10 ภาษาและสำเนียง (EN/ZH/JA/KO/TH...)', flash25: 'ภาษาหลักทั่วโลก', v20: 'มาตรฐาน EN/ZH' },
          { feature: 'ความนิ่งของเสียงข้ามช็อต', pro25: 'ล็อกเนื้อเสียงเดิมข้ามฉากผ่าน @Audio1', flash25: 'นิ่งภายในคลิปเดียว', v20: 'เสียงมักเปลี่ยนเมื่อตัดช็อต' },
          { feature: 'สเตอริโอสองช่อง & ฟอลีย์', pro25: 'บทพูด + SFX มิติเสียง + BGM จบในรอบเดียว', flash25: 'สร้างภาพและเสียงพร้อมกัน', v20: 'เสียงซิงก์ระดับพื้นฐาน' },
          { feature: 'บทพูดต่อเนื่องสูงสุด', pro25: 'ต่อเนื่องยาวสุด 30 วินาที', flash25: 'สูงสุด 15 วินาที', v20: 'สูงสุด 15 วินาที' },
        ],
      },
      steps: {
        title: 'สร้างวิดีโอ AI ลิปซิงก์เนียนกริบใน 3 ขั้นตอน',
        subtitle: 'จับคู่ไฟล์เสียงพูดคลีนๆ กับความยาวบทพูดที่พอดีและมุมกล้องเห็นปากชัด เพื่อคุณภาพระดับสตูดิโอ',
        items: [
          {
            title: 'อัปโหลดเสียงพูดคลีนๆ เป็น @Audio1',
            desc: 'ใช้คลิปเสียงพูดความยาว 5–10 วินาทีที่ไม่มีเสียงเพลงดังหรือเสียงรบกวน เพื่อให้ Seedance 2.5 จับโทนเสียง จังหวะ และเอกลักษณ์ของผู้พูดได้แม่นยำ',
          },
          {
            title: 'ใส่บทพูดในเครื่องหมายคำพูดและคุมจังหวะคำ',
            desc: 'คุมความยาวบทพูดให้พอดีกับเวลาคลิป (ประมาณ 2.5 คำ/วินาทีสำหรับภาษาอังกฤษ หรือประโยคสั้นกระชับสำหรับ 10 วินาที) พร้อมระบุอารมณ์เสียง เช่น "นุ่มนวล มั่นใจ เป็นกันเอง"',
          },
          {
            title: 'จัดเฟรมให้เห็นปากชัดแล้วเรนเดอร์ 1080p',
            desc: 'ใช้มุมกล้องโคลสอัประดับสายตาที่ไม่มีวัตถุบังริมฝีปาก และสั่งให้เสียงบรรยากาศเบากว่าเสียงพูดเพื่อให้คำพูดคมชัดทุกพยางค์',
          },
        ],
      },
      prompts: {
        title: '4 เทมเพลต Prompt เสียงพากย์และลิปซิงก์พร้อมใช้',
        subtitle: 'ออกแบบมาสำหรับพรีเซนเตอร์แบรนด์ ละครสั้น AI โฆษณาหลายภาษา และมิวสิกวิดีโอตัดตามจังหวะ',
        items: [
          {
            category: 'พรีเซนเตอร์แบรนด์',
            title: 'คลิปแนะนำสินค้าลิปซิงก์คมชัดระดับสตูดิโอ',
            prompt: 'ถ่ายระดับสายตาแบบโคลสอัปกลางของพรีเซนเตอร์ @Image1 ในสตูดิโอสว่างทันสมัย ใช้โทนเสียงจาก @Audio1 พูดอย่างอบอุ่นว่า "เปลี่ยนภาพนิ่งสินค้าให้กลายเป็นโฆษณาระดับสตูดิโอได้ในไม่กี่นาที" พยักหน้าเบาๆ สบตากล้อง เสียงไมค์ติดปกเสื้อใสคม',
          },
          {
            category: 'ละครสั้น AI',
            title: 'บทสนทนาอารมณ์เข้มข้นระหว่างสองตัวละคร',
            prompt: 'มุมกล้องข้ามไหล่สลับไปมาในขบวนรถไฟฟ้าแสงสลัว ผู้หญิง @Image1 (เสียง @Audio1) กระซิบอย่างเร่งด่วนว่า "เราเหลืออีกแค่สถานีเดียวเท่านั้น" ผู้ชาย @Image2 (เสียง @Audio2) ตอบเสียงเรียบว่า "งั้นก็อย่าหันกลับไปมอง" มีเสียงรถไฟวิ่งเบาๆ',
          },
          {
            category: 'โฆษณาหลายภาษา',
            title: 'บทสัมภาษณ์ภาษาญี่ปุ่นพร้อมขยับปากสมจริง',
            prompt: 'ช็อตสัมภาษณ์ในคาเฟ่แสงอุ่น เชฟ @Image1 พูดภาษาญี่ปุ่นอย่างเป็นธรรมชาติด้วยน้ำเสียงสุภาพกระฉับกระเฉง การขยับริมฝีปากและกรามแม่นยำ มีเสียงถ้วยเซรามิกกระทบเบาๆ และเสียงไอน้ำกาแฟไกลๆ',
          },
          {
            category: 'MV ตรงจังหวะ',
            title: 'โชว์เวทีและมุมกล้องซิงก์ตามจังหวะเพลง',
            prompt: 'นักร้อง @Image1 แสดงสดใต้ลำแสงสปอตไลต์บนเวที ซิงก์เป๊ะกับเสียงร้องและไลน์เบสของ @Audio1 ดันกล้องดอลลี่เข้าจังหวะท่อนฮุก พร้อมเสียงก้องฮอลล์คอนเสิร์ตสมจริง',
          },
        ],
      },
      pitfalls: {
        title: 'ปัญหาเสียง AI และลิปซิงก์ที่พบบ่อยพร้อมวิธีแก้',
        subtitle: 'แก้ปัญหาพูดรัว ปากไม่ตรง เสียงเปลี่ยนกลางเรื่อง และเพลงกลบเสียงพูด',
        items: [
          {
            problem: 'ตัวละครพูดรัวเร็วเกินไป หรือพูดยังไม่จบคลิปก็ตัด',
            cause: 'ยัดบทพูดยาวเกินไปลงในคลิปสั้น 8–10 วินาที',
            fix: 'ลดความยาวบทพูดให้กระชับพอดีกับ 10 วินาที หรือขยายความยาวคลิปเป็น 15–20 วินาทีเพื่อให้มีจังหวะเว้นวรรคเป็นธรรมชาติ',
          },
          {
            problem: 'พอเปลี่ยนเป็นช็อตที่ 2 เสียงตัวละครเดิมเปลี่ยนไป',
            cause: 'ใช้แค่คำบรรยายข้อความ ("เสียงผู้ชายทุ้ม") โดยไม่ผูกไฟล์อ้างอิง @Audio',
            fix: 'ใช้ไฟล์เสียงพูดคลีนความยาว 5–8 วินาทีไฟล์เดิมผูกเป็น @Audio1 ในทุกช็อตของตัวละครนั้น',
          },
          {
            problem: 'เพลงประกอบดังกลบเสียงพูด หรือปากขยับมั่วตอนไม่มีบทพูด',
            cause: 'อัปโหลดไฟล์เสียงตัวอย่างที่มีเพลง BGM ดังปนอยู่',
            fix: 'อัปโหลดเฉพาะเสียงพูดล้วนไม่มีดนตรีเป็น @Audio1 และระบุใน Prompt ให้เสียงบรรยากาศเป็น "เสียงห้องเบาๆ นุ่มนวล"',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },
    vi: {
      badge: 'Seedance 2.5 Âm Thanh Gốc & Nhép Môi Đa Ngôn Ngữ',
      highlights: ['Nhép môi chuẩn trên 10+ ngôn ngữ', 'Khóa tối đa 10 giọng nói @Audio', 'Thoại + Hiệu ứng SFX trong 1 lượt'],
      heroVisualImage: IMG_I2V_AUDIO,
      heroVisualAlt: 'Xem trước tạo âm thanh AI gốc, nhép môi đa ngôn ngữ và khóa giọng @Audio trên Seedance 2.5',
      builder: {
        placeholder: 'Viết lời thoại chính xác trong ngoặc kép, ngữ điệu, ngôn ngữ và giọng tham chiếu @Audio1...',
        helperText: 'Thử ngay mẫu hội thoại, lồng tiếng, khớp nhịp nhạc hoặc ASMR bên dưới và mở trực tiếp trong Seedance 2.5 Studio.',
        modes: [
          {
            label: 'MC / Thoại nhép môi',
            tag: 'Lip-Sync gốc',
            prompt: 'Cận trung người dẫn chương trình @Image1 trong phòng thu podcast ấm áp. Nói rõ ràng bằng tiếng Việt với chất giọng @Audio1: "Seedance 2.5 tạo video điện ảnh và nhép môi chuẩn chỉ trong một lượt." Cử chỉ tay tự nhiên, khẩu hình khớp từng âm tiết, âm thanh micro phòng thu sắc nét.',
          },
          {
            label: 'Khóa giọng nhiều cảnh',
            tag: 'Phim ngắn AI',
            prompt: 'Cảnh hai nhân vật trò chuyện trong quán ăn đêm mưa: nhân vật chính @Image1 (khóa giọng @Audio1) và người thầy @Image2 (khóa giọng @Audio2) đối thoại luân phiên tự nhiên, nhạc jazz dịu nhẹ và tiếng mưa gõ cửa kính.',
          },
          {
            label: 'MV khớp nhịp nhạc',
            tag: 'Nhịp @Audio',
            prompt: 'Màn trình diễn thời trang đường phố neon của @Image1 cắt cảnh khớp tuyệt đối theo nhịp trống và giọng hát @Audio1, cú đẩy gimbal mạnh mẽ đúng từng phách snare, độ tương phản 1080p sống động.',
          },
          {
            label: 'ASMR & Foley chân thực',
            tag: 'Âm thanh không gian',
            prompt: 'Cảnh quay macro rưới bơ tỏi nóng lên miếng bít tết trên chảo gang, tiếng xèo xèo binaural siêu sắc nét, tiếng dao cắt giòn rụm, làn khói bốc lên dưới ánh đèn trần kịch tính, không nhạc nền.',
          },
        ],
      },
      specs: {
        title: 'Thông Số Âm Thanh Gốc & Nhép Môi Seedance 2.5',
        subtitle: 'Tổng hợp đồng thời hình ảnh và âm thanh giúp loại bỏ cảm giác lồng tiếng cứng nhắc ở cả clip đơn lẫn phim ngắn nhiều cảnh.',
        headers: ['Tính năng âm thanh', 'Seedance 2.5 / Pro', 'Seedance 2.5 Flash', 'Seedance 2.0'],
        rows: [
          { feature: 'Số tệp âm thanh tham chiếu', pro25: 'Tối đa 10 tệp @Audio (giọng, BGM, SFX)', flash25: 'Tối đa 3 tệp @Audio', v20: 'Tối đa 3 tệp âm thanh' },
          { feature: 'Ngôn ngữ hỗ trợ nhép môi', pro25: '10+ ngôn ngữ & ngữ điệu vùng miền (VI/EN/ZH/JA/KO...)', flash25: 'Các ngôn ngữ phổ biến', v20: 'Đồng bộ EN/ZH cơ bản' },
          { feature: 'Đồng nhất giọng qua nhiều cảnh', pro25: 'Khóa chất giọng xuyên suốt bằng @Audio1', flash25: 'Ổn định trong 1 clip', v20: 'Dễ đổi giọng khi chuyển cảnh' },
          { feature: 'Âm thanh nổi & Foley', pro25: 'Lời thoại + SFX không gian + BGM trong 1 lượt', flash25: 'Tạo đồng bộ hình-tiếng nhanh', v20: 'Âm thanh đồng bộ cơ bản' },
          { feature: 'Thời lượng thoại liên tục', pro25: 'Tối đa 30 giây không ngắt quãng', flash25: 'Tối đa 15 giây', v20: 'Tối đa 15 giây' },
        ],
      },
      steps: {
        title: '3 Bước Tạo Video AI Nhép Môi Chuẩn Phòng Thu',
        subtitle: 'Kết hợp mẫu giọng sạch, độ dài lời thoại hợp lý và góc quay rõ miệng để đạt độ khớp tối đa.',
        items: [
          {
            title: 'Tải lên mẫu giọng nói sạch (@Audio1)',
            desc: 'Cung cấp đoạn thu giọng dài 5–10 giây không lẫn nhạc nền hay tạp âm để Seedance 2.5 nắm bắt chuẩn xác cao độ, nhịp nói và âm sắc.',
          },
          {
            title: 'Đặt lời thoại trong ngoặc kép & canh tốc độ chữ',
            desc: 'Canh khoảng 2,5–3 từ mỗi giây (tầm 22–28 từ tiếng Việt cho clip 10 giây), đặt đúng câu thoại trong ngoặc kép và ghi kèm sắc thái ("ấm áp, tự tin, chậm rãi").',
          },
          {
            title: 'Khung hình rõ miệng và xuất bản 1080p',
            desc: 'Ưu tiên góc quay cận trung ngang tầm mắt không che khuất môi, đồng thời giữ tiếng môi trường nhỏ nhẹ để giọng nói luôn trong trẻo.',
          },
        ],
      },
      prompts: {
        title: '4 Mẫu Prompt Lồng Tiếng & Nhép Môi Sẵn Dùng',
        subtitle: 'Thiết kế riêng cho MC ảo giới thiệu thương hiệu, phim ngắn AI, quảng cáo đa ngôn ngữ và MV khớp beat.',
        items: [
          {
            category: 'Đại diện thương hiệu',
            title: 'MC giới thiệu sản phẩm nhép môi sắc nét',
            prompt: 'Cận trung ngang tầm mắt người đại diện @Image1 trong studio hiện đại sáng sủa. Dùng âm sắc @Audio1 nói ấm áp bằng tiếng Việt: "Biến ảnh sản phẩm thành video quảng cáo chuẩn studio chỉ trong vài phút." Gật đầu nhẹ, giao tiếp mắt tự nhiên, thu mic cài áo trong trẻo.',
          },
          {
            category: 'Phim ngắn AI',
            title: 'Đối thoại cảm xúc giữa hai nhân vật',
            prompt: 'Góc quay qua vai luân phiên trong toa tàu điện ngầm ánh sáng mờ. Cô gái @Image1 (giọng @Audio1) thì thầm gấp gáp: "Chúng ta chỉ còn một trạm nữa thôi." Chàng trai @Image2 (giọng @Audio2) đáp trầm tĩnh: "Vậy đừng ngoái đầu lại." Tiếng tàu chạy rì rầm phía xa.',
          },
          {
            category: 'Bản địa hóa đa ngôn ngữ',
            title: 'Phỏng vấn tiếng Nhật với khẩu hình và chuyển động hàm tự nhiên',
            prompt: 'Cảnh phỏng vấn tại quán cà phê ánh sáng ấm, đầu bếp @Image1 nói tiếng Nhật tự nhiên với giọng điệu thân thiện hào hứng, khớp chính xác cử động môi và hàm, tiếng tách sứ khẽ chạm và hơi nước pha cà phê ở hậu cảnh.',
          },
          {
            category: 'MV khớp nhạc',
            title: 'Sân khấu biểu diễn ăn khớp từng phách nhạc',
            prompt: 'Ca sĩ @Image1 biểu diễn dưới chùm đèn sân khấu volumetric khớp chặt với giọng hát và âm bass của @Audio1, cú đẩy máy quay mạnh vào đúng điệp khúc, độ vang khán phòng chân thực.',
          },
        ],
      },
      pitfalls: {
        title: '3 Lỗi Nhép Môi & Giọng Nói AI Thường Gặp Và Cách Sửa',
        subtitle: 'Khắc phục triệt để tình trạng nói quá nhanh, đổi giọng khi cắt cảnh và nhạc nền át thoại.',
        items: [
          {
            problem: 'Nhân vật nói dồn dập hoặc bị cắt ngang giữa câu',
            cause: 'Nhồi quá nhiều chữ vào khung thời lượng ngắn 8–10 giây.',
            fix: 'Giới hạn khoảng 22–28 từ cho mỗi 10 giây, hoặc tăng độ dài video lên 15–20 giây để nhịp thở và ngắt nghỉ tự nhiên.',
          },
          {
            problem: 'Sang cảnh thứ hai thì giọng của cùng nhân vật bị khác đi',
            cause: 'Chỉ mô tả bằng chữ ("giọng nam trầm") mà không gắn tệp neo @Audio.',
            fix: 'Dùng cố định một mẫu giọng sạch 5–8 giây làm @Audio1 xuyên suốt mọi phân cảnh của nhân vật đó.',
          },
          {
            problem: 'Nhạc nền át mất tiếng nói hoặc nhân vật tự mấp máy môi',
            cause: 'Tải lên mẫu giọng bị trộn sẵn nhạc nền BGM quá to.',
            fix: 'Chỉ tải lên giọng mộc tách nền cho @Audio1 và ghi rõ tiếng nền là "âm thanh phòng nhỏ nhẹ, không lấn giọng".',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['ai-voice-lip-sync'],
    },
  },

  'free-online': {
    ja: {
      badge: 'Seedance 2.5 無料オンライン Web スタジオ',
      highlights: ['ダウンロード不要・ローカルGPU不要', '初回無料クレジットで今すぐ試用', 'Flash→Pro活用で最大70%節約'],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt: 'Seedance 2.5 無料オンラインWebスタジオへのアクセス方法とクレジット節約ガイド',
      builder: {
        placeholder: '最初のテスト用アイデアを入力して、ブラウザで Seedance 2.5 を無料起動...',
        helperText: '下のスタータープリセットを選べば公式Webスタジオですぐ試せます。EXEインストールや高性能PCは不要です。',
        modes: [
          {
            label: '高速テスト（2.5 Flash）',
            tag: '低消費クレジット',
            prompt: '霧がたなびく海辺の灯台の上空を滑らかに飛ぶ夕暮れのドローン空撮。岩に砕ける波、シネマティックな16:9カラーグレーディング、心地よい潮風の環境音。',
          },
          {
            label: '写真1枚テスト（I2V）',
            tag: '静止画を動かす',
            prompt: '@Image1 を自然なそよ風と柔らかな木漏れ日の揺らぎで優雅にアニメーション化。5秒間の緩やかなプッシュイン、鮮明な1080p質感。',
          },
          {
            label: '縦型ショート動画（9:16）',
            tag: 'TikTok / Reels',
            prompt: '9:16縦長マクロ映像。日当たりの良いカフェカウンターで氷入りグラスにエスプレッソを注ぎ、ミルクが雲のようにスローモーションで広がる。氷のカランというASMR音。',
          },
          {
            label: '商用フラグシップ（Pro）',
            tag: '1080p 映画品質',
            prompt: '雨の夜のガラス温室で演奏するサイバネティックなバイオリニストを35mmカメラでトラッキング撮影。青と金のボリューム反射光、生演奏のバイオリン独奏と雨音。',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 無料オンライン利用＆モデル選び比較表',
        subtitle: '制作ステップごとに Lite / Flash / Pro を使い分けることで、無料クレジットから最大3倍の完成カットを引き出せます。',
        headers: ['モデル階層', '最適な用途', '消費コストと速度', '最大尺・素材上限'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: 'ラフ案出し・SNSショート動画の大量検証', flash25: '最小クレジット消費 • 最速キュー', v20: '4〜10秒 • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: 'プロンプト調整・カメラワークとテンポ検証', flash25: 'Pro比 約40〜60%お得 • 超高速', v20: '4〜15秒 • 最大10 @Image' },
          { feature: 'Seedance 2.5 / Pro', pro25: '1080p/2K最終納品・30秒長尺・複雑R2V', flash25: '最高画質・最強の物理一貫性', v20: '4〜30秒 • 合計50素材' },
          { feature: 'Seedance 2.0（従来版）', pro25: '定番の4〜15秒ベーシック制作', flash25: '標準コスト', v20: '4〜15秒 • 12素材' },
        ],
      },
      steps: {
        title: 'Seedance 2.5 を無料でオンライン体験する3ステップ',
        subtitle: 'Chrome・Safari・スマホブラウザからクラウドGPUへ直接アクセスし、環境構築ゼロで生成できます。',
        items: [
          {
            title: '公式Webスタジオを開く（インストール不要）',
            desc: '本ページの起動ボタンからクラウドワークスペースへ直接アクセスできます。「無料クラックEXE」などを謳う非公式の偽インストーラーにはご注意ください。',
          },
          {
            title: '初回クレジットを受け取り 2.5 Flash で試作',
            desc: '最初の2〜3案は5〜8秒の 2.5 Flash（または Lite）で構図や動きを確認することで、クレジット消費を最小限に抑えられます。',
          },
          {
            title: 'ベスト案だけ 2.5 Pro 1080p で本番出力',
            desc: 'プロンプトと @Image 参照が狙い通りになったら、仕上げのみ Seedance 2.5 Pro へ切り替えて1080pの鮮明な映像と音声を出力します。',
          },
        ],
      },
      prompts: {
        title: '無料クレジットで失敗しにくいスタータープロンプト4選',
        subtitle: '初回テストから高品質な映像が出やすく、リロールの無駄を抑えられる安定構成です。',
        items: [
          {
            category: '低リスク初回テスト',
            title: '朝霧の京都寺院ドローン空撮（環境音付き）',
            prompt: '日の出の朝霧に包まれた秋の京都の寺院屋根を滑らかに飛行するドローン空撮。漂う低い霧、黄金色の朝日、遠くの梵鐘とそよ風の環境音、1080p。',
          },
          {
            category: '商品デモ',
            title: 'ミニマルスタジオの美容液ボトル紹介',
            prompt: '濡れた大理石台座に置かれた @Image1 のフロストガラス美容液ボトルをカメラが30度ゆっくり弧を描いて映す。柔らかな水面のコースティクス光、鮮明なラベル文字、落ち着いた環境音。',
          },
          {
            category: '縦型ショート',
            title: '9:16 パンケーキに蜂蜜をかけるスロー演出',
            prompt: '9:16縦型クローズアップ。朝の明るい陽光の中で重ねた黄金色のパンケーキに温かい蜂蜜がとろりと落ちる。ほのかな湯気、ゆっくりプッシュイン、心地よいキッチンフォーリー音。',
          },
          {
            category: 'ストーリー演出',
            title: '霧の駅ホームへ降り立つワンカット登場',
            prompt: 'レトロな緑色の列車から霧深い高原のホームへ降り立つ旅人 @Image1 をミディアムトラッキング撮影。石畳を転がるスーツケースの音と遠くの汽笛を同時生成。',
          },
        ],
      },
      pitfalls: {
        title: '初心者が無料クレジットを浪費しがちな3つの落とし穴',
        subtitle: '生成前にチェックするだけで、試用クレジットを実用的な1080p映像へ変えられます。',
        items: [
          {
            problem: '未検証のプロンプトでいきなり30秒の 2.5 Pro を回す',
            cause: '構図やカメラ方向が外れた状態で長尺・高解像度レンダリングすると消費が一気に膨らみます。',
            fix: '必ず5〜8秒の 2.5 Flash で構図と動きを確認してから、20〜30秒の 2.5 Pro 本番出力へ移行しましょう。',
          },
          {
            problem: '「Seedance 2.5 無料クラック版 EXE / APK」をダウンロードしてしまう',
            cause: '無料ダウンロード検索を狙った偽サイトがマルウェアを仕込んでいるケースがあります。',
            fix: 'Seedance 2.5 は100%クラウド上で動作するWebサービスです。出所不明の実行ファイルは絶対にインストールしないでください。',
          },
          {
            problem: '小物やBGMが1か所だけ気になるのに動画全体を作り直す',
            cause: 'Seedance 2.5 にネイティブの部分編集（Edit）機能があることを見落としている。',
            fix: '気に入ったドラフトを @Video1 として読み込み、Edit 機能で気になる1か所だけ差し替えたほうが確実かつ低コストです。',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },
    ko: {
      badge: 'Seedance 2.5 무료 온라인 웹 스튜디오',
      highlights: ['설치 불필요 / 로컬 GPU 불필요', '온라인 무료 스타터 크레딧 체험', 'Flash → Pro로 크레딧 70% 절약'],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt: 'Seedance 2.5 무료 온라인 웹 스튜디오 접속 및 모델별 크레딧 절약 가이드',
      builder: {
        placeholder: '첫 테스트 아이디어를 입력하고 브라우저에서 Seedance 2.5를 무료로 실행하세요...',
        helperText: '아래 스타터 프롬프트를 고르면 별도 프로그램 설치나 고사양 GPU 없이 공식 웹 스튜디오에서 바로 생성됩니다.',
        modes: [
          {
            label: '고속 초안 (2.5 Flash)',
            tag: '저비용 테스트',
            prompt: '골든아워 안개 낀 해안 등대 위를 부드럽게 비행하는 항공 드론 샷, 부서지는 파도, 시네마틱 16:9 색보정, 잔잔한 바닷바람 소리.',
          },
          {
            label: '사진 1장 테스트 (I2V)',
            tag: '사진 움직이기',
            prompt: '@Image1에 은은한 자연 바람과 부드러운 햇살 흔들림을 더해 자연스럽게 애니메이션화. 5초 슬로우 푸시인, 선명한 1080p 질감.',
          },
          {
            label: '세로형 숏폼 (9:16)',
            tag: '릴스 / 틱톡',
            prompt: '햇살 드는 카페 카운터 위 얼음 유리잔에 커피를 붓는 9:16 세로 매크로 샷, 슬로우 모션으로 퍼지는 우유 구름 소용돌이, 청량한 얼음 부딪히는 ASMR 오디오.',
          },
          {
            label: '플래그십 화질 (Pro)',
            tag: '상업용 1080p',
            prompt: '비 내리는 밤 유리 온실에서 연주하는 사이버네틱 바이올리니스트를 담은 35mm 시네마틱 트래킹 샷, 블루·골드 볼류메트릭 반사광, 생생한 바이올린 독주 오디오.',
          },
        ],
      },
      specs: {
        title: 'Seedance 2.5 무료 온라인 이용 & 모델 등급별 비교',
        subtitle: '제작 단계마다 알맞은 모델 등급을 선택하면 무료 스타터 크레딧으로 최대 3배 더 많은 완성본을 얻을 수 있습니다.',
        headers: ['모델 등급', '최적 활용 단계', '상대 비용 및 속도', '최대 길이 및 에셋'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: '빠른 콘셉트 시안·SNS 아이디어 대량 테스트', flash25: '최저 크레딧 소모 • 가장 빠른 대기열', v20: '4–10초 • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: '프롬프트 튜닝, 구도·카메라 타이밍 검증', flash25: 'Pro 대비 약 40–60% 절약 • 매우 빠름', v20: '4–15초 • 최대 10 @Image' },
          { feature: 'Seedance 2.5 / Pro', pro25: '최종 1080p/2K 납품, 30초 롱테이크, 복합 R2V', flash25: '플래그십 화질 • 최고 물리 일관성', v20: '4–30초 • 총 50개 에셋' },
          { feature: 'Seedance 2.0 (기존)', pro25: '기본 4–15초 일반 워크플로우', flash25: '표준 비용', v20: '4–15초 • 12개 에셋' },
        ],
      },
      steps: {
        title: '3단계로 Seedance 2.5 무료 온라인 시작하기',
        subtitle: 'Chrome, Safari, 모바일 브라우저 어디서나 클라우드 GPU 영상 생성을 바로 실행할 수 있습니다.',
        items: [
          {
            title: '공식 웹 스튜디오 열기 (다운로드 불필요)',
            desc: '이 페이지의 실행 버튼을 눌러 클라우드 워크스페이스로 바로 이동하세요. 무료 크랙 설치 파일(EXE/APK)을 사칭하는 비공식 사이트는 피해야 합니다.',
          },
          {
            title: '무료 크레딧으로 2.5 Flash부터 빠르게 검증',
            desc: '처음 2–3개의 프롬프트 변형은 5–8초 길이의 2.5 Flash(또는 Lite)로 테스트해 최소 비용으로 구도와 움직임을 확정하세요.',
          },
          {
            title: '확정된 샷만 2.5 Pro 1080p로 최종 렌더링',
            desc: '원하는 앵글과 @Image 조합이 완성되면 Seedance 2.5 Pro로 전환해 1080p 고선명 화질과 싱크 오디오가 담긴 최종본을 뽑습니다.',
          },
        ],
      },
      prompts: {
        title: '무료 크레딧 효율을 높이는 고성공률 스타터 프롬프트 4선',
        subtitle: '재생성 낭비 없이 첫 시도부터 안정적인 결과물을 얻도록 설계된 입문용 템플릿입니다.',
        items: [
          {
            category: '저위험 첫 테스트',
            title: '아침 안개 사찰 드론 활공 (자연음 포함)',
            prompt: '일출 무렵 아침 안개가 낮게 깔린 가을 교토 사찰 지붕 위를 부드럽게 비행하는 드론 샷, 따뜻한 황금빛 햇살, 은은한 새벽 종소리와 바람 소리, 1080p.',
          },
          {
            category: '제품 데모',
            title: '미니멀 스튜디오 세럼 병 공개 컷',
            prompt: '젖은 대리석 받침대 위 @Image1 반투명 유리 세럼 병 주위를 30도 천천히 회전하는 아크 카메라, 은은한 물결 빛 반사, 선명한 라벨 가독성, 차분한 미니멀 사운드.',
          },
          {
            category: '세로형 숏츠',
            title: '9:16 팬케이크 꿀 드립 슬로우 모션 훅',
            prompt: '밝은 아침 햇살 아래 노릇한 팬케이크 위로 따뜻한 꿀이 천천히 흘러내리는 9:16 세로 클로즈업, 은은한 김, 슬로우 푸시인, 생생한 주방 폴리 사운드.',
          },
          {
            category: '스토리텔링',
            title: '안개 낀 플랫폼 원테이크 등장 씬',
            prompt: '빈티지 녹색 열차에서 안개 낀 고원 승강장으로 내리는 여행자 @Image1을 따라가는 미디엄 트래킹 샷, 돌바닥을 구르는 캐리어 바퀴 소리와 먼 기적 소리 동시 생성.',
          },
        ],
      },
      pitfalls: {
        title: '초보자가 무료 크레딧을 낭비하는 3가지 실수와 예방법',
        subtitle: '시행착오를 줄이고 모든 무료 크레딧을 바로 발행 가능한 1080p 클립으로 바꾸세요.',
        items: [
          {
            problem: '검증되지 않은 첫 프롬프트로 바로 30초 Pro 생성',
            cause: '구도나 카메라 방향이 어긋난 상태에서 장시간 고화질 렌더링을 돌리면 비용이 몇 배로 커집니다.',
            fix: '반드시 5–8초 2.5 Flash 테스트로 구도와 카메라를 먼저 검증한 뒤 20–30초 2.5 Pro 최종본으로 확장하세요.',
          },
          {
            problem: '가짜 "Seedance 2.5 무료 크랙 EXE / APK" 다운로드',
            cause: '무료 다운로드 검색어를 노린 악성 복제 사이트가 멀웨어를 유포합니다.',
            fix: 'Seedance 2.5는 100% 브라우저 클라우드 기반이므로 출처 불명의 데스크톱 설치 파일은 절대 실행하지 마세요.',
          },
          {
            problem: '소품이나 배경음 하나만 아쉬운데 영상 전체를 다시 뽑음',
            cause: 'Seedance 2.5의 네이티브 부분 편집(Edit) 기능을 활용하지 않았기 때문입니다.',
            fix: '마음에 드는 초안을 @Video1로 불러와 Video Edit으로 문제가 된 요소만 교체하면 훨씬 적은 비용으로 완성할 수 있습니다.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },
    ru: {
      badge: 'Seedance 2.5 Бесплатная онлайн веб-студия',
      highlights: ['Без скачивания и локальной GPU', 'Стартовые бесплатные кредиты онлайн', 'Экономия до 70% через Flash → Pro'],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt: 'Доступ к бесплатной онлайн веб-студии Seedance 2.5 и руководство по экономии кредитов',
      builder: {
        placeholder: 'Введите первую тестовую идею и запустите Seedance 2.5 бесплатно в браузере...',
        helperText: 'Протестируйте любой стартовый промпт ниже прямо в официальной веб-студии — без установки EXE и мощной видеокарты.',
        modes: [
          {
            label: 'Быстрый тест (2.5 Flash)',
            tag: 'Минимум кредитов',
            prompt: 'Плавный облёт дроном на золотом часе над туманным прибрежным маяком, волны разбиваются о скалы, кинематографичный цветокор 16:9, мягкий шум океанского ветра.',
          },
          {
            label: 'Тест по фото (I2V)',
            tag: 'Оживить 1 фото',
            prompt: 'Деликатно оживить @Image1 с лёгким естественным ветерком, мягкой игрой солнечного света, плавным 5-секундным наездом камеры и чёткой текстурой 1080p.',
          },
          {
            label: 'Вертикалка 9:16',
            tag: 'Reels / Shorts',
            prompt: 'Вертикальный 9:16 макро-кадр: кофе льётся в стакан со льдом на солнечной стойке кофейни, облака молока закручиваются в слоу-мо, звонкий ASMR-звук кубиков льда.',
          },
          {
            label: 'Флагманское качество (Pro)',
            tag: 'Коммерческое 1080p',
            prompt: 'Кинематографичный 35-мм трекинг-план кибернетического скрипача, играющего ночью в оранжерее под дождём, объёмные сине-золотые блики, живое соло скрипки.',
          },
        ],
      },
      specs: {
        title: 'Бесплатный онлайн-доступ и сравнение версий Seedance 2.5',
        subtitle: 'Выбирайте подходящий уровень модели под каждый этап, чтобы растянуть стартовые кредиты в 2–3 раза.',
        headers: ['Уровень модели', 'Лучший сценарий', 'Стоимость и скорость', 'Лимит длины и файлов'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: 'Быстрые концепты и массовые тесты идей для соцсетей', flash25: 'Минимальный расход • Быстрая очередь', v20: '4–10 сек • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: 'Отладка промптов, камеры и тайминга', flash25: 'На 40–60% дешевле Pro • Очень быстро', v20: '4–15 сек • до 10 @Image' },
          { feature: 'Seedance 2.5 / Pro', pro25: 'Финал 1080p/2K, планы до 30 сек и сложный R2V', flash25: 'Флагманское качество • Макс. детализация', v20: '4–30 сек • 50 ассетов всего' },
          { feature: 'Seedance 2.0 (Базовая)', pro25: 'Классические задачи на 4–15 сек', flash25: 'Стандартная стоимость', v20: '4–15 сек • 12 ассетов' },
        ],
      },
      steps: {
        title: 'Как начать бесплатно работать в Seedance 2.5 онлайн за 3 шага',
        subtitle: 'Облачная генерация видео на GPU запускается прямо в Chrome, Safari или мобильном браузере.',
        items: [
          {
            title: 'Откройте официальную веб-студию (без скачивания)',
            desc: 'Нажмите любую кнопку запуска Seedance 2.5 на этой странице, чтобы перейти в облачное рабочее пространство. Остерегайтесь фейковых EXE/APK-установщиков.',
          },
          {
            title: 'Используйте стартовые кредиты с 2.5 Flash',
            desc: 'Прогоните первые 2–3 варианта промпта в быстром 2.5 Flash (или Lite) по 5–8 секунд, чтобы проверить композицию и физику с минимальным расходом.',
          },
          {
            title: 'Переведите лучший вариант в 2.5 Pro 1080p',
            desc: 'Когда промпт и референсы @Image дают нужный кадр, отрендерите чистовой мастер в Seedance 2.5 Pro с максимальной резкостью 1080p и синхронным звуком.',
          },
        ],
      },
      prompts: {
        title: '4 надёжных стартовых промпта для бесплатных кредитов',
        subtitle: 'Простые и стабильные формулы, которые дают отличный результат с первой попытки без лишних перегенераций.',
        items: [
          {
            category: 'Первый тест (без риска)',
            title: 'Пролёт дрона над храмом на рассвете с атмосферой',
            prompt: 'Плавный полёт дрона над крышами осеннего храма в Киото на рассвете, стелющийся туман, тёплый золотой свет, тихий колокол и утренний ветер, 1080p.',
          },
          {
            category: 'Демо товара',
            title: 'Минималистичная студийная презентация флакона',
            prompt: 'Медленная дуга камеры 30 градусов вокруг флакона сыворотки из матового стекла @Image1 на влажном мраморе, мягкие блики каустики, чёткая этикетка, спокойный фон.',
          },
          {
            category: 'Вертикальный ролик',
            title: '9:16 аппетитный слоу-мо с мёдом и панкейками',
            prompt: 'Вертикальный 9:16 крупный план: тёплый мёд медленно стекает на стопку румяных панкейков в ярком утреннем солнце, лёгкий пар, плавный наезд, чёткий кухонный фоли-звук.',
          },
          {
            category: 'Сюжетный план',
            title: 'Выход героя на туманный перрон одним дублем',
            prompt: 'Средний трекинг-план за путешественником @Image1, выходящим из винтажного зелёного поезда на туманную горную платформу, стук колёс чемодана по камню и далёкий гудок.',
          },
        ],
      },
      pitfalls: {
        title: '3 ошибки, из-за которых новички быстро сжигают бесплатные кредиты',
        subtitle: 'Избегайте их, чтобы превратить каждый пробный кредит в готовый к публикации клип 1080p.',
        items: [
          {
            problem: 'Запуск 30-секундного Pro-ролика на самом первом непроверенном промпте',
            cause: 'Длинный рендер высокого разрешения стоит в разы дороже, если ракурс или камера оказались неудачными.',
            fix: 'Всегда сначала проверяйте композицию и движение в 5–8-секундном 2.5 Flash и только потом масштабируйте до 20–30 сек в 2.5 Pro.',
          },
          {
            problem: 'Скачивание фейковых «взломанных Seedance 2.5 EXE / APK»',
            cause: 'Мошеннические сайты используют запросы «скачать бесплатно» для распространения вредоносных файлов.',
            fix: 'Seedance 2.5 работает на 100% в облаке через браузер — никогда не ставьте сторонние исполняемые файлы.',
          },
          {
            problem: 'Перегенерация всего ролика ради исправления одной детали или музыки',
            cause: 'Забывают, что в Seedance 2.5 встроено локальное редактирование (Edit).',
            fix: 'Загрузите удачный черновик как @Video1 и замените только нужную деталь через Video Edit за долю стоимости.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },
    th: {
      badge: 'Seedance 2.5 ใช้งานฟรีออนไลน์ผ่านเว็บสตูดิโอ',
      highlights: ['ไม่ต้องดาวน์โหลด / ไม่ต้องใช้การ์ดจอแรง', 'รับเครดิตเริ่มต้นฟรีออนไลน์', 'ประหยัด 70% ด้วยสูตร Flash → Pro'],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt: 'ทางเข้าเว็บสตูดิโอ Seedance 2.5 ออนไลน์ฟรีและคู่มือเลือกโมเดลประหยัดเครดิต',
      builder: {
        placeholder: 'พิมพ์ไอเดียทดสอบแรกของคุณแล้วเปิดใช้งาน Seedance 2.5 ฟรีบนเบราว์เซอร์...',
        helperText: 'ทดสอบ Prompt เริ่มต้นด้านล่างบนเว็บสตูดิโออย่างเป็นทางการได้ทันที ไม่ต้องติดตั้งไฟล์ EXE หรือใช้ GPU ในเครื่อง',
        modes: [
          {
            label: 'เทสต์ไวประหยัด (2.5 Flash)',
            tag: 'ใช้เครดิตน้อย',
            prompt: 'ภาพโดรนบินลื่นไหลยามแสงสีทองเหนือประภาคารชายฝั่งท่ามกลางหมอกบาง คลื่นซัดโขดหิน เกรดสีภาพยนตร์ 16:9 พร้อมเสียงลมทะเลอ่อนๆ',
          },
          {
            label: 'ลองขยับรูปภาพ (I2V)',
            tag: 'ขยับภาพ 1 ใบ',
            prompt: 'ทำให้ @Image1 เคลื่อนไหวนุ่มนวลด้วยสายลมธรรมชาติและแสงแดดอ่อนๆ ซูมเข้าช้าๆ 5 วินาที รายละเอียดคมชัด 1080p',
          },
          {
            label: 'คลิปแนวตั้งโซเชียล (9:16)',
            tag: 'TikTok / Reels',
            prompt: 'ช็อตมาโครแนวตั้ง 9:16 รินกาแฟลงในแก้วน้ำแข็งบนเคาน์เตอร์คาเฟ่รับแสงแดด นมหมุนวนเป็นก้อนเมฆแบบสโลว์โมชัน พร้อมเสียงน้ำแข็งกระทบแก้ว ASMR คมชัด',
          },
          {
            label: 'คุณภาพเรือธง (Pro)',
            tag: '1080p งานโฆษณา',
            prompt: 'ช็อตติดตาม 35mm ระดับภาพยนตร์ของนักไวโอลินไซเบอร์เนติกกำลังบรรเลงในเรือนกระจกยามค่ำคืนที่ฝนตก แสงสะท้อนสีน้ำเงินทอง พร้อมเสียงเดี่ยวไวโอลินสด',
          },
        ],
      },
      specs: {
        title: 'ตารางเปรียบเทียบการใช้งานออนไลน์และระดับโมเดล Seedance 2.5',
        subtitle: 'เลือกรุ่นโมเดลให้เหมาะกับแต่ละขั้นของการผลิต เพื่อยืดเครดิตเริ่มต้นฟรีให้สร้างงานได้มากขึ้นถึง 3 เท่า',
        headers: ['ระดับโมเดล', 'งานที่เหมาะสมที่สุด', 'ความคุ้มค่าและความเร็ว', 'ความยาวและไฟล์สูงสุด'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: 'ร่างคอนเซปต์เร็วและลองไอเดียคลิปสั้นจำนวนมาก', flash25: 'ใช้เครดิตต่ำสุด • คิวเร็วที่สุด', v20: '4–10 วินาที • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: 'ปรับแต่ง Prompt ทดสอบมุมกล้องและจังหวะ', flash25: 'ถูกกว่า Pro ราว 40–60% • เร็วมาก', v20: '4–15 วินาที • สูงสุด 10 @Image' },
          { feature: 'Seedance 2.5 / Pro', pro25: 'จบงาน 1080p/2K, ช็อตยาว 30 วินาที และ R2V ซับซ้อน', flash25: 'คุณภาพสูงสุด • สมจริงแม่นยำสุด', v20: '4–30 วินาที • รวม 50 ไฟล์' },
          { feature: 'Seedance 2.0 (รุ่นเดิม)', pro25: 'เวิร์กโฟลว์มาตรฐาน 4–15 วินาที', flash25: 'ค่าใช้จ่ายมาตรฐาน', v20: '4–15 วินาที • 12 ไฟล์' },
        ],
      },
      steps: {
        title: 'เริ่มใช้งาน Seedance 2.5 ออนไลน์ฟรีใน 3 ขั้นตอน',
        subtitle: 'รันการสร้างวิดีโอบน Cloud GPU ได้ทันทีผ่าน Chrome, Safari หรือเบราว์เซอร์มือถือ',
        items: [
          {
            title: 'เปิดเว็บสตูดิโออย่างเป็นทางการ (ไม่ต้องดาวน์โหลด)',
            desc: 'กดปุ่มเริ่มใช้งานบนหน้านี้เพื่อเข้าสู่พื้นที่ทำงานบนคลาวด์โดยตรง หลีกเลี่ยงไฟล์ติดตั้งปลอมประเภท EXE/APK ที่อ้างว่าเป็นตัวแคร็กฟรี',
          },
          {
            title: 'ใช้เครดิตเริ่มต้นทดสอบด้วย 2.5 Flash ก่อน',
            desc: 'ลองรัน Prompt 2–3 แบบแรกด้วย 2.5 Flash (หรือ Lite) ที่ความยาว 5–8 วินาที เพื่อเช็กองค์ประกอบและฟิสิกส์โดยเสียเครดิตน้อยที่สุด',
          },
          {
            title: 'อัปเกรดช็อตที่ใช่ไปเรนเดอร์ 2.5 Pro 1080p',
            desc: 'เมื่อได้ Prompt และภาพอ้างอิง @Image ที่ตรงใจแล้ว ค่อยสลับไป Seedance 2.5 Pro เพื่อเรนเดอร์มาสเตอร์ 1080p คมกริบพร้อมเสียงซิงก์',
          },
        ],
      },
      prompts: {
        title: '4 Prompt เริ่มต้นโอกาสสำเร็จสูงสำหรับเครดิตฟรีของคุณ',
        subtitle: 'โครงสร้างสะอาดและเสถียร ออกแบบมาให้ได้คลิปสวยตั้งแต่รอบแรกโดยไม่ต้องสุ่มซ้ำ',
        items: [
          {
            category: 'เทสต์แรกความเสี่ยงต่ำ',
            title: 'โดรนบินเหนือวัดเกียวโตยามเช้าพร้อมเสียงธรรมชาติ',
            prompt: 'โดรนบินนุ่มนวลเหนือหลังคาวัดเกียวโตในฤดูใบไม้ร่วงยามพระอาทิตย์ขึ้น มีหมอกจางๆ ลอยต่ำ แสงแดดสีทองอุ่นๆ พร้อมเสียงระฆังวัดและสายลมยามเช้า 1080p',
          },
          {
            category: 'เดโมสินค้า',
            title: 'โชว์ขวดเซรั่มในสตูดิโอมินิมอล',
            prompt: 'กล้องเคลื่อนโค้งช้าๆ 30 องศารอบขวดเซรั่มแก้วฝ้า @Image1 บนแท่นหินอ่อนเปียกน้ำ แสงสะท้อนผิวน้ำละมุน ฉลากอ่านคมชัด เสียงบรรยากาศมินิมอลสงบ',
          },
          {
            category: 'คลิปสั้นแนวตั้ง',
            title: '9:16 ราดน้ำผึ้งบนแพนเค้กสโลว์โมชันดึงสายตา',
            prompt: 'ภาพโคลสอัปแนวตั้ง 9:16 น้ำผึ้งอุ่นๆ ไหลช้าๆ ลงบนแพนเค้กสีทองซ้อนชั้นใต้แสงแดดเช้า มีไอร้อนจางๆ ซูมเข้าช้าๆ เสียงครัวฟอลีย์คมชัด',
          },
          {
            category: 'เล่าเรื่อง',
            title: 'ช็อตเดียวตัวละครก้าวลงชานชาลากลางสายหมอก',
            prompt: 'ช็อตติดตามระยะกลางของนักเดินทาง @Image1 ก้าวลงจากรถไฟวินเทจสีเขียวสู่ชานชาลาบนที่ราบสูงกลางหมอก เสียงล้อกระเป๋าเดินทางบดพื้นหินและเสียงหวูดรถไฟไกลๆ',
          },
        ],
      },
      pitfalls: {
        title: '3 วิธีที่มือใหม่มักผลาญเครดิตฟรีทิ้ง (และวิธีเลี่ยง)',
        subtitle: 'เปลี่ยนเครดิตทดลองทุกหน่วยให้เป็นคลิป 1080p ที่พร้อมโพสต์ใช้งานจริง',
        items: [
          {
            problem: 'สั่งสร้าง Pro ยาว 30 วินาทีตั้งแต่ Prompt แรกที่ยังไม่เคยลอง',
            cause: 'คลิปยาวความละเอียดสูงกินเครดิตหลายเท่า หากมุมกล้องหรือองค์ประกอบผิดเท่ากับเสียเปล่า',
            fix: 'ทดสอบมุมกล้องและองค์ประกอบด้วย 2.5 Flash 5–8 วินาทีก่อนเสมอ แล้วค่อยขยายเป็น 2.5 Pro ยาว 20–30 วินาที',
          },
          {
            problem: 'หลงดาวน์โหลดไฟล์ "Seedance 2.5 ฟรีแคร็ก EXE / APK"',
            cause: 'เว็บปลอมอาศัยคีย์เวิร์ดดาวน์โหลดฟรีเพื่อแฝงมัลแวร์',
            fix: 'Seedance 2.5 ทำงานบนคลาวด์ผ่านเบราว์เซอร์ 100% ห้ามติดตั้งไฟล์โปรแกรมแปลกปลอมลงเครื่องเด็ดขาด',
          },
          {
            problem: 'สุ่มสร้างใหม่ทั้งคลิปทั้งที่อยากแก้แค่พร็อพเดียวหรือเพลงประกอบ',
            cause: 'ลืมไปว่า Seedance 2.5 รองรับการแก้ไขเฉพาะจุด (Edit) ในตัว',
            fix: 'นำคลิปดราฟต์มาใส่เป็น @Video1 แล้วใช้คำสั่ง Edit เพื่อเปลี่ยนเฉพาะจุดที่ผิดพลาด ประหยัดเครดิตกว่ามาก',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },
    vi: {
      badge: 'Seedance 2.5 Web Studio Trực Tuyến Miễn Phí',
      highlights: ['Không cần tải về / Không cần GPU máy', 'Có sẵn tín dụng khởi đầu miễn phí', 'Tiết kiệm 70% với lộ trình Flash → Pro'],
      heroVisualImage: IMG_EDIT_FREE,
      heroVisualAlt: 'Truy cập Seedance 2.5 web studio trực tuyến miễn phí và hướng dẫn tiết kiệm tín dụng',
      builder: {
        placeholder: 'Nhập ý tưởng thử nghiệm đầu tiên và mở Seedance 2.5 miễn phí ngay trên trình duyệt...',
        helperText: 'Thử bất kỳ prompt khởi đầu nào bên dưới trực tiếp trên web studio chính thức — không cần tải file EXE hay card đồ họa rời.',
        modes: [
          {
            label: 'Nháp nhanh (2.5 Flash)',
            tag: 'Ít tốn tín dụng',
            prompt: 'Cảnh flycam lướt mượt lúc giờ vàng qua ngọn hải đăng ven biển mờ sương, sóng vỗ ghềnh đá, chỉnh màu điện ảnh 16:9, tiếng gió biển dịu nhẹ.',
          },
          {
            label: 'Thử 1 tấm ảnh (I2V)',
            tag: 'Làm động ảnh',
            prompt: 'Làm sống động nhẹ nhàng @Image1 với làn gió tự nhiên, ánh nắng khẽ rung rinh, máy quay tiến chậm 5 giây, chi tiết sắc nét 1080p.',
          },
          {
            label: 'Video dọc 9:16',
            tag: 'TikTok / Reels',
            prompt: 'Cảnh macro dọc 9:16 rót cà phê vào ly đá trên quầy quán ngập nắng, làn sữa cuộn mây quay chậm, âm thanh ASMR tiếng đá va vào ly giòn tan.',
          },
          {
            label: 'Chất lượng cao nhất (Pro)',
            tag: '1080p thương mại',
            prompt: 'Cú máy tracking 35mm điện ảnh quay nghệ sĩ violin cơ khí biểu diễn trong nhà kính đêm mưa, ánh phản chiếu xanh vàng volumetric, âm thanh độc tấu violin sống động.',
          },
        ],
      },
      specs: {
        title: 'Truy Cập Miễn Phí & Bảng Chọn Phiên Bản Seedance 2.5',
        subtitle: 'Chọn đúng hạng mô hình cho từng giai đoạn để kéo dài lượng tín dụng khởi đầu miễn phí gấp 2–3 lần.',
        headers: ['Hạng mô hình', 'Phù hợp nhất cho', 'Chi phí & Tốc độ', 'Thời lượng & Tài nguyên'],
        rows: [
          { feature: 'Seedance 2.5 Lite', pro25: 'Lên ý tưởng nhanh & thử hàng loạt video ngắn', flash25: 'Tiêu tốn thấp nhất • Hàng chờ nhanh nhất', v20: '4–10 giây • 720p' },
          { feature: 'Seedance 2.5 Flash', pro25: 'Tinh chỉnh prompt, kiểm tra góc máy & nhịp điệu', flash25: 'Rẻ hơn Pro ~40–60% • Rất nhanh', v20: '4–15 giây • tối đa 10 @Image' },
          { feature: 'Seedance 2.5 / Pro', pro25: 'Xuất bản 1080p/2K, cảnh dài 30s & R2V phức tạp', flash25: 'Chất lượng đầu bảng • Độ chi tiết cao nhất', v20: '4–30 giây • tổng 50 tệp' },
          { feature: 'Seedance 2.0 (Cũ)', pro25: 'Quy trình tiêu chuẩn 4–15 giây', flash25: 'Chi phí tiêu chuẩn', v20: '4–15 giây • 12 tệp' },
        ],
      },
      steps: {
        title: '3 Bước Dùng Thử Seedance 2.5 Trực Tuyến Miễn Phí',
        subtitle: 'Chạy dựng video bằng GPU đám mây ngay trên Chrome, Safari hoặc trình duyệt điện thoại.',
        items: [
          {
            title: 'Mở Web Studio Chính Thức (Không Cần Cài Đặt)',
            desc: 'Nhấn bất kỳ nút khởi chạy Seedance 2.5 nào trên trang này để vào thẳng không gian làm việc đám mây. Tuyệt đối tránh các file cài đặt EXE/APK giả mạo bản crack.',
          },
          {
            title: 'Nhận Tín Dụng Khởi Đầu & Thử Bằng 2.5 Flash Trước',
            desc: 'Chạy 2–3 biến thể prompt đầu tiên bằng 2.5 Flash (hoặc Lite) dài 5–8 giây để chốt bố cục và chuyển động với chi phí tối thiểu.',
          },
          {
            title: 'Nâng Cấp Cảnh Ưng Ý Lên 2.5 Pro 1080p',
            desc: 'Khi prompt và ảnh neo @Image đã đúng ý, chuyển sang Seedance 2.5 Pro để xuất bản hoàn thiện sắc nét 1080p kèm âm thanh đồng bộ.',
          },
        ],
      },
      prompts: {
        title: '4 Prompt Khởi Đầu Tỷ Lệ Thành Công Cao Cho Tín Dụng Miễn Phí',
        subtitle: 'Cấu trúc rõ ràng, ổn định giúp tạo clip đẹp ngay từ lần chạy đầu tiên mà không lãng phí lượt thử lại.',
        items: [
          {
            category: 'Thử lần đầu (Ít rủi ro)',
            title: 'Flycam lướt qua mái chùa sương sớm kèm tiếng chuông',
            prompt: 'Cú bay flycam mượt mà qua mái chùa Kyoto mùa thu lúc bình minh, làn sương mỏng lững lờ, nắng vàng ấm áp, tiếng chuông sớm và gió nhẹ, 1080p.',
          },
          {
            category: 'Demo sản phẩm',
            title: 'Giới thiệu chai serum phong cách studio tối giản',
            prompt: 'Máy quay xoay cung chậm 30 độ quanh chai serum thủy tinh mờ @Image1 đặt trên bệ đá cẩm thạch ướt, ánh phản chiếu nước dịu nhẹ, nhãn chữ rõ nét, âm thanh nền tối giản.',
          },
          {
            category: 'Video ngắn dọc',
            title: '9:16 Rưới mật ong lên bánh pancake quay chậm',
            prompt: 'Cận cảnh dọc 9:16 mật ong ấm chảy chậm lên chồng bánh pancake vàng ruộm dưới nắng sáng, làn khói mỏng bốc lên, máy tiến chậm, âm thanh bếp foley sắc nét.',
          },
          {
            category: 'Kể chuyện',
            title: 'Một cú máy nhân vật bước xuống sân ga mờ sương',
            prompt: 'Cảnh tracking trung theo chân lữ khách @Image1 bước xuống từ đoàn tàu xanh cổ điển tới sân ga vùng cao mờ sương, tiếng bánh vali lăn trên đá và tiếng còi tàu xa vọng lại.',
          },
        ],
      },
      pitfalls: {
        title: '3 Sai Lầm Khiến Người Mới Đốt Hết Tín Dụng Miễn Phí (Và Cách Tránh)',
        subtitle: 'Tận dụng từng tín dụng dùng thử để tạo ra clip 1080p đăng tải được ngay.',
        items: [
          {
            problem: 'Tạo ngay clip Pro dài 30 giây ở prompt đầu tiên chưa kiểm chứng',
            cause: 'Bản dựng dài độ phân giải cao tiêu tốn gấp nhiều lần nếu khung hình hoặc hướng máy quay bị lệch.',
            fix: 'Luôn kiểm tra góc máy và bố cục bằng bản nháp 2.5 Flash dài 5–8 giây trước khi nâng lên 2.5 Pro 20–30 giây.',
          },
          {
            problem: 'Tải nhầm file giả "Seedance 2.5 Free Cracked EXE / APK"',
            cause: 'Các trang web độc hại lợi dụng từ khóa tải miễn phí để phát tán mã độc.',
            fix: 'Seedance 2.5 chạy 100% trên nền tảng đám mây qua trình duyệt — không bao giờ cài đặt file chạy không rõ nguồn gốc.',
          },
          {
            problem: 'Tạo lại toàn bộ video chỉ vì một đạo cụ hoặc đoạn nhạc chưa ưng',
            cause: 'Quên mất Seedance 2.5 hỗ trợ chỉnh sửa cục bộ (Edit) trực tiếp.',
            fix: 'Đưa bản nháp đã ổn vào @Video1 và dùng lệnh Edit để thay đúng chi tiết lỗi với chi phí chỉ bằng một phần nhỏ.',
          },
        ],
      },
      relatedTargets: RELATED_TARGETS['free-online'],
    },
  },
};
