import {
  ArrowRight,
  Asterisk,
  BadgeCheck,
  Blocks,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  Clock3,
  CloudUpload,
  FileCheck2,
  FilePlus2,
  Fingerprint,
  Gauge,
  History,
  LockKeyhole,
  MessageCircleOff,
  Minus,
  Plus,
  ReceiptText,
  RefreshCw,
  Scale,
  ShieldCheck,
  Sparkles,
  Split,
  TriangleAlert,
  UsersRound,
  WandSparkles,
  X,
} from 'lucide-react'
import { FormEvent, ReactNode, useEffect, useMemo, useState } from 'react'

type Role = 'contractor' | 'customer'

const heroCopy: Record<
  Role,
  {
    eyebrow: string
    title: ReactNode
    lead: string
    quote: string
    quoteAuthor: string
  }
> = {
  contractor: {
    eyebrow: 'Версия для подрядчика',
    title: (
      <>
        Заебались <span>общаться с клиентом?</span>
      </>
    ),
    lead: 'Сдавайте работу по договору. Получайте правки по форме. За всё, что «ещё быстренько», система сама выставит рамки и допсоглашение.',
    quote:
      'Сделайте спокойнее, но чтобы вау. Как в первой версии, только вообще по-другому. И сегодня.',
    quoteAuthor: 'Клиент, пятница, 18:47',
  },
  customer: {
    eyebrow: 'Версия для заказчика',
    title: (
      <>
        Заебались <span>от подрядчика?</span>
      </>
    ),
    lead: 'Принимайте ровно то, за что заплатили. Сроки, версии, обещания и доказательства выполнения — в одном месте, а не в археологии по чатам.',
    quote:
      'Мы почти закончили. Осталось буквально чуть-чуть. Финал пришлём завтра. Наверное.',
    quoteAuthor: 'Подрядчик, третий понедельник подряд',
  },
}

const integrations = [
  'amoCRM',
  'Битрикс24',
  'YouGile',
  'Jira',
  'Яндекс Трекер',
  'WEEEK',
  'ПланФикс',
  'Notion',
]

const painCards: Record<
  Role,
  Array<{ number: string; title: string; text: string }>
> = {
  contractor: [
    {
      number: '01',
      title: '«Это же одна маленькая правка»',
      text: 'Нет, это новый сценарий, ещё три формата и смена концепции. «Договорились» посчитает объём и подготовит допник.',
    },
    {
      number: '02',
      title: 'ТЗ мутирует после согласования',
      text: 'Система сравнит запрос с договором и утверждённой версией. Противоречие не станет вашей бесплатной проблемой.',
    },
    {
      number: '03',
      title: 'У всех «срочно», у вас — выгорание',
      text: 'Новая срочность получает новую цену и срок. Команда работает, а не расшифровывает эмоции из семи чатов.',
    },
  ],
  customer: [
    {
      number: '01',
      title: '«Мы вас не так поняли»',
      text: 'Каждая сдача привязана к конкретному пункту ТЗ. Система видит, что обещали, и просит доказательство выполнения.',
    },
    {
      number: '02',
      title: 'Дедлайн уехал без багажа',
      text: 'Этапы и сроки нельзя тихо переписать задним числом. Любое изменение становится прозрачным событием.',
    },
    {
      number: '03',
      title: 'Финал_final_точно2',
      text: 'Версии, статусы и решения лежат по порядку. Пять минут на приёмку вместо двух часов цифровой археологии.',
    },
  ],
}

function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <a
      className={`logo ${inverse ? 'logo--inverse' : ''}`}
      href="#/"
      aria-label="Договорились — на главную"
    >
      <span className="logo__mark">
        <Check strokeWidth={3} />
      </span>
      <span>Договорились</span>
    </a>
  )
}

function RoleSwitch({
  value,
  onChange,
  compact = false,
}: {
  value: Role
  onChange: (value: Role) => void
  compact?: boolean
}) {
  return (
    <div
      className={`role-switch ${compact ? 'role-switch--compact' : ''}`}
      role="group"
      aria-label="Выберите свою роль"
    >
      <button
        className={value === 'contractor' ? 'is-active' : ''}
        type="button"
        onClick={() => onChange('contractor')}
        aria-pressed={value === 'contractor'}
      >
        Я подрядчик
      </button>
      <button
        className={value === 'customer' ? 'is-active' : ''}
        type="button"
        onClick={() => onChange('customer')}
        aria-pressed={value === 'customer'}
      >
        Я заказчик
      </button>
    </div>
  )
}

