import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'es' | 'en' | 'fr' | 'ru' | 'jp';

interface Translations {
  [key: string]: {
    [key in Language]: string;
  };
}

export const translations: Translations = {
  // Navigation
  nav_home: { es: 'Inicio', en: 'Home', fr: 'Accueil', ru: 'Главная', jp: 'ホーム' },
  nav_about: { es: 'Sobre Mí', en: 'About', fr: 'À Propos', ru: 'Обо мне', jp: '自己紹介' },
  nav_interests: { es: 'Intereses', en: 'Interests', fr: 'Intérêts', ru: 'Интересы', jp: '興味' },
  nav_projects: { es: 'Proyectos', en: 'Projects', fr: 'Projets', ru: 'Проекты', jp: 'プロジェクト' },
  nav_contact: { es: 'Contacto', en: 'Contact', fr: 'Contact', ru: 'Контакт', jp: 'お問い合わせ' },
  
  // Hero
  hero_subtitle: { 
    es: 'Desarrollador de Hardware Electrónico | Diseño de PCB | Diagnóstico y Prototipado', 
    en: 'Electronic Hardware Developer | PCB Design | Diagnostics & Prototyping', 
    fr: 'Développeur Hardware Électronique | Design PCB | Diagnostic & Prototypage', 
    ru: 'Разработчик электронного оборудования | Проектирование печатных плат | Диагностика и прототипирование', 
    jp: '電子ハードウェア開発者 | PCB設計 | 診断とプロトタイピング' 
  },
  hero_welcome: {
    es: 'Desarrollador de hardware electrónico enfocado en análisis de circuitos, reparación y prototipado funcional. Mi experiencia es principalmente práctica y autodidacta, construida a través de la reparación de dispositivos reales, ingeniería inversa y modificación de PCBs.',
    en: 'Electronic hardware developer focused on circuit analysis, repair, and functional prototyping. My experience is primarily practical and self-taught, built through real device repair, reverse engineering, and PCB modification.',
    fr: 'Développeur de matériel électronique axé sur l\'analyse de circuits, la réparation et le prototypage fonctionnel. Mon expérience est principalement pratique et autodidacte.',
    ru: 'Разработчик электронного оборудования, специализирующийся на анализе схем, ремонте и функциональном прототипировании.',
    jp: '回路分析、修理、および機能的なプロトタイピングに焦点を当てた電子ハードウェア開発者。'
  },
  view_work: { es: 'Ver mis proyectos', en: 'View My Work', fr: 'Voir mon trabajo', ru: 'Мои работы', jp: '作品を見る' },

  // About Section
  about_title: { es: 'Sobre Mí', en: 'About Me', fr: 'À Propos', ru: 'Обо мне', jp: '自己紹介' },
  about_p1: { 
    es: 'Trabajo con instrumentos de laboratorio y técnicas de microsoldadura, reemplazando componentes SMD y THT, analizando fuentes de poder, etapas de audio, sistemas digitales y placas de electrónica de consumo.',
    en: "I work with laboratory instruments and microsoldering techniques, replacing SMD and THT components, analyzing power supplies, audio stages, digital systems and consumer electronic boards.",
    fr: "Je travaille avec des instruments de laboratoire et des techniques de microsoudure, remplaçant des composants SMD et THT.",
    ru: "Я работаю с лабораторными приборами и методами микропайки, заменяя компоненты SMD и THT.",
    jp: "私はラボの機器とマイクロソルダリング技術を使用し、SMDおよびTHTコンポーネントを交換します。"
  },
  about_p2: {
    es: 'He desarrollado múltiples proyectos personales enfocados en prototipado funcional, reutilización de hardware y adaptación electrónica, incluyendo rastreo de señales y resolución de problemas sin esquemáticos.',
    en: "I have developed multiple personal projects focused on functional prototyping, hardware reuse and electronic adaptation, including signal tracing, schematic-less troubleshooting and behavioral testing.",
    fr: "J'ai développé plusieurs projets personnels axés sur le prototypage fonctionnel et la réutilisation du matériel.",
    ru: "Я разработал несколько личных проектов, ориентированных на функциональное прототипирование и повторное использование оборудования.",
    jp: "私は、機能的なプロトタイピング、ハードウェアの再利用、および電子的な適応に焦点を当てた複数の個人プロジェクトを開発しました。"
  },
  about_p3: {
    es: 'Intereses principales: Diseño y análisis de PCB, Diagnóstico electrónico avanzado, Hardware embebido, Prototipado de productos electrónicos, Desarrollo de dispositivos e IoT.',
    en: "Main interests: PCB design and analysis, Advanced electronic diagnostics, Embedded hardware, Electronic product prototyping, Device development & IoT.",
    fr: "Intérêts principaux: Conception et analyse de PCB, Diagnostic électronique avancé, Matériel embarqué.",
    ru: "Основные интересы: Проектирование и анализ печатных плат, Расширенная электронная диагностика, Встраиваемое оборудование.",
    jp: "主な関心事：PCB設計と分析、高度な電子診断、組み込みハードウェア。"
  },
  about_quote: {
    es: 'Especializado en diagnosticar fallas electrónicas, entender etapas de potencia y adaptar hardware comercial para nuevos propósitos.',
    en: "Specialized in diagnosing electronic failures, understanding power stages, and adapting commercial hardware for new purposes.",
    fr: "Spécialisé dans le diagnostic des pannes électroniques et l'adaptation du matériel commercial.",
    ru: "Специализируюсь на диагностике электронных сбоев и адаптации коммерческого оборудования.",
    jp: "電子故障の診断、電力ステージの理解、および商用ハードウェアの新しい目的への適応を専門としています。"
  },

  // Interests Section
  interests_title: { es: 'Habilidades y Enfoque', en: 'Skills & Focus', fr: 'Compétences', ru: 'Навыки', jp: 'スキル' },
  interests_desc: {
    es: 'Mi conjunto de habilidades combina el diagnóstico técnico profundo con la capacidad de crear prototipos funcionales desde cero.',
    en: 'My skill set combines deep technical diagnostics with the ability to create functional prototypes from scratch.',
    fr: 'Mes compétences combinent le diagnostic technique et la création de prototypes.',
    ru: 'Мои навыки сочетают в себе глубокую техническую диагностику и умение создавать прототипы.',
    jp: '私のスキルセットは、深い技術的診断とゼロから機能的なプロトタイプを作成する能力を兼ね備えています。'
  },
  int_3d_title: { es: 'Análisis de PCB', en: 'PCB Analysis', fr: 'Analyse PCB', ru: 'Анализ плат', jp: 'PCB分析' },
  int_3d_desc: { es: 'Ingeniería inversa y análisis de capas en placas complejas.', en: 'Reverse engineering and layer analysis on complex boards.', fr: 'Ingénierie inverse et analyse de couches.', ru: 'Реверс-инжиниринг и анализ слоев.', jp: '複雑な基板のリバースエンジニアリングとレイヤー分析。' },
  int_pcb_title: { es: 'Diagnóstico de Circuitos', en: 'Circuit Diagnostics', fr: 'Diagnostic de Circuits', ru: 'Диагностика схем', jp: '回路診断' },
  int_pcb_desc: { es: 'Identificación de fallas en etapas de potencia y control.', en: 'Fault identification in power and control stages.', fr: 'Identification de pannes.', ru: 'Поиск неисправностей в цепях питания.', jp: '電力および制御ステージの故障特定。' },
  int_repair_title: { es: 'Microsoldadura', en: 'Microsoldering', fr: 'Microsoudure', ru: 'Микропайка', jp: 'マイクロソルダリング' },
  int_repair_desc: { es: 'Reemplazo de componentes SMD/BGA y reconstrucción de pistas.', en: 'SMD/BGA component replacement and trace reconstruction.', fr: 'Remplacement de composants SMD.', ru: 'Замена компонентов SMD и восстановление дорожек.', jp: 'SMDコンポーネントの交換 and トレースの再構築。' },
  int_scratch_title: { es: 'Prototipado Hardware', en: 'Hardware Prototyping', fr: 'Prototypage Hardware', ru: 'Прототипирование', jp: 'ハードウェアプロトタイピング' },
  int_scratch_desc: { es: 'Integración de módulos embebidos y creación de placas de prueba.', en: 'Integration of embedded modules and creation of test boards.', fr: 'Intégration de modules embarqués.', ru: 'Интеграция встраиваемых модулей.', jp: '組み込みモジュールの統合とテストボードの作成。' },
  int_games_title: { es: 'Reparación de Fuentes', en: 'Power Supply Repair', fr: 'Réparation d\'Alimentation', ru: 'Ремонт БП', jp: '電源修理' },
  int_games_desc: { es: 'Restauración de fuentes conmutadas y lineales.', en: 'Restoration of switching and linear power supplies.', fr: 'Restauration d\'alimentations.', ru: 'Восстановление импульсных блоков питания.', jp: 'スイッチング電源およびリニア電源の修復。' },
  int_security_title: { es: 'Ingeniería Inversa', en: 'Reverse Engineering', fr: 'Rétro-ingénierie', ru: 'Реверс-инжиниринг', jp: 'リバースエンジニアリング' },
  int_security_desc: { es: 'Entendimiento de sistemas cerrados para su modificación.', en: 'Understanding closed systems for modification.', fr: 'Compréhension des systèmes fermés.', ru: 'Изучение закрытых систем для модификации.', jp: '改造のためのクローズドシステムの理解。' },

  // Projects Section
  projects_title: { es: 'Proyectos de Hardware', en: 'Hardware Projects', fr: 'Projets Hardware', ru: 'Аппаратные проекты', jp: 'ハードウェアプロジェクト' },
  projects_subtitle: { es: 'Explora mis trabajos en reparación, adaptación y diseño electrónico.', en: 'Explore my work in electronic repair, adaptation, and design.', fr: 'Explorez mon travail en réparation électronique.', ru: 'Мои работы по ремонту и проектированию электроники.', jp: '電子機器の修理、適応、設計に関する私の仕事をご覧ください。' },
  
  // Project Cards Content
  proj1_desc: { es: 'Diagnóstico y recuperación de una placa base muerta rastreando rieles de potencia.', en: 'Diagnosis and recovery of a dead motherboard by tracing power rails.', fr: 'Diagnostic et récupération d\'une carte mère morte.', ru: 'Диагностика и восстановление неисправной материнской платы.', jp: '電源レールの追跡による故障したマザーボードの診断と回復。' },
  proj1_info: { es: 'Se reemplazó MOSFET y capacitor dañados, restaurando la funcionalidad de arranque completa.', en: 'Damaged MOSFET and capacitor replaced, restoring full boot functionality.', fr: 'MOSFET et condensateur remplacés.', ru: 'Заменены поврежденные MOSFET и конденсатор.', jp: '損傷したMOSFETとコンデンサを交換し、完全な起動機能を復元しました。' },
  
  proj2_desc: { es: 'Lámpara portátil usando celdas de litio recicladas de laptop.', en: 'Portable lamp using recycled laptop lithium cells.', fr: 'Lampe portable utilisant des cellules au lithium recyclées.', ru: 'Портативная лампа на переработанных литиевых элементах.', jp: 'リサイクルされたラップトップのリチウム電池を使用したポータブルランプ。' },
  proj2_info: { es: 'Incluye módulo de carga, matriz LED limitada por corriente y etapa de brillo ajustable.', en: 'Includes charging module, current-limited LED array and adjustable brightness stage.', fr: 'Comprend un module de charge et une matrice LED.', ru: 'Включает модуль зарядки и светодиодную матрицу.', jp: '充電モジュール、電流制限LEDアレイ、および調整可能な輝度ステージが含まれています。' },

  proj3_desc: { es: 'Reconstrucción de placa de amplificador de audio dañada.', en: 'Reconstruction of damaged audio amplifier board.', fr: 'Reconstruction d\'une carte d\'amplificateur audio.', ru: 'Восстановление поврежденной платы аудиоусилителя.', jp: '損傷したオーディオアンプボードの再構築。' },
  proj3_info: { es: 'Se reconstruyeron pistas faltantes y se reemplazaron componentes de la etapa de salida quemados.', en: 'Missing traces reconstructed and burned output stage components replaced.', fr: 'Traces reconstruites et composants remplacés.', ru: 'Восстановлены дорожки и заменены сгоревшие компоненты.', jp: '欠落したトレースを再構築し、焼けた出力ステージコンポーネントを交換しました。' },

  proj4_desc: { es: 'Adaptación de módulo de iluminación solar a dispositivo recargable de interior.', en: 'Adapted solar lighting module into a rechargeable indoor device.', fr: 'Adaptation d\'un module solaire en dispositif rechargeable.', ru: 'Адаптация солнечного модуля в перезаряжаемое устройство.', jp: 'ソーラー照明モジュールを充電式の屋内デバイスに適応させました。' },
  proj4_info: { es: 'Control manual implementado y gestión de batería mejorada.', en: 'Manual control implemented and improved battery management.', fr: 'Contrôle manuel et gestion de batterie améliorée.', ru: 'Реализовано ручное управление и улучшено управление батареей.', jp: '手動制御の実装とバッテリー管理の改善。' },

  proj5_desc: { es: 'Ingeniería inversa de panel de botones táctiles de TV.', en: 'Reverse engineered a capacitive touch TV button board.', fr: 'Rétro-ingénierie d\'un panneau de boutons tactiles.', ru: 'Реверс-инжиниринг сенсорной панели кнопок ТВ.', jp: '静電容量式タッチTVボタンボードのリバースエンジニアリング。' },
  proj5_info: { es: 'Integrado como interfaz de control digital para proyecto de electrónica personalizada.', en: 'Integrated as a digital control interface for custom electronics project.', fr: 'Intégré comme interface de contrôle numérique.', ru: 'Интегрирован как цифровой интерфейс управления.', jp: 'カスタム電子機器プロジェクトのデジタル制御インターフェースとして統合。' },

  proj6_desc: { es: 'Creación de placa de prototipo funcional con regulación de potencia.', en: 'Created functional prototype board with power regulation.', fr: 'Création d\'une carte prototype fonctionnelle.', ru: 'Создание функциональной прототипной платы.', jp: '電力調整機能を備えた機能的なプロトタイプボードを作成しました。' },
  proj6_info: { es: 'Combina controles de entrada y etapas de indicadores para pruebas experimentales.', en: 'Combines input controls and indicator stages for experimental testing.', fr: 'Combine les contrôles d\'entrée et les indicateurs.', ru: 'Сочетает в себе элементы управления и индикаторы.', jp: '実験的なテストのための入力コントロールとインジケータステージを組み合わせています。' },

  // Contact Section
  contact_title: { es: 'Contacto', en: 'Contact', fr: 'Contact', ru: 'Контакт', jp: 'お問い合わせ' },
  contact_desc: {
    es: 'Abierto a oportunidades de desarrollo de hardware y colaboraciones técnicas.',
    en: "Open to hardware development opportunities and technical collaborations.",
    fr: "Ouvert aux opportunités de développement hardware.",
    ru: "Открыт для предложений по разработке оборудования.",
    jp: "ハードウェア開発の機会や技術的なコラボレーションを歓迎しています。"
  },

  // Shared
  back_click: { es: 'Clic para volver', en: 'Click to return', fr: 'Cliquer pour revenir', ru: 'Нажмите, чтобы вернуться', jp: 'クリックして戻る' },
  details: { es: 'Detalles', en: 'Details', fr: 'Détails', ru: 'Детали', jp: '詳細' }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('es');
  const t = (key: string) => translations[key]?.[language] || key;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};