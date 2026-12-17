export type MarketLanguage = 'en' | 'it' | 'es' | 'fr' | 'de' | 'pt' | 'ja' | 'zh' | 'ko' | 'ru'

export const MARKET_LANGUAGES: { id: MarketLanguage; name: string }[] = [
  { id: 'en', name: 'English' },
  { id: 'it', name: 'Italiano' },
  { id: 'es', name: 'Espanol' },
  { id: 'fr', name: 'Francais' },
  { id: 'de', name: 'Deutsch' },
  { id: 'pt', name: 'Portugues' },
  { id: 'ja', name: '日本語' },
  { id: 'zh', name: '中文' },
  { id: 'ko', name: '한국어' },
  { id: 'ru', name: 'Русский' },
]

const translations: Record<string, Record<MarketLanguage, string>> = {
  // Home
  'home.watchlist': {
    en: 'Watchlist', it: 'Lista', es: 'Lista', fr: 'Liste', de: 'Watchlist',
    pt: 'Lista', ja: 'ウォッチリスト', zh: '自选', ko: '관심목록', ru: 'Список',
  },
  'home.settings': {
    en: 'Settings', it: 'Impostazioni', es: 'Ajustes', fr: 'Parametres', de: 'Einstellungen',
    pt: 'Configuracoes', ja: '設定', zh: '设置', ko: '설정', ru: 'Настройки',
  },

  // Watchlist columns
  'watchlist.symbol': {
    en: 'SYMBOL', it: 'SIMBOLO', es: 'SIMBOLO', fr: 'SYMBOLE', de: 'SYMBOL',
    pt: 'SIMBOLO', ja: '銘柄', zh: '代码', ko: '종목', ru: 'СИМВОЛ',
  },
  'watchlist.price': {
    en: 'PRICE', it: 'PREZZO', es: 'PRECIO', fr: 'PRIX', de: 'PREIS',
    pt: 'PRECO', ja: '価格', zh: '价格', ko: '가격', ru: 'ЦЕНА',
  },
  'watchlist.change': {
    en: 'CHANGE', it: 'VARIAZIONE', es: 'CAMBIO', fr: 'VARIATION', de: 'ANDERUNG',
    pt: 'VARIACAO', ja: '変動', zh: '涨跌', ko: '변동', ru: 'ИЗМЕНЕНИЕ',
  },

  // Settings
  'settings.title': {
    en: 'SETTINGS', it: 'IMPOSTAZIONI', es: 'AJUSTES', fr: 'PARAMETRES', de: 'EINSTELLUNGEN',
    pt: 'CONFIGURACOES', ja: '設定', zh: '设置', ko: '설정', ru: 'НАСТРОЙКИ',
  },
  'settings.refresh': {
    en: 'Refresh', it: 'Aggiorna', es: 'Actualizar', fr: 'Actualiser', de: 'Aktualisieren',
    pt: 'Atualizar', ja: '更新', zh: '刷新', ko: '새로고침', ru: 'Обновление',
  },
  'settings.chart': {
    en: 'Chart', it: 'Grafico', es: 'Grafico', fr: 'Graphique', de: 'Diagramm',
    pt: 'Grafico', ja: 'チャート', zh: '图表', ko: '차트', ru: 'График',
  },
  'settings.sparkline': {
    en: 'Sparkline', it: 'Sparkline', es: 'Sparkline', fr: 'Sparkline', de: 'Sparkline',
    pt: 'Sparkline', ja: 'スパークライン', zh: '迷你图', ko: '스파크라인', ru: 'Спарклайн',
  },
  'settings.candles': {
    en: 'Candles', it: 'Candele', es: 'Velas', fr: 'Bougies', de: 'Kerzen',
    pt: 'Velas', ja: 'ローソク', zh: '蜡烛图', ko: '캔들', ru: 'Свечи',
  },
  'settings.language': {
    en: 'Language', it: 'Lingua', es: 'Idioma', fr: 'Langue', de: 'Sprache',
    pt: 'Idioma', ja: '言語', zh: '语言', ko: '언어', ru: 'Язык',
  },

  // Chart
  'chart.nav': {
    en: 'NAV', it: 'NAV', es: 'NAV', fr: 'NAV', de: 'NAV',
    pt: 'NAV', ja: 'NAV', zh: '导航', ko: '탐색', ru: 'НАВ',
  },
  'chart.noGraphic': {
    en: 'No graphic', it: 'Nessun grafico', es: 'Sin grafico', fr: 'Pas de graphique', de: 'Keine Grafik',
    pt: 'Sem grafico', ja: 'グラフなし', zh: '无图表', ko: '그래픽 없음', ru: 'Нет графика',
  },
  'chart.noData': {
    en: 'No candle data', it: 'Nessun dato', es: 'Sin datos', fr: 'Pas de donnees', de: 'Keine Daten',
    pt: 'Sem dados', ja: 'データなし', zh: '无数据', ko: '데이터 없음', ru: 'Нет данных',
  },
  'chart.loading': {
    en: 'Loading...', it: 'Caricamento...', es: 'Cargando...', fr: 'Chargement...', de: 'Laden...',
    pt: 'Carregando...', ja: '読み込み中...', zh: '加载中...', ko: '로딩...', ru: 'Загрузка...',
  },

  // Web UI
  'web.title': {
    en: 'ER Market', it: 'ER Market', es: 'ER Market', fr: 'ER Market', de: 'ER Market',
    pt: 'ER Market', ja: 'ER Market', zh: 'ER Market', ko: 'ER Market', ru: 'ER Market',
  },
  'web.subtitle': {
    en: 'Real-time market data on your glasses',
    it: 'Dati di mercato in tempo reale sui tuoi occhiali',
    es: 'Datos de mercado en tiempo real en tus gafas',
    fr: 'Donnees de marche en temps reel sur vos lunettes',
    de: 'Echtzeit-Marktdaten auf Ihrer Brille',
    pt: 'Dados de mercado em tempo real nos seus oculos',
    ja: 'メガネでリアルタイム市場データ',
    zh: '眼镜上的实时市场数据',
    ko: '안경으로 실시간 시장 데이터',
    ru: 'Рыночные данные в реальном времени на ваших очках',
  },
  'web.watchlist': {
    en: 'Watchlist', it: 'Lista', es: 'Lista', fr: 'Liste', de: 'Watchlist',
    pt: 'Lista', ja: 'ウォッチリスト', zh: '自选', ko: '관심목록', ru: 'Список',
  },
  'web.settings': {
    en: 'Settings', it: 'Impostazioni', es: 'Ajustes', fr: 'Parametres', de: 'Einstellungen',
    pt: 'Configuracoes', ja: '設定', zh: '设置', ko: '설정', ru: 'Настройки',
  },
  'web.marketSection': {
    en: 'Market', it: 'Mercato', es: 'Mercado', fr: 'Marche', de: 'Markt',
    pt: 'Mercado', ja: '市場', zh: '市场', ko: '시장', ru: 'Рынок',
  },
  'web.overview': {
    en: 'Overview', it: 'Panoramica', es: 'Resumen', fr: 'Apercu', de: 'Ubersicht',
    pt: 'Visao geral', ja: '概要', zh: '概览', ko: '개요', ru: 'Обзор',
  },
  'web.portfolio': {
    en: 'Portfolio', it: 'Portafoglio', es: 'Cartera', fr: 'Portefeuille', de: 'Portfolio',
    pt: 'Portfolio', ja: 'ポートフォリオ', zh: '投资组合', ko: '포트폴리오', ru: 'Портфель',
  },
  'web.alerts': {
    en: 'Alerts', it: 'Avvisi', es: 'Alertas', fr: 'Alertes', de: 'Warnungen',
    pt: 'Alertas', ja: 'アラート', zh: '提醒', ko: '알림', ru: 'Оповещения',
  },
  'web.news': {
    en: 'News', it: 'Notizie', es: 'Noticias', fr: 'Actualites', de: 'Nachrichten',
    pt: 'Noticias', ja: 'ニュース', zh: '新闻', ko: '뉴스', ru: 'Новости',
  },
  'web.stock': {
    en: 'Stock', it: 'Titolo', es: 'Accion', fr: 'Titre', de: 'Aktie',
    pt: 'Acao', ja: '銘柄', zh: '股票', ko: '종목', ru: 'Акция',
  },
  'web.holding': {
    en: 'Holding', it: 'Posizione', es: 'Posicion', fr: 'Position', de: 'Position',
    pt: 'Posicao', ja: '保有', zh: '持仓', ko: '보유', ru: 'Позиция',
  },
  'web.addHolding': {
    en: 'Add Holding', it: 'Aggiungi posizione', es: 'Agregar posicion', fr: 'Ajouter position', de: 'Position hinzufugen',
    pt: 'Adicionar posicao', ja: '保有を追加', zh: '添加持仓', ko: '보유 추가', ru: 'Добавить позицию',
  },
  'web.article': {
    en: 'Article', it: 'Articolo', es: 'Articulo', fr: 'Article', de: 'Artikel',
    pt: 'Artigo', ja: '記事', zh: '文章', ko: '기사', ru: 'Статья',
  },
  'web.howItWorks': {
    en: 'How It Works', it: 'Come Funziona', es: 'Como Funciona', fr: 'Comment ca marche', de: 'So funktioniert es',
    pt: 'Como Funciona', ja: '使い方', zh: '使用方法', ko: '사용 방법', ru: 'Как это работает',
  },
  'web.refreshInterval': {
    en: 'Refresh Interval', it: 'Intervallo aggiornamento', es: 'Intervalo de actualizacion', fr: 'Intervalle de rafraichissement', de: 'Aktualisierungsintervall',
    pt: 'Intervalo de atualizacao', ja: '更新間隔', zh: '刷新间隔', ko: '새로고침 간격', ru: 'Интервал обновления',
  },
  'web.chartType': {
    en: 'Glass Chart Type', it: 'Tipo grafico occhiali', es: 'Tipo de grafico', fr: 'Type de graphique', de: 'Diagrammtyp',
    pt: 'Tipo de grafico', ja: 'グラスチャートタイプ', zh: '眼镜图表类型', ko: '안경 차트 유형', ru: 'Тип графика',
  },
  'web.connectionStatus': {
    en: 'Connection Status', it: 'Stato connessione', es: 'Estado de conexion', fr: 'Etat de connexion', de: 'Verbindungsstatus',
    pt: 'Estado da conexao', ja: '接続状態', zh: '连接状态', ko: '연결 상태', ru: 'Статус подключения',
  },
  'web.back': {
    en: 'Back', it: 'Indietro', es: 'Atras', fr: 'Retour', de: 'Zuruck',
    pt: 'Voltar', ja: '戻る', zh: '返回', ko: '뒤로', ru: 'Назад',
  },
  'web.symbolPlaceholder': {
    en: 'Symbol (e.g. AMZN)', it: 'Simbolo (es. AMZN)', es: 'Simbolo (ej. AMZN)', fr: 'Symbole (ex. AMZN)', de: 'Symbol (z.B. AMZN)',
    pt: 'Simbolo (ex. AMZN)', ja: '銘柄 (例: AMZN)', zh: '代码 (如 AMZN)', ko: '종목 (예: AMZN)', ru: 'Символ (напр. AMZN)',
  },

  // Validation & error feedback
  'validation.symbolRequired': {
    en: 'Enter a symbol.', it: 'Inserisci un simbolo.', es: 'Ingresa un simbolo.', fr: 'Saisissez un symbole.', de: 'Symbol eingeben.',
    pt: 'Insira um simbolo.', ja: '銘柄を入力してください。', zh: '请输入代码。', ko: '종목을 입력하세요.', ru: 'Введите символ.',
  },
  'validation.symbolSelect': {
    en: 'Select a symbol.', it: 'Seleziona un simbolo.', es: 'Selecciona un simbolo.', fr: 'Selectionnez un symbole.', de: 'Symbol auswahlen.',
    pt: 'Selecione um simbolo.', ja: '銘柄を選択してください。', zh: '请选择代码。', ko: '종목을 선택하세요.', ru: 'Выберите символ.',
  },
  'validation.quantityPositive': {
    en: 'Quantity must be greater than 0.', it: 'La quantita deve essere maggiore di 0.', es: 'La cantidad debe ser mayor que 0.', fr: 'La quantite doit etre superieure a 0.', de: 'Menge muss groesser als 0 sein.',
    pt: 'A quantidade deve ser maior que 0.', ja: '数量は0より大きくしてください。', zh: '数量必须大于0。', ko: '수량은 0보다 커야 합니다.', ru: 'Количество должно быть больше 0.',
  },
  'validation.costPositive': {
    en: 'Cost must be greater than 0.', it: 'Il costo deve essere maggiore di 0.', es: 'El costo debe ser mayor que 0.', fr: 'Le cout doit etre superieur a 0.', de: 'Kosten muessen groesser als 0 sein.',
    pt: 'O custo deve ser maior que 0.', ja: 'コストは0より大きくしてください。', zh: '成本必须大于0。', ko: '비용은 0보다 커야 합니다.', ru: 'Стоимость должна быть больше 0.',
  },
  'validation.pricePositive': {
    en: 'Target price must be greater than 0.', it: 'Il prezzo obiettivo deve essere maggiore di 0.', es: 'El precio objetivo debe ser mayor que 0.', fr: 'Le prix cible doit etre superieur a 0.', de: 'Zielpreis muss groesser als 0 sein.',
    pt: 'O preco alvo deve ser maior que 0.', ja: '目標価格は0より大きくしてください。', zh: '目标价格必须大于0。', ko: '목표 가격은 0보다 커야 합니다.', ru: 'Целевая цена должна быть больше 0.',
  },
  'error.searchFailed': {
    en: 'Search failed. Check your connection and try again.', it: 'Ricerca non riuscita. Controlla la connessione e riprova.', es: 'Error en la busqueda. Revisa tu conexion e intentalo de nuevo.', fr: 'Echec de la recherche. Verifiez votre connexion et reessayez.', de: 'Suche fehlgeschlagen. Verbindung pruefen und erneut versuchen.',
    pt: 'Falha na busca. Verifique sua conexao e tente novamente.', ja: '検索に失敗しました。接続を確認して再試行してください。', zh: '搜索失败。请检查网络后重试。', ko: '검색에 실패했습니다. 연결을 확인하고 다시 시도하세요.', ru: 'Поиск не удался. Проверьте подключение и повторите.',
  },
  'error.chartLoadFailed': {
    en: 'Could not load chart data.', it: 'Impossibile caricare i dati del grafico.', es: 'No se pudieron cargar los datos del grafico.', fr: 'Impossible de charger les donnees du graphique.', de: 'Diagrammdaten konnten nicht geladen werden.',
    pt: 'Nao foi possivel carregar os dados do grafico.', ja: 'チャートデータを読み込めませんでした。', zh: '无法加载图表数据。', ko: '차트 데이터를 불러올 수 없습니다.', ru: 'Не удалось загрузить данные графика.',
  },

  // Glasses
  'glass.detail': {
    en: 'Detail', it: 'Dettagli', es: 'Detalle', fr: 'Detail', de: 'Details',
    pt: 'Detalhe', ja: '詳細', zh: '详情', ko: '상세', ru: 'Детали',
  },
  'glass.noHoldings': {
    en: 'No holdings yet', it: 'Nessuna posizione', es: 'Sin posiciones', fr: 'Aucune position', de: 'Keine Positionen',
    pt: 'Sem posicoes', ja: '保有なし', zh: '暂无持仓', ko: '보유 없음', ru: 'Нет позиций',
  },
  'glass.addHoldingsWeb': {
    en: 'Add holdings from web', it: 'Aggiungi posizioni dal web', es: 'Agrega posiciones desde la web', fr: 'Ajoutez des positions sur le web', de: 'Positionen im Web hinzufugen',
    pt: 'Adicione posicoes pela web', ja: 'Webで保有を追加', zh: '请在网页添加持仓', ko: '웹에서 보유 추가', ru: 'Добавьте позиции в веб',
  },
  'glass.addFromWeb': {
    en: 'Add from web', it: 'Aggiungi dal web', es: 'Agrega en la web', fr: 'Ajout sur le web', de: 'Im Web hinzufugen',
    pt: 'Adicione pela web', ja: 'Webで追加', zh: '网页添加', ko: '웹에서 추가', ru: 'Добавьте в веб',
  },
  'glass.totalValue': {
    en: 'Total Value', it: 'Valore totale', es: 'Valor total', fr: 'Valeur totale', de: 'Gesamtwert',
    pt: 'Valor total', ja: '評価総額', zh: '总价值', ko: '총 가치', ru: 'Общая стоимость',
  },
  'glass.pnl': {
    en: 'P&L', it: 'P&L', es: 'G/P', fr: 'P&L', de: 'G&V',
    pt: 'L/P', ja: '損益', zh: '盈亏', ko: '손익', ru: 'П/У',
  },
  'glass.totalPnl': {
    en: 'Total P&L', it: 'P&L totale', es: 'G/P total', fr: 'P&L total', de: 'G&V gesamt',
    pt: 'L/P total', ja: '総損益', zh: '总盈亏', ko: '총 손익', ru: 'Итого П/У',
  },
  'glass.period': {
    en: 'Period', it: 'Periodo', es: 'Periodo', fr: 'Periode', de: 'Zeitraum',
    pt: 'Periodo', ja: '期間', zh: '区间', ko: '기간', ru: 'Период',
  },
  'glass.holdings': {
    en: 'Holdings', it: 'Posizioni', es: 'Posiciones', fr: 'Positions', de: 'Positionen',
    pt: 'Posicoes', ja: '保有数', zh: '持仓', ko: '보유', ru: 'Позиции',
  },
  'glass.gainers': {
    en: 'Gainers', it: 'Rialzo', es: 'Alzas', fr: 'Hausses', de: 'Gewinner',
    pt: 'Altas', ja: '上昇', zh: '上涨', ko: '상승', ru: 'Рост',
  },
  'glass.losers': {
    en: 'Losers', it: 'Ribasso', es: 'Bajas', fr: 'Baisses', de: 'Verlierer',
    pt: 'Baixas', ja: '下落', zh: '下跌', ko: '하락', ru: 'Падение',
  },
  'glass.flat': {
    en: 'Flat', it: 'Invariati', es: 'Estables', fr: 'Stables', de: 'Neutral',
    pt: 'Estaveis', ja: '変わらず', zh: '平盘', ko: '보합', ru: 'Без изм.',
  },
  'glass.volume': {
    en: 'Volume', it: 'Volume', es: 'Volumen', fr: 'Volume', de: 'Volumen',
    pt: 'Volume', ja: '出来高', zh: '成交量', ko: '거래량', ru: 'Объем',
  },
  'glass.best': {
    en: 'Best', it: 'Migliore', es: 'Mejor', fr: 'Meilleur', de: 'Bester',
    pt: 'Melhor', ja: '最高', zh: '最佳', ko: '최고', ru: 'Лучший',
  },
  'glass.worst': {
    en: 'Worst', it: 'Peggiore', es: 'Peor', fr: 'Pire', de: 'Schwachster',
    pt: 'Pior', ja: '最低', zh: '最差', ko: '최저', ru: 'Худший',
  },
  'glass.price': {
    en: 'Price', it: 'Prezzo', es: 'Precio', fr: 'Prix', de: 'Preis',
    pt: 'Preco', ja: '価格', zh: '价格', ko: '가격', ru: 'Цена',
  },
  'glass.qty': {
    en: 'Qty', it: 'Qta', es: 'Cant.', fr: 'Qte', de: 'Menge',
    pt: 'Qtd', ja: '数量', zh: '数量', ko: '수량', ru: 'Кол-во',
  },
  'glass.avgCost': {
    en: 'Avg Cost', it: 'Costo medio', es: 'Costo medio', fr: 'Cout moyen', de: 'Einstand',
    pt: 'Custo medio', ja: '平均取得', zh: '平均成本', ko: '평균 단가', ru: 'Ср. цена',
  },
  'glass.value': {
    en: 'Value', it: 'Valore', es: 'Valor', fr: 'Valeur', de: 'Wert',
    pt: 'Valor', ja: '評価額', zh: '市值', ko: '가치', ru: 'Стоимость',
  },
  'glass.low': {
    en: 'Low', it: 'Min', es: 'Min', fr: 'Bas', de: 'Tief',
    pt: 'Min', ja: '安値', zh: '最低', ko: '저가', ru: 'Мин',
  },
  'glass.high': {
    en: 'High', it: 'Max', es: 'Max', fr: 'Haut', de: 'Hoch',
    pt: 'Max', ja: '高値', zh: '最高', ko: '고가', ru: 'Макс',
  },
  'glass.vol': {
    en: 'Vol', it: 'Vol', es: 'Vol', fr: 'Vol', de: 'Vol',
    pt: 'Vol', ja: '出来高', zh: '量', ko: '거래량', ru: 'Объем',
  },
  'glass.noHolding': {
    en: 'No holding selected', it: 'Nessuna posizione scelta', es: 'Ninguna posicion', fr: 'Aucune position choisie', de: 'Keine Position gewahlt',
    pt: 'Nenhuma posicao', ja: '保有が未選択', zh: '未选择持仓', ko: '선택된 보유 없음', ru: 'Позиция не выбрана',
  },
  'glass.noAlerts': {
    en: 'No alerts', it: 'Nessun avviso', es: 'Sin alertas', fr: 'Aucune alerte', de: 'Keine Warnungen',
    pt: 'Sem alertas', ja: 'アラートなし', zh: '暂无提醒', ko: '알림 없음', ru: 'Нет оповещений',
  },
  'glass.createAlertsWeb': {
    en: 'Create alerts from web', it: 'Crea avvisi dal web', es: 'Crea alertas desde la web', fr: 'Creez des alertes sur le web', de: 'Warnungen im Web erstellen',
    pt: 'Crie alertas pela web', ja: 'Webでアラートを作成', zh: '请在网页创建提醒', ko: '웹에서 알림 만들기', ru: 'Создайте оповещения в веб',
  },
  'glass.alertNew': {
    en: 'new', it: 'nuovo', es: 'nueva', fr: 'nouvelle', de: 'neu',
    pt: 'novo', ja: '新着', zh: '新', ko: '새 알림', ru: 'новое',
  },
  'glass.alertHit': {
    en: 'hit', it: 'scattato', es: 'activada', fr: 'atteinte', de: 'ausgelost',
    pt: 'disparado', ja: '到達', zh: '已触发', ko: '도달', ru: 'сработало',
  },
  'glass.loadingNews': {
    en: 'Loading news...', it: 'Caricamento notizie...', es: 'Cargando noticias...', fr: 'Chargement des actualites...', de: 'Nachrichten laden...',
    pt: 'Carregando noticias...', ja: 'ニュース読み込み中...', zh: '新闻加载中...', ko: '뉴스 로딩...', ru: 'Загрузка новостей...',
  },
  'glass.noNewsFilter': {
    en: 'No news for this filter', it: 'Nessuna notizia per questo filtro', es: 'Sin noticias para este filtro', fr: 'Aucune actualite pour ce filtre', de: 'Keine Nachrichten fur diesen Filter',
    pt: 'Sem noticias para este filtro', ja: 'このフィルタのニュースなし', zh: '此筛选无新闻', ko: '이 필터에 뉴스 없음', ru: 'Нет новостей по фильтру',
  },
  'glass.crypto': {
    en: 'Crypto', it: 'Crypto', es: 'Cripto', fr: 'Crypto', de: 'Krypto',
    pt: 'Cripto', ja: '暗号資産', zh: '加密', ko: '암호화폐', ru: 'Крипто',
  },
  'glass.noArticle': {
    en: 'No article selected', it: 'Nessun articolo scelto', es: 'Ningun articulo', fr: 'Aucun article choisi', de: 'Kein Artikel gewahlt',
    pt: 'Nenhum artigo', ja: '記事が未選択', zh: '未选择文章', ko: '선택된 기사 없음', ru: 'Статья не выбрана',
  },
  'glass.loadingArticle': {
    en: 'Loading article...', it: 'Caricamento articolo...', es: 'Cargando articulo...', fr: 'Chargement de l\'article...', de: 'Artikel laden...',
    pt: 'Carregando artigo...', ja: '記事読み込み中...', zh: '文章加载中...', ko: '기사 로딩...', ru: 'Загрузка статьи...',
  },
  'glass.articleFailed': {
    en: 'Could not load article.', it: 'Impossibile caricare l\'articolo.', es: 'No se pudo cargar el articulo.', fr: 'Impossible de charger l\'article.', de: 'Artikel konnte nicht geladen werden.',
    pt: 'Nao foi possivel carregar o artigo.', ja: '記事を読み込めませんでした。', zh: '无法加载文章。', ko: '기사를 불러올 수 없습니다.', ru: 'Не удалось загрузить статью.',
  },
  'glass.noSymbols': {
    en: 'No symbols added', it: 'Nessun simbolo', es: 'Sin simbolos', fr: 'Aucun symbole', de: 'Keine Symbole',
    pt: 'Sem simbolos', ja: '銘柄なし', zh: '暂无代码', ko: '종목 없음', ru: 'Нет символов',
  },
  'glass.today': {
    en: 'TODAY', it: 'OGGI', es: 'HOY', fr: 'AUJOURD\'HUI', de: 'HEUTE',
    pt: 'HOJE', ja: '今日', zh: '今天', ko: '오늘', ru: 'СЕГОДНЯ',
  },
  'glass.todayTitle': {
    en: 'Today', it: 'Oggi', es: 'Hoy', fr: 'Aujourd\'hui', de: 'Heute',
    pt: 'Hoje', ja: '今日', zh: '今天', ko: '오늘', ru: 'Сегодня',
  },
  'glass.todayWord': {
    en: 'today', it: 'oggi', es: 'hoy', fr: 'auj.', de: 'heute',
    pt: 'hoje', ja: '今日', zh: '今日', ko: '오늘', ru: 'сегодня',
  },
  'glass.usOpen': {
    en: 'US open · closes in {time}', it: 'USA aperta · chiude tra {time}', es: 'EE.UU. abierto · cierra en {time}', fr: 'US ouvert · ferme dans {time}', de: 'US offen · schliesst in {time}',
    pt: 'EUA aberto · fecha em {time}', ja: '米国 取引中 · 終了まで {time}', zh: '美股开盘 · {time} 后收盘', ko: '미국 장중 · {time} 후 마감', ru: 'США открыт · закрытие через {time}',
  },
  'glass.usClosed': {
    en: 'US closed · opens in {time}', it: 'USA chiusa · apre tra {time}', es: 'EE.UU. cerrado · abre en {time}', fr: 'US ferme · ouvre dans {time}', de: 'US zu · offnet in {time}',
    pt: 'EUA fechado · abre em {time}', ja: '米国 休場 · 開始まで {time}', zh: '美股休市 · {time} 后开盘', ko: '미국 휴장 · {time} 후 개장', ru: 'США закрыт · откроется через {time}',
  },
  'glass.loadingQuotes': {
    en: 'loading quotes...', it: 'caricamento quotazioni...', es: 'cargando cotizaciones...', fr: 'chargement des cours...', de: 'Kurse laden...',
    pt: 'carregando cotacoes...', ja: '相場読み込み中...', zh: '行情加载中...', ko: '시세 로딩...', ru: 'загрузка котировок...',
  },
  'glass.addFromPhone': {
    en: 'add positions from the phone', it: 'aggiungi posizioni dal telefono', es: 'agrega posiciones desde el movil', fr: 'ajoutez des positions sur le tel.', de: 'Positionen am Handy hinzufugen',
    pt: 'adicione posicoes pelo celular', ja: 'スマホで保有を追加', zh: '请在手机添加持仓', ko: '휴대폰에서 보유 추가', ru: 'добавьте позиции с телефона',
  },
  'glass.alertsHit': {
    en: '{n} alert hit', it: 'avvisi scattati: {n}', es: 'alertas activadas: {n}', fr: 'alertes atteintes: {n}', de: 'Warnungen ausgelost: {n}',
    pt: 'alertas disparados: {n}', ja: '到達アラート {n}', zh: '{n} 个提醒已触发', ko: '도달 알림 {n}', ru: 'сработало: {n}',
  },
  'glass.alertsSet': {
    en: '{n} alerts set', it: 'avvisi attivi: {n}', es: 'alertas activas: {n}', fr: 'alertes actives: {n}', de: 'aktive Warnungen: {n}',
    pt: 'alertas ativos: {n}', ja: '設定中アラート {n}', zh: '{n} 个提醒已设置', ko: '설정된 알림 {n}', ru: 'оповещений: {n}',
  },
  'glass.waitingQuotes': {
    en: 'Waiting for quotes...', it: 'In attesa delle quotazioni...', es: 'Esperando cotizaciones...', fr: 'En attente des cours...', de: 'Warte auf Kurse...',
    pt: 'Aguardando cotacoes...', ja: '相場を待機中...', zh: '等待行情...', ko: '시세 대기 중...', ru: 'Ожидание котировок...',
  },
  'glass.delay': {
    en: 'up to 15 min delay', it: 'ritardo fino a 15 min', es: 'retraso hasta 15 min', fr: 'retard jusqu\'a 15 min', de: 'bis 15 Min. verzogert',
    pt: 'atraso ate 15 min', ja: '最大15分遅延', zh: '最多延迟15分钟', ko: '최대 15분 지연', ru: 'задержка до 15 мин',
  },
  'glass.updated': {
    en: 'updated {time}', it: 'agg. {time}', es: 'act. {time}', fr: 'maj {time}', de: 'akt. {time}',
    pt: 'atual. {time}', ja: '更新 {time}', zh: '更新于 {time}', ko: '{time} 업데이트', ru: 'обн. {time}',
  },
  'glass.loadingChart': {
    en: 'Loading chart...', it: 'Caricamento grafico...', es: 'Cargando grafico...', fr: 'Chargement du graphique...', de: 'Diagramm laden...',
    pt: 'Carregando grafico...', ja: 'チャート読み込み中...', zh: '图表加载中...', ko: '차트 로딩...', ru: 'Загрузка графика...',
  },
  'glass.noChartData': {
    en: 'No chart data', it: 'Nessun dato grafico', es: 'Sin datos del grafico', fr: 'Pas de donnees', de: 'Keine Diagrammdaten',
    pt: 'Sem dados do grafico', ja: 'チャートデータなし', zh: '无图表数据', ko: '차트 데이터 없음', ru: 'Нет данных графика',
  },
  'glass.toastClick': {
    en: 'CLICK', it: 'CLICCA', es: 'PULSA', fr: 'CLIQUER', de: 'KLICKEN',
    pt: 'TOQUE', ja: 'タップで', zh: '点击', ko: '탭하여', ru: 'НАЖМИТЕ',
  },
  'glass.toastDismiss': {
    en: 'DISMISS', it: 'CHIUDI', es: 'CERRAR', fr: 'FERMER', de: 'SCHLIESSEN',
    pt: 'FECHAR', ja: '閉じる', zh: '关闭', ko: '닫기', ru: 'ЗАКРЫТЬ',
  },
  'glass.above': {
    en: 'ABOVE', it: 'SOPRA', es: 'ARRIBA', fr: 'DESSUS', de: 'UBER',
    pt: 'ACIMA', ja: '以上', zh: '高于', ko: '이상', ru: 'ВЫШЕ',
  },
  'glass.under': {
    en: 'UNDER', it: 'SOTTO', es: 'ABAJO', fr: 'DESSOUS', de: 'UNTER',
    pt: 'ABAIXO', ja: '以下', zh: '低于', ko: '이하', ru: 'НИЖЕ',
  },
  'glass.toastTime': {
    en: 'TIME', it: 'ORA', es: 'HORA', fr: 'HEURE', de: 'ZEIT',
    pt: 'HORA', ja: '時刻', zh: '时间', ko: '시간', ru: 'ВРЕМЯ',
  },
  'glass.hitAt': {
    en: 'HIT AT', it: 'ALLE', es: 'A LAS', fr: 'A', de: 'UM',
    pt: 'AS', ja: '到達', zh: '触发于', ko: '도달', ru: 'В',
  },
  'glass.now': {
    en: 'NOW', it: 'ORA', es: 'AHORA', fr: 'MAINT.', de: 'JETZT',
    pt: 'AGORA', ja: '今', zh: '现在', ko: '지금', ru: 'СЕЙЧАС',
  },
  'glass.refreshNow': {
    en: 'Refresh now', it: 'Aggiorna ora', es: 'Actualizar ahora', fr: 'Actualiser', de: 'Jetzt aktualisieren',
    pt: 'Atualizar agora', ja: '今すぐ更新', zh: '立即刷新', ko: '지금 새로고침', ru: 'Обновить сейчас',
  },
  'glass.star': {
    en: 'Star / unstar', it: 'Preferito on/off', es: 'Favorito on/off', fr: 'Favori on/off', de: 'Favorit an/aus',
    pt: 'Favorito on/off', ja: 'お気に入り切替', zh: '收藏/取消收藏', ko: '즐겨찾기 전환', ru: 'В избранное',
  },
}

export function t(key: string, lang: MarketLanguage): string {
  return translations[key]?.[lang] ?? translations[key]?.['en'] ?? key
}

export function getLanguageName(lang: MarketLanguage): string {
  const entry = MARKET_LANGUAGES.find(l => l.id === lang)
  return entry?.name ?? lang
}