function LeadForm({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  const [sent, setSent] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className={`form-success form-success--${variant}`} role="status">
        <span className="form-success__icon">
          <CheckCircle2 />
        </span>
        <div>
          <strong>Договорились.</strong>
          <p>Заявка записана. Вернёмся с вопросами, а не с «уточните запрос».</p>
        </div>
      </div>
    )
  }

  return (
    <form
      className={`lead-form lead-form--${variant}`}
      onSubmit={handleSubmit}
    >
      <label>
        <span>Как вас зовут</span>
        <input name="name" placeholder="Андрей" required />
      </label>
      <label>
        <span>Telegram</span>
        <input
          name="telegram"
          placeholder="@username"
          pattern="^@?.{3,}$"
          required
        />
      </label>
      <label className="lead-form__wide">
        <span>Что больше всего бесит в аккаунтинге?</span>
        <input
          name="pain"
          placeholder="Правки голосовыми в субботу..."
          required
        />
      </label>
      <button className="button button--orange lead-form__button" type="submit">
        Хочу в бету
        <ArrowRight />
      </button>
      <p className="lead-form__note">
        Никакого созвона «на познакомиться». Сначала покажем продукт.
      </p>
    </form>
  )
}

function HeroConsole({ role }: { role: Role }) {
  const isContractor = role === 'contractor'

  return (
    <div className="hero-console" aria-label="Пример работы сервиса">
      <div className="hero-console__top">
        <span className="window-dots">
          <i />
          <i />
          <i />
        </span>
        <span>Проект / Айдентика «Север»</span>
        <span className="status-pill">Этап 3 из 5</span>
      </div>

      <div className="hero-console__body">
        <div className="console-kicker">
          {isContractor ? 'Получены правки' : 'Получена сдача этапа'}
          <span>18:47</span>
        </div>
        <blockquote>
          «{heroCopy[role].quote}»
          <small>{heroCopy[role].quoteAuthor}</small>
        </blockquote>

        <div className="console-scan">
          <span className="scan-line" />
          <div className="scan-title">
            <Sparkles />
            Проверка по договору
          </div>
          <div className="scan-item scan-item--danger">
            <TriangleAlert />
            <div>
              <strong>
                {isContractor
                  ? 'Требования противоречат друг другу'
                  : 'Срок просрочен на 4 дня'}
              </strong>
              <p>
                {isContractor
                  ? '«Спокойнее» и «чтобы вау» требуют уточнения приоритета.'
                  : 'П. 3.2: результат должен быть передан до 14 июня.'}
              </p>
            </div>
          </div>
          <div className="scan-item scan-item--warning">
            <CircleDollarSign />
            <div>
              <strong>
                {isContractor
                  ? '41% запроса вне объёма'
                  : 'Не хватает 2 обязательных файлов'}
              </strong>
              <p>
                {isContractor
                  ? 'Допсоглашение на 86 000 ₽ уже собрано.'
                  : 'Система запросила исходники и гайд по использованию.'}
              </p>
            </div>
          </div>
          <div className="scan-action">
            <button type="button">
              {isContractor ? 'Отправить допник' : 'Запросить исполнение'}
              <ArrowRight />
            </button>
            <span>Без аккаунта. Без скандала.</span>
          </div>
        </div>
      </div>
      <div className="floating-chip floating-chip--top">
        <MessageCircleOff />
        Чата нет
      </div>
      <div className="floating-chip floating-chip--bottom">
        <ShieldCheck />
        Договор помнит всё
      </div>
    </div>
  )
}

function LandingPage() {
  const [role, setRole] = useState<Role>('contractor')
  const copy = heroCopy[role]
  const cards = painCards[role]
  const [openFaq, setOpenFaq] = useState(0)

  const faqs = [
    {
      q: 'Это очередной чат с красивой обёрткой?',
      a: 'Нет. И в этом весь смысл. Общение разложено на действия: сдать этап, принять, вернуть конкретные правки, запросить изменение объёма, подписать допсоглашение. Пространства для двухсот сообщений «ну что там?» не предусмотрено.',
    },
    {
      q: 'Система сама решает, кто прав?',
      a: 'Она не судья и не психотерапевт. Она сверяет действия с загруженным договором, ТЗ, версиями и согласованными решениями. Там, где нужна договорённость людей, она формулирует точку выбора.',
    },
    {
      q: 'А если у нас договор на трёх салфетках?',
      a: 'Сервис покажет, чего в нём не хватает для нормальной работы: этапов, состава результата, лимита итераций, правил приёмки или стоимости изменений. Салфетки тоже становятся системой.',
    },
    {
      q: 'Можно связать это с нашей CRM и таск-трекером?',
      a: 'Да. Правка превращается в задачу только после проверки рамок. Статусы и документы возвращаются в CRM, а исполнителям падают нормальные карточки в Jira, YouGile, WEEEK или Яндекс Трекер.',
    },
  ]

  return (
    <div className={`site role-${role}`}>
      <div className="beta-bar">
        <Asterisk />
        <span>Закрытая бета · Набираем первые 20 команд</span>
        <a href="#beta">Занять место</a>
      </div>

      <header className="site-header shell">
        <Logo />
        <nav aria-label="Основная навигация">
          <a href="#how">Как работает</a>
          <a href="#features">Что умеет</a>
          <a href="#integrations">Интеграции</a>
        </nav>
        <a className="header-login" href="#/demo">
          Открыть демо
          <ArrowRight />
        </a>
      </header>

      <main>
        <section className="hero shell">
          <div className="hero__copy">
            <RoleSwitch value={role} onChange={setRole} />
            <p className="eyebrow">
              <span />
              {copy.eyebrow}
            </p>
            <h1>{copy.title}</h1>
            <p className="hero__lead">{copy.lead}</p>
            <div className="hero__actions">
              <a className="button button--orange" href="#beta">
                Перестать страдать
                <ArrowRight />
              </a>
              <a className="text-link" href="#/demo">
                Потрогать демо
                <span>↗</span>
              </a>
            </div>
            <div className="hero__proof">
              <div className="avatar-stack" aria-hidden="true">
                <span>К</span>
                <span>А</span>
                <span>Ю</span>
              </div>
              <p>
                <strong>Аккаунтинг без аккаунта.</strong>
                <br />
                Договор — интерфейс. Правки — данные.
              </p>
            </div>
          </div>
          <div className="hero__visual">
            <HeroConsole role={role} />
          </div>
        </section>

        <section className="ticker" aria-label="Главный принцип">
          <div>
            <span>НЕ ЧАТ</span>
            <Asterisk />
            <span>НЕ ТАСК-ТРЕКЕР</span>
            <Asterisk />
            <span>НЕ СУД</span>
            <Asterisk />
            <span>ПРОСТО ДОГОВОРИЛИСЬ</span>
            <Asterisk />
          </div>
        </section>

        <section className="pain-section shell">
          <div className="section-heading section-heading--split">
            <p className="eyebrow">
              <span />
              Узнаёте?
            </p>
            <h2>
              Крупный проект.
              <br />
              <em>Мелкий корпоративный ад.</em>
            </h2>
            <p>
              Продажа прошла отлично. А потом в проект пришли люди, голосовые,
              «маленькие просьбы» и священное «мы же партнёры».
            </p>
          </div>
          <div className="pain-grid">
            {cards.map((card) => (
              <article className="pain-card" key={card.number}>
                <span className="pain-card__number">{card.number}</span>
                <h3>{card.title}</h3>
                <p>{card.text}</p>
                <div className="pain-card__arrow">
                  <ArrowRight />
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="no-chat">
          <div className="shell no-chat__grid">
            <div className="no-chat__stamp">
              <MessageCircleOff />
              <span>ЧАТА</span>
              <strong>НЕТ</strong>
            </div>
            <div className="no-chat__copy">
              <p className="eyebrow eyebrow--light">
                <span />
                Радикальная продуктовая идея
              </p>
              <h2>
                Мы убрали место,
                <br />
                где всё <em>ломается.</em>
              </h2>
              <p className="no-chat__lead">
                В «Договорились» нельзя написать «Привет! Есть минутка?».
                Можно только сделать то, что двигает проект.
              </p>
              <div className="action-list">
                {[
                  'Сдать результат по пункту ТЗ',
                  'Принять или вернуть структурированные правки',
                  'Изменить объём через допсоглашение',
                  'Зафиксировать решение и обновить срок',
                ].map((item) => (
                  <div key={item}>
                    <CheckCircle2 />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="steps-section shell" id="how">
          <div className="section-heading section-heading--center">
            <p className="eyebrow">
              <span />
              Как это работает
            </p>
            <h2>
              От «подписали договор»
              <br />
              до <em>«все довольны»</em>
            </h2>
          </div>
          <div className="steps-grid">
            <article>
              <span className="step-icon">
                <CloudUpload />
              </span>
              <small>Шаг 01</small>
              <h3>Загрузили договор</h3>
              <p>
                Система достала этапы, сроки, состав работ, правила приёмки и
                лимит правок. Пробелы подсветила до старта.
              </p>
            </article>
            <article>
              <span className="step-icon">
                <FileCheck2 />
              </span>
              <small>Шаг 02</small>
              <h3>Работаете по фактам</h3>
              <p>
                Подрядчик сдаёт конкретный результат. Заказчик отвечает по
                критериям. Решения не тонут в переписке.
              </p>
            </article>
            <article>
              <span className="step-icon">
                <Scale />
              </span>
              <small>Шаг 03</small>
              <h3>Рамки проверяются сами</h3>
              <p>
                Противоречия, новый объём и просрочки видны сразу. Система
                предлагает не скандал, а следующий корректный шаг.
              </p>
            </article>
            <article>
              <span className="step-icon">
                <Blocks />
              </span>
              <small>Шаг 04</small>
              <h3>Задачи улетают в работу</h3>
              <p>
                Подтверждённые правки падают на нужную Kanban-доску. CRM знает
                статус. Команда знает, что делать.
              </p>
            </article>
          </div>
        </section>

        <section className="feature-section" id="features">
          <div className="shell">
            <div className="section-heading section-heading--split">
              <p className="eyebrow">
                <span />
                Что внутри
              </p>
              <h2>
                Тактичный интерфейс.
                <br />
                <em>Жёсткая память.</em>
              </h2>
              <p>
                Он не хамит клиенту и не прикрывает подрядчика. Он просто каждый
                раз открывает договор. Неудобный, идеальный коллега.
              </p>
            </div>
            <div className="feature-bento">
              <article className="feature-card feature-card--contract">
                <div className="feature-card__copy">
                  <span className="feature-tag">Контроль рамок</span>
                  <h3>Договор становится живым интерфейсом</h3>
                  <p>
                    Не PDF в папке «Документы», а правила проекта, которые
                    работают при каждой сдаче и каждой правке.
                  </p>
                </div>
                <div className="contract-sheet">
                  <div>
                    <ReceiptText />
                    <span>Договор № 18/26</span>
                    <BadgeCheck />
                  </div>
                  <p>
                    <mark>2 итерации правок</mark>
                    <br />
                    Срок этапа — 10 рабочих дней
                    <br />
                    Новые форматы — по допсоглашению
                  </p>
                  <span className="contract-sheet__scan" />
                </div>
              </article>

              <article className="feature-card feature-card--scope">
                <span className="feature-tag">Анти-«быстренько»</span>
                <h3>Новый объём получает цену</h3>
                <div className="scope-meter">
                  <div>
                    <span>В рамках договора</span>
                    <strong>59%</strong>
                  </div>
                  <div className="scope-meter__bar">
                    <span />
                  </div>
                  <div>
                    <span>Новые работы</span>
                    <strong className="orange">41%</strong>
                  </div>
                </div>
                <button type="button" className="mini-doc">
                  <FilePlus2 />
                  Допсоглашение на 86 000 ₽
                  <ArrowRight />
                </button>
              </article>

              <article className="feature-card feature-card--proof">
                <span className="feature-tag">Приёмка без веры</span>
                <h3>Обещание требует доказательства</h3>
                <div className="proof-list">
                  <span>
                    <Check /> Исходник макета
                  </span>
                  <span>
                    <Check /> 6 адаптивных форматов
                  </span>
                  <span className="is-missing">
                    <X /> Гайд по использованию
                  </span>
                </div>
              </article>

              <article className="feature-card feature-card--history">
                <span className="feature-tag">Единая история</span>
                <h3>Кто, когда и на что согласился</h3>
                <div className="history-stack">
                  <div>
                    <span className="history-avatar">АК</span>
                    <p>
                      <strong>Анна приняла концепцию</strong>
                      <small>Сегодня, 14:32 · Версия 3</small>
                    </p>
                    <Fingerprint />
                  </div>
                  <div>
                    <span className="history-avatar history-avatar--orange">
                      МС
                    </span>
                    <p>
                      <strong>Михаил добавил результат</strong>
                      <small>Сегодня, 13:58 · 8 файлов</small>
                    </p>
                    <History />
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="integrations-section shell" id="integrations">
          <div className="integrations-copy">
            <p className="eyebrow">
              <span />
              Встраивается, а не переселяет
            </p>
            <h2>
              У вас уже слишком
              <br />
              много <em>сервисов.</em>
            </h2>
            <p>
              Поэтому «Договорились» не просит перевезти всю компанию. Он
              превращает договорённости в нормальные данные и отдаёт их туда,
              где вы уже работаете.
            </p>
            <a className="text-link text-link--dark" href="#beta">
              Обсудить свою связку <ArrowRight />
            </a>
          </div>
          <div className="integration-orbit" aria-label="Поддерживаемые интеграции">
            <div className="integration-center">
              <span className="logo__mark">
                <Check strokeWidth={3} />
              </span>
              <strong>Договорились</strong>
            </div>
            {integrations.map((item, index) => (
              <span
                className={`integration-chip integration-chip--${index + 1}`}
                key={item}
              >
                {item}
              </span>
            ))}
            <span className="orbit orbit--one" />
            <span className="orbit orbit--two" />
          </div>
        </section>

        <section className="comparison-section">
          <div className="shell">
            <div className="section-heading section-heading--center section-heading--light">
              <p className="eyebrow eyebrow--light">
                <span />
                До / после
              </p>
              <h2>
                Аккаунт больше не
                <br />
                <em>человек-переходник.</em>
              </h2>
            </div>
            <div className="comparison">
              <article className="comparison__before">
                <span>Как обычно</span>
                <h3>«Ребят, давайте синхроннёмся»</h3>
                <ul>
                  <li>
                    <Minus /> 11 чатов на один проект
                  </li>
                  <li>
                    <Minus /> Правки из голосовых руками
                  </li>
                  <li>
                    <Minus /> Бесплатная работа «ради отношений»
                  </li>
                  <li>
                    <Minus /> Аккаунт горит между двух огней
                  </li>
                </ul>
              </article>
              <div className="comparison__versus">VS</div>
              <article className="comparison__after">
                <span>С «Договорились»</span>
                <h3>«Вот результат. Вот рамки. Вот следующий шаг»</h3>
                <ul>
                  <li>
                    <Plus /> Одна версия реальности
                  </li>
                  <li>
                    <Plus /> Правки сразу становятся задачами
                  </li>
                  <li>
                    <Plus /> Новый объём сразу становится деньгами
                  </li>
                  <li>
                    <Plus /> Люди занимаются проектом, не пинг-понгом
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="faq-section shell">
          <div className="faq-intro">
            <p className="eyebrow">
              <span />
              Нормальные вопросы
            </p>
            <h2>
              А где
              <br />
              <em>подвох?</em>
            </h2>
            <p>
              Подвох в том, что придётся один раз действительно договориться.
              Дальше легче.
            </p>
          </div>
          <div className="faq-list">
            {faqs.map((item, index) => (
              <article
                className={openFaq === index ? 'is-open' : ''}
                key={item.q}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  aria-expanded={openFaq === index}
                >
                  <span>{item.q}</span>
                  <ChevronDown />
                </button>
                <div>
                  <p>{item.a}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="beta-section" id="beta">
          <div className="shell beta-section__grid">
            <div>
              <p className="eyebrow eyebrow--light">
                <span />
                Доступ в бету
              </p>
              <h2>
                Хватит быть
                <br />
                <em>переводчиком с клиентского.</em>
              </h2>
              <p>
                Покажите нам ваш типичный договор и самый страшный кейс. Мы
                покажем, как он будет жить в «Договорились».
              </p>
              <div className="beta-badges">
                <span>
                  <LockKeyhole /> Данные не идут в обучение
                </span>
                <span>
                  <UsersRound /> Первые 20 команд влияют на продукт
                </span>
              </div>
            </div>
            <LeadForm variant="dark" />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell site-footer__top">
          <Logo inverse />
          <p>
            Сервис, который помнит, о чём вы договорились.
            <br />
            Даже когда все остальные уже нет.
          </p>
          <a className="button button--outline" href="#/demo">
            Открыть демо <ArrowRight />
          </a>
        </div>
        <div className="shell site-footer__bottom">
          <span>© 2026 Договорились</span>
          <span>Продуктовая гипотеза · закрытая бета</span>
          <a href="#/">Наверх ↑</a>
        </div>
      </footer>
    </div>
  )
}

function ProjectSidebar() {
  const stages = [
    { name: 'Бриф и договор', status: 'done' },
    { name: 'Концепция', status: 'done' },
    { name: 'Дизайн-система', status: 'active' },
    { name: 'Адаптации', status: 'future' },
    { name: 'Передача исходников', status: 'future' },
  ]

  return (
    <aside className="project-sidebar">
      <div className="project-sidebar__title">
        <span>Проект</span>
        <strong>Айдентика ЖК «Север»</strong>
        <small>Договор № 18/26</small>
      </div>
      <nav aria-label="Этапы проекта">
        {stages.map((stage, index) => (
          <button
            className={`stage-item stage-item--${stage.status}`}
            type="button"
            key={stage.name}
          >
            <span>
              {stage.status === 'done' ? <Check /> : index + 1}
            </span>
            <p>
              <strong>{stage.name}</strong>
              <small>
                {stage.status === 'done'
                  ? 'Принято'
                  : stage.status === 'active'
                    ? 'На проверке'
                    : 'Впереди'}
              </small>
            </p>
          </button>
        ))}
      </nav>
      <div className="sidebar-contract">
        <ReceiptText />
        <p>
          <strong>Рамки этапа</strong>
          <span>2 итерации · 10 дней</span>
        </p>
        <ArrowRight />
      </div>
    </aside>
  )
}

function AppTopbar({
  role,
  onRoleChange,
}: {
  role: Role
  onRoleChange: (role: Role) => void
}) {
  return (
    <header className="app-topbar">
      <Logo />
      <div className="app-topbar__project">
        <span className="app-dot" />
        <p>
          <strong>ЖК «Север»</strong>
          <small>Этап 3 из 5 · На проверке</small>
        </p>
      </div>
      <RoleSwitch value={role} onChange={onRoleChange} compact />
      <a href="#/" className="exit-demo">
        На лендинг
        <ArrowRight />
      </a>
    </header>
  )
}

function ContractorWorkspace() {
  const [agreement, setAgreement] = useState(false)

  return (
    <div className="workspace">
      <div className="workspace-heading">
        <div>
          <p className="app-eyebrow">Сдача #03 · проверка заказчика</p>
          <h1>Дизайн-система</h1>
          <p>Результат отправлен 18 июня в 14:12. Ответ получен в 18:47.</p>
        </div>
        <span className="workspace-status">
          <Clock3 /> Нужен ваш ответ
        </span>
      </div>

      <div className="workspace-grid">
        <section className="app-card app-card--feedback">
          <div className="app-card__head">
            <div>
              <span>Правки заказчика</span>
              <strong>Итерация 2 из 2</strong>
            </div>
            <span className="time-chip">Сегодня, 18:47</span>
          </div>
          <blockquote>
            Вы вообще не то отправили. Мы эти правки с вами уже две недели
            докатываем. Сделайте логотип спокойнее, но чтобы он сильнее бросался
            в глаза. Цвета оставьте как согласовали, только поменяйте бирюзовый
            на синий. И ещё нужны пять баннеров к понедельнику — там делов на
            полчаса.
          </blockquote>
          <div className="author-line">
            <span>АК</span>
            <p>
              <strong>Анна Корнеева</strong>
              <small>Руководитель маркетинга, заказчик</small>
            </p>
          </div>
        </section>

        <section className="app-card app-card--analysis">
          <div className="app-card__head">
            <div>
              <span>Проверка «Договорились»</span>
              <strong>Найдено 3 точки решения</strong>
            </div>
            <Bot />
          </div>
          <div className="analysis-list">
            <article className="analysis-item analysis-item--red">
              <span>
                <Split />
              </span>
              <div>
                <strong>Противоречие внутри запроса</strong>
                <p>
                  «Спокойнее» и «сильнее бросался в глаза» — разные направления.
                  Заказчику предложено выбрать приоритет.
                </p>
                <button type="button">Открыть сравнение</button>
              </div>
            </article>
            <article className="analysis-item analysis-item--orange">
              <span>
                <RefreshCw />
              </span>
              <div>
                <strong>Изменение утверждённого решения</strong>
                <p>
                  Бирюзовый цвет #087F78 принят 14 июня. Замена на синий —
                  пересмотр согласованной концепции.
                </p>
                <button type="button">Показать решение от 14 июня</button>
              </div>
            </article>
            <article className="analysis-item analysis-item--teal">
              <span>
                <CircleDollarSign />
              </span>
              <div>
                <strong>Новые работы вне договора</strong>
                <p>
                  Пять баннеров не входят в Приложение № 1. Рассчитана стоимость
                  и новый срок.
                </p>
                <button type="button" onClick={() => setAgreement(true)}>
                  Открыть допсоглашение
                </button>
              </div>
            </article>
          </div>
        </section>

        <section className="app-card app-card--decision">
          <div className="decision-copy">
            <span className="feature-tag">Ваш следующий шаг</span>
            <h2>Ответьте один раз. Спорить по каждому пункту не нужно.</h2>
            <p>
              Система сама отправит вопросы по противоречиям и отделит
              договорные правки от дополнительных работ.
            </p>
          </div>
          <div className="decision-actions">
            <button className="button button--orange" type="button">
              Принять правки в рамках
              <CheckCircle2 />
            </button>
            <button
              className="button button--app-secondary"
              type="button"
              onClick={() => setAgreement(true)}
            >
              Отправить допсоглашение
              <FilePlus2 />
            </button>
          </div>
        </section>
      </div>

      {agreement && (
        <div className="drawer-backdrop" role="presentation">
          <aside
            className="agreement-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Дополнительное соглашение"
          >
            <button
              className="drawer-close"
              type="button"
              aria-label="Закрыть"
              onClick={() => setAgreement(false)}
            >
              <X />
            </button>
            <div className="drawer-icon">
              <FilePlus2 />
            </div>
            <p className="app-eyebrow">Собрано автоматически</p>
            <h2>Допсоглашение № 2</h2>
            <p className="drawer-lead">
              Пять рекламных баннеров на основе утверждённой дизайн-системы.
            </p>
            <div className="agreement-price">
              <span>Стоимость</span>
              <strong>86 000 ₽</strong>
            </div>
            <div className="agreement-row">
              <span>Новый срок этапа</span>
              <strong>+4 рабочих дня</strong>
            </div>
            <div className="agreement-row">
              <span>Количество форматов</span>
              <strong>5 шт.</strong>
            </div>
            <div className="agreement-note">
              <ShieldCheck />
              <p>
                Заказчик сначала подписывает и подтверждает бюджет. Вы
                соглашаетесь после этого.
              </p>
            </div>
            <button className="button button--orange button--full" type="button">
              Отправить заказчику <ArrowRight />
            </button>
            <button
              className="drawer-text-button"
              type="button"
              onClick={() => setAgreement(false)}
            >
              Вернуться к правкам
            </button>
          </aside>
        </div>
      )}
    </div>
  )
}

function CustomerWorkspace() {
  const initialFeedback =
    'Вы вообще не то отправили. Сделайте логотип спокойнее, но чтобы сильнее бросался в глаза. Бирюзовый оставьте, только замените его на синий. И к понедельнику нужны ещё пять баннеров — там делов на полчаса.'
  const cleanFeedback =
    '1. По характеру логотипа прошу предложить два направления: более сдержанное и более акцентное — для выбора приоритета.\n2. Рассмотреть замену утверждённого бирюзового на синий как отдельное изменение концепции.\n3. Рассчитать стоимость и срок пяти дополнительных баннеров.'
  const [feedback, setFeedback] = useState(initialFeedback)
  const [checked, setChecked] = useState(true)
  const [sent, setSent] = useState(false)

  function runCheck() {
    setChecked(true)
    setSent(false)
  }

  function rewrite() {
    setFeedback(cleanFeedback)
    setChecked(false)
  }

  return (
    <div className="workspace">
      <div className="workspace-heading">
        <div>
          <p className="app-eyebrow">Этап 3 · ждёт вашей проверки</p>
          <h1>Примите дизайн-систему</h1>
          <p>Подрядчик сдал результат 18 июня в 14:12. Осталось 2 дня.</p>
        </div>
        <span className="workspace-status workspace-status--teal">
          <Gauge /> 2 дня на приёмку
        </span>
      </div>

      <div className="customer-grid">
        <section className="app-card delivery-card">
          <div className="app-card__head">
            <div>
              <span>Результат подрядчика</span>
              <strong>Сдача #03 · версия 4</strong>
            </div>
            <span className="status-chip status-chip--green">
              <CheckCircle2 /> Комплект полный
            </span>
          </div>
          <div className="delivery-preview">
            <div className="delivery-preview__art">
              <span className="fake-logo">СЕВЕР</span>
              <i />
              <i />
              <i />
            </div>
            <div>
              <strong>brand_system_v4.fig</strong>
              <span>48,2 МБ · Figma</span>
            </div>
            <button type="button" aria-label="Открыть файл">
              <ArrowRight />
            </button>
          </div>
          <div className="deliverables">
            <span>
              <Check /> Логотип и версии
            </span>
            <span>
              <Check /> Цветовая система
            </span>
            <span>
              <Check /> Типографика
            </span>
            <span>
              <Check /> UI-компоненты
            </span>
          </div>
        </section>

        <section className="app-card feedback-composer">
          <div className="app-card__head">
            <div>
              <span>Ваше решение</span>
              <strong>Вернуть правки</strong>
            </div>
            <span className="iteration-chip">Итерация 2 из 2</span>
          </div>
          <div className="feedback-kinds">
            <button type="button" className="is-active">
              Визуальное решение
            </button>
            <button type="button">Комплектность</button>
            <button type="button">Техническая ошибка</button>
          </div>
          <label className="feedback-field">
            <span>Опишите, что нужно изменить</span>
            <textarea
              value={feedback}
              onChange={(event) => {
                setFeedback(event.target.value)
                setChecked(false)
                setSent(false)
              }}
              rows={7}
            />
            <small>{feedback.length} / 1 500</small>
          </label>
          <div className="composer-actions">
            <button
              className="button button--app-secondary"
              type="button"
              onClick={runCheck}
            >
              <WandSparkles /> Проверить по договору
            </button>
            <button
              className="button button--orange"
              type="button"
              onClick={() => setSent(true)}
            >
              Отправить подрядчику <ArrowRight />
            </button>
          </div>
          {sent && (
            <p className="sent-note" role="status">
              <CheckCircle2 /> Решение зафиксировано. Подрядчик увидит только
              структурированные действия.
            </p>
          )}
        </section>

        {checked && (
          <section className="app-card check-result" aria-live="polite">
            <div className="check-result__head">
              <span>
                <Bot /> «Договорились» проверил правки
              </span>
              <strong>Нужно решить 3 вопроса</strong>
            </div>
            <div className="check-result__items">
              <div>
                <span className="result-number">1</span>
                <p>
                  <strong>Что важнее: спокойнее или заметнее?</strong>
                  <small>
                    Сейчас эти требования тянут дизайн в разные стороны.
                  </small>
                </p>
              </div>
              <div>
                <span className="result-number">2</span>
                <p>
                  <strong>Бирюзовый уже утверждён 14 июня</strong>
                  <small>
                    Заменить можно. Это изменение принятой концепции.
                  </small>
                </p>
              </div>
              <div>
                <span className="result-number">3</span>
                <p>
                  <strong>Пять баннеров не входят в договор</strong>
                  <small>
                    Подрядчик получит запрос на расчёт цены и срока.
                  </small>
                </p>
              </div>
            </div>
            <button type="button" className="rewrite-button" onClick={rewrite}>
              <Sparkles /> Переписать правки без лишнего жара
            </button>
          </section>
        )}
      </div>
    </div>
  )
}

function DemoPage() {
  const [role, setRole] = useState<Role>('contractor')

  return (
    <div className="app-shell">
      <AppTopbar role={role} onRoleChange={setRole} />
      <div className="app-body">
        <ProjectSidebar />
        <main className="app-main">
          <div className="no-chat-banner">
            <MessageCircleOff />
            <span>
              Чата нет. Всё, что здесь происходит, меняет статус проекта.
            </span>
          </div>
          {role === 'contractor' ? (
            <ContractorWorkspace />
          ) : (
            <CustomerWorkspace />
          )}
        </main>
      </div>
    </div>
  )
}

function useHashRoute() {
  const getRoute = () => window.location.hash.replace('#', '') || '/'
  const [route, setRoute] = useState(getRoute)

  useEffect(() => {
    const handleHashChange = () => setRoute(getRoute())
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  return route
}

export default function App() {
  const route = useHashRoute()
  const page = useMemo(
    () => (route.startsWith('/demo') ? <DemoPage /> : <LandingPage />),
    [route],
  )

  return page
}
