"use client";

import { useEffect, useRef, useState } from "react";
import {
  Button,
  Collapse,
  ConfigProvider,
  Form,
  Input,
  Modal,
  Select,
  Typography,
  notification,
} from "antd";
import {
  ArrowDownOutlined,
  ArrowRightOutlined,
  AuditOutlined,
  BarcodeOutlined,
  CheckCircleFilled,
  FileTextOutlined,
  FundOutlined,
  GiftOutlined,
  LineChartOutlined,
  MedicineBoxOutlined,
  PhoneOutlined,
  RobotOutlined,
  SafetyCertificateOutlined,
  ShopOutlined,
  TeamOutlined,
  WalletOutlined,
  WhatsAppOutlined,
} from "@ant-design/icons";
import { trackEvent } from "@/lib/analytics";
import { Language, translations } from "./translations";

const WHATSAPP_COMMUNITY = "https://chat.whatsapp.com/K7Xr8Q0klk97TW1l4bOzto";
const HELPLINE_DISPLAY = "01884557649";
const HELPLINE_LINK = "https://wa.me/8801884557649";
const { Paragraph, Title } = Typography;

type Copy = (typeof translations)["bn"];
type FormValues = {
  name: string;
  businessName: string;
  businessType: string;
  phone: string;
  painPoint: string;
};
type TrendRange = "7" | "30";

const businessCategoryIds = [
  "grocery",
  "pharmacy",
  "wholesale",
  "hardware",
  "fashion",
  "agro-auto",
  "other",
] as const;
const businessIcons = [
  <ShopOutlined />,
  <MedicineBoxOutlined />,
  <TeamOutlined />,
  <FundOutlined />,
  <BarcodeOutlined />,
  <WalletOutlined />,
];
const featureIcons = [
  <AuditOutlined />,
  <WalletOutlined />,
  <BarcodeOutlined />,
  <FileTextOutlined />,
  <LineChartOutlined />,
  <RobotOutlined />,
];
const benefitIcons = [
  <AuditOutlined />,
  <WalletOutlined />,
  <BarcodeOutlined />,
  <LineChartOutlined />,
];

function Logo() {
  return (
    <a className="wordmark" href="#" aria-label="Finora home">
      <span className="brand-mark">F</span>
      <span>
        finora<span className="wordmark-bn">. ফিনোরা</span>
      </span>
    </a>
  );
}

function DashboardPreview({ copy }: { copy: Copy["dashboard"] }) {
  const [range, setRange] = useState<TrendRange>("7");
  const [hovered, setHovered] = useState<number | null>(null);
  const actual =
    range === "7" ? [31, 44, 38, 63, 54, 72, 81] : [28, 43, 35, 67, 55, 74, 83];
  const forecast =
    range === "7"
      ? [74, 68, 87, 79, 94, 88, 104]
      : [76, 69, 90, 81, 99, 91, 108];
  const width = 600;
  const height = 220;
  const x = (index: number) => 16 + (index * 568) / 6;
  const y = (value: number) => 192 - value * 1.48;
  const actualPoints = actual
    .map((value, index) => `${x(index)},${y(value)}`)
    .join(" ");
  const forecastPoints = forecast
    .map((value, index) => `${x(index)},${y(value)}`)
    .join(" ");
  const fillPoints = `${actualPoints} ${width - 16},192 16,192`;

  return (
    <div
      className="dashboard-wrap"
      aria-label="Finora analytics dashboard preview">
      <div className="dashboard-window">
        <div className="dashboard-topbar">
          <div className="dashboard-brand">
            <span className="brand-mark brand-mark-small">F</span>
            <span>Finora</span>
          </div>
          <div className="dashboard-store">
            <span className="store-avatar">S</span>
            <span>{copy.store}</span>
            <span className="chevron-down">⌄</span>
          </div>
        </div>
        <div className="dashboard-content">
          <div className="dashboard-heading">
            <div>
              <span className="eyebrow">{copy.overview}</span>
              <h2>
                {copy.greeting} <span aria-hidden="true">☀</span>
              </h2>
              <p>{copy.status}</p>
            </div>
            <span className="date-chip">
              {copy.date} <span aria-hidden="true">⌄</span>
            </span>
          </div>
          <div className="metric-grid">
            <div className="metric-card">
              <div className="metric-label">
                <span>{copy.sales}</span>
                <span className="metric-icon green">
                  <WalletOutlined />
                </span>
              </div>
              <strong>৳48,250</strong>
              <span className="metric-change">
                <span>↗ 12.8%</span> {copy.versus}
              </span>
            </div>
            <div className="metric-card">
              <div className="metric-label">
                <span>{copy.cashIn}</span>
                <span className="metric-icon teal">
                  <ArrowDownOutlined />
                </span>
              </div>
              <strong>৳36,800</strong>
              <span className="metric-change">
                <span>↗ 8.2%</span> {copy.thisWeek}
              </span>
            </div>
            <div className="metric-card">
              <div className="metric-label">
                <span>{copy.dues}</span>
                <span className="metric-icon orange">
                  <AuditOutlined />
                </span>
              </div>
              <strong>৳1,24,500</strong>
              <span className="metric-alert">{copy.followups}</span>
            </div>
          </div>
          <div className="dashboard-lower">
            <div className="chart-card">
              <div className="chart-heading">
                <div>
                  <h3>{copy.forecast}</h3>
                  <span>
                    {copy.actual} · {copy.projected}
                  </span>
                </div>
                <div className="range-toggle" aria-label="Choose chart range">
                  {(["7", "30"] as const).map((value) => (
                    <button
                      type="button"
                      key={value}
                      className={range === value ? "active" : ""}
                      onClick={() => setRange(value)}
                      aria-pressed={range === value}>
                      {value === "7" ? copy.days7 : copy.days30}
                    </button>
                  ))}
                </div>
              </div>
              <div className="chart-legend">
                <span>
                  <i className="legend-dot actual-dot" /> {copy.actual}
                </span>
                <span>
                  <i className="legend-dot forecast-dot" /> {copy.projected}
                </span>
              </div>
              <div className="cash-chart" onMouseLeave={() => setHovered(null)}>
                {hovered !== null && (
                  <div
                    className="chart-tooltip"
                    style={{
                      left: `${(x(hovered) / width) * 100}%`,
                      top: `${(y(actual[hovered]) / height) * 100}%`,
                    }}>
                    <span>{copy.days[hovered]}</span>
                    <strong>৳{actual[hovered]}k</strong>
                    <small>
                      {copy.projected} ৳{forecast[hovered]}k
                    </small>
                  </div>
                )}
                <svg
                  viewBox={`0 0 ${width} ${height}`}
                  role="img"
                  aria-label={copy.cashChartLabel}>
                  <defs>
                    <linearGradient id="cash-area" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor="#138568" stopOpacity=".18" />
                      <stop offset="100%" stopColor="#138568" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  {[42, 92, 142, 192].map((line) => (
                    <line
                      key={line}
                      x1="12"
                      x2="588"
                      y1={line}
                      y2={line}
                      className="chart-gridline"
                    />
                  ))}
                  <polygon points={fillPoints} fill="url(#cash-area)" />
                  <polyline
                    points={forecastPoints}
                    className="chart-forecast"
                  />
                  <polyline points={actualPoints} className="chart-actual" />
                  {actual.map((value, index) => (
                    <g
                      key={`${range}-${index}`}
                      onMouseEnter={() => setHovered(index)}>
                      <circle
                        cx={x(index)}
                        cy={y(value)}
                        r="13"
                        fill="transparent"
                      />
                      <circle
                        cx={x(index)}
                        cy={y(value)}
                        r={hovered === index ? "5.5" : "4"}
                        className="chart-dot"
                      />
                    </g>
                  ))}
                  {copy.days.map((label, index) => (
                    <text
                      key={label}
                      x={x(index)}
                      y="216"
                      textAnchor="middle"
                      className="chart-label">
                      {label}
                    </text>
                  ))}
                </svg>
              </div>
            </div>
            <div className="due-card">
              <div className="due-card-heading">
                <h3>{copy.dueRadar}</h3>
                <span>
                  {copy.viewAll} <ArrowRightOutlined />
                </span>
              </div>
              <div className="due-amount">
                ৳1,24,500 <span>{copy.totalDue}</span>
              </div>
              <div className="due-progress">
                <span />
              </div>
              <div className="due-breakdown">
                <span>
                  <i className="due-dot overdue-dot" /> {copy.overdue}
                </span>
                <strong>৳42,500</strong>
              </div>
              <div className="due-breakdown">
                <span>
                  <i className="due-dot upcoming-dot" /> {copy.weekDue}
                </span>
                <strong>৳82,000</strong>
              </div>
              <div className="ai-note">
                <span className="ai-note-icon">
                  <RobotOutlined />
                </span>
                <span>
                  <b>{copy.insight}</b>
                  <br />
                  {copy.cashGap}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="float-note float-note-sales">
        <span className="float-icon">↗</span>
        <span>
          <b>{copy.sales}</b>
          <small>12.8% {copy.thisWeek}</small>
        </span>
      </div>
      <div className="float-note float-note-ai">
        <span className="float-ai-icon">
          <RobotOutlined />
        </span>
        <span>
          <b>{copy.projected}</b>
          <small>{copy.forecast}</small>
        </span>
      </div>
    </div>
  );
}

function ValueWidgets({ copy }: { copy: Copy["value"] }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [range, setRange] = useState<TrendRange>("7");
  const incoming =
    range === "7" ? [38, 48, 41, 66, 59, 76, 86] : [32, 46, 40, 61, 58, 74, 89];
  const outgoing =
    range === "7" ? [26, 34, 30, 43, 36, 48, 44] : [30, 36, 28, 48, 39, 45, 50];
  const x = (index: number) => 12 + index * 75;
  const y = (value: number) => 105 - value;
  const inPoints = incoming
    .map((value, index) => `${x(index)},${y(value)}`)
    .join(" ");
  const outPoints = outgoing
    .map((value, index) => `${x(index)},${y(value)}`)
    .join(" ");

  return (
    <div className="value-visuals">
      <div className="value-widget cashflow-widget">
        <div className="widget-heading">
          <div>
            <span className="widget-icon">
              <LineChartOutlined />
            </span>
            <h3>{copy.cashflow}</h3>
          </div>
          <div className="range-toggle">
            <button
              type="button"
              className={range === "7" ? "active" : ""}
              onClick={() => setRange("7")}
              aria-pressed={range === "7"}>
              7d
            </button>
            <button
              type="button"
              className={range === "30" ? "active" : ""}
              onClick={() => setRange("30")}
              aria-pressed={range === "30"}>
              30d
            </button>
          </div>
        </div>
        <div className="widget-total">
          ৳2,48,600 <span>+8.4%</span>
        </div>
        <div
          className="cash-chart value-chart"
          onMouseLeave={() => setHovered(null)}>
          {hovered !== null && (
            <div
              className="chart-tooltip"
              style={{
                left: `${(x(hovered) / 462) * 100}%`,
                top: `${(y(incoming[hovered]) / 125) * 100}%`,
              }}>
              <strong>৳{incoming[hovered]}k</strong>
              <small>
                {copy.incoming} · ৳{outgoing[hovered]}k {copy.outgoing}
              </small>
            </div>
          )}
          <svg
            viewBox="0 0 462 130"
            role="img"
            aria-label={`${copy.cashflow}: ${copy.incoming} and ${copy.outgoing}`}>
            {[25, 55, 85, 115].map((line) => (
              <line
                key={line}
                x1="8"
                x2="454"
                y1={line}
                y2={line}
                className="chart-gridline"
              />
            ))}
            <polyline points={inPoints} className="chart-actual" />
            <polyline points={outPoints} className="chart-forecast" />
            {incoming.map((value, index) => (
              <g
                key={`${range}-${index}`}
                onMouseEnter={() => setHovered(index)}>
                <circle cx={x(index)} cy={y(value)} r="12" fill="transparent" />
                <circle
                  cx={x(index)}
                  cy={y(value)}
                  r={hovered === index ? "5" : "3.5"}
                  className="chart-dot"
                />
              </g>
            ))}
            {copy.chartDays.map((label, index) => (
              <text
                key={label}
                x={x(index)}
                y="128"
                textAnchor="middle"
                className="chart-label">
                {label}
              </text>
            ))}
          </svg>
        </div>
        <div className="widget-legend">
          <span>
            <i className="legend-dot actual-dot" /> {copy.incoming}
          </span>
          <span>
            <i className="legend-dot forecast-dot" /> {copy.outgoing}
          </span>
        </div>
      </div>
      <div className="value-widget dues-widget">
        <div className="widget-heading">
          <div>
            <span className="widget-icon amber">
              <AuditOutlined />
            </span>
            <h3>{copy.radar}</h3>
          </div>
          <span className="live-tag">
            <i /> {copy.pending}
          </span>
        </div>
        <div className="dues-widget-main">
          <div
            className="due-donut"
            role="img"
            aria-label={`${copy.collected}: 68%, ${copy.pending}: 32%`}>
            <div>
              <strong>68%</strong>
              <small>{copy.collected}</small>
            </div>
          </div>
          <div className="dues-legend">
            <span>
              <i className="actual-dot" />
              {copy.collected}
              <b>৳2,64,000</b>
            </span>
            <span>
              <i className="overdue-dot" />
              {copy.pending}
              <b>৳1,24,500</b>
            </span>
          </div>
        </div>
        <div className="supplier-block">
          <h4>{copy.supplier}</h4>
          <div>
            <span>{copy.supplier1}</span>
            <b>৳42,800</b>
          </div>
          <div>
            <span>{copy.supplier2}</span>
            <b>৳28,400</b>
          </div>
        </div>
        <div className="widget-insight">
          <RobotOutlined />
          <span>
            <b>{copy.insight}</b> {copy.insightCopy}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Landing() {
  const [language, setLanguage] = useState<Language>("bn");
  const [form] = Form.useForm<FormValues>();
  const [loading, setLoading] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [api, contextHolder] = notification.useNotification();
  const analyticsStarted = useRef(false);
  const formStarted = useRef(false);
  const t = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    if (analyticsStarted.current) return;
    analyticsStarted.current = true;
    trackEvent("page_view", { page: "finora_landing" });
    trackEvent("session_start", { page: "finora_landing" });
  }, [language]);

  const handleLanguageSwitch = () => {
    const nextLanguage = language === "bn" ? "en" : "bn";
    trackEvent("language_switch", { from: language, to: nextLanguage });
    setLanguage(nextLanguage);
  };

  const handleWhatsAppClick = (placement: string) => {
    trackEvent("whatsapp_community_click", { placement });
  };

  const handleVideoPlay = () => {
    setVideoError(false);
    trackEvent("video_play", {
      video: "product_overview",
      source: "local_mp4",
    });
  };

  const handleVideoError = () => {
    setVideoError(true);
    trackEvent("video_error", {
      video: "product_overview",
      source: "local_mp4",
    });
  };

  const handleVideoEnded = () => {
    trackEvent("video_complete", {
      video: "product_overview",
      source: "local_mp4",
    });
  };

  const handleFormFocus = () => {
    if (formStarted.current) return;
    formStarted.current = true;
    trackEvent("lead_form_started", { placement: "early_access_form" });
  };

  const onFinish = async (values: FormValues) => {
    setLoading(true);
    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (!response.ok || !data.ok)
        throw new Error(data.message || "Something went wrong.");
      trackEvent("lead_form_submitted", {
        business_type: values.businessType,
        pain_point: values.painPoint,
      });
      form.resetFields();
      formStarted.current = false;
      setSuccessOpen(true);
    } catch (error) {
      api.error({
        message:
          language === "bn" ? "তথ্য জমা হয়নি" : "Could not save your details",
        description:
          error instanceof Error
            ? error.message
            : language === "bn"
              ? "কিছুক্ষণ পর আবার চেষ্টা করুন।"
              : "Please try again in a moment.",
        placement: "topRight",
      });
    } finally {
      setLoading(false);
    }
  };

  const businessOptions = businessCategoryIds.map((id, index) => ({
    value: id,
    label:
      id === "other"
        ? language === "bn"
          ? "অন্যান্য"
          : "Other"
        : t.businesses.cards[index].title,
  }));
  const painPointValues = [
    "customer_dues",
    "supplier_ledger",
    "stock_barcode",
    "cash_flow",
    "billing",
    "other",
  ];
  const painPointOptions = t.signup.painPoints.map((label, index) => ({
    value: painPointValues[index],
    label,
  }));

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#11765c",
          colorInfo: "#11765c",
          colorSuccess: "#1d9a71",
          colorTextBase: "#172a25",
          colorBgLayout: "#f7f9f7",
          borderRadius: 10,
          fontFamily: "var(--font-en), var(--font-bn), system-ui, sans-serif",
          fontSize: 14,
        },
        components: {
          Button: { fontWeight: 600, controlHeightLG: 48 },
          Input: { controlHeight: 44 },
          Select: { controlHeight: 44 },
        },
      }}>
      {contextHolder}
      <header className="site-header">
        <div className="site-nav page-shell">
          <Logo />
          <nav
            className="main-nav"
            aria-label={
              language === "bn" ? "প্রধান নেভিগেশন" : "Main navigation"
            }>
            <a href="#features">{t.nav.product}</a>
            <a href="#businesses">{t.nav.businesses}</a>
            <a href="#how-it-works">{t.nav.how}</a>
          </nav>
          <div className="nav-actions">
            <button
              type="button"
              className="language-toggle"
              onClick={handleLanguageSwitch}
              aria-label={`Switch language to ${t.nav.language}`}>
              <span className={language === "bn" ? "selected" : ""}>বাংলা</span>
              <i />
              <span className={language === "en" ? "selected" : ""}>
                English
              </span>
            </button>
            <Button type="primary" href="#early-access" className="nav-cta">
              <span className="nav-full-label">{t.nav.access}</span>
              <span className="nav-short-label">{t.nav.accessShort}</span>{" "}
              <ArrowRightOutlined />
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="promo-section" id="promo-video">
          <div className="page-shell promo-layout">
            <div className="promo-player-column">
              <div className="promo-video-frame">
                <video
                  className="promo-video-player"
                  controls
                  playsInline
                  preload="metadata"
                  aria-label={t.video.title}
                  onPlay={handleVideoPlay}
                  onError={handleVideoError}
                  onEnded={handleVideoEnded}>
                  <source src="/api/promo-video" type="video/mp4" />
                </video>
                {videoError && (
                  <p className="video-error-message" role="alert">
                    {t.video.fallback}
                  </p>
                )}
              </div>
              <div className="promo-video-caption">
                <span className="promo-live-dot" /> {t.video.kicker}
                <span className="caption-divider">·</span>
                {t.video.inlineLabel}
              </div>
            </div>
            <div className="promo-copy">
              <span className="section-kicker">
                <span className="promo-spark">✦</span> {t.video.kicker}
              </span>
              <h2>{t.video.title}</h2>
              <p>{t.video.description}</p>
              <div className="promo-actions">
                <Button type="primary" size="large" href="#early-access">
                  {t.hero.primary} <ArrowRightOutlined />
                </Button>
                <a
                  className="promo-whatsapp"
                  href={WHATSAPP_COMMUNITY}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleWhatsAppClick("promo_video")}>
                  <WhatsAppOutlined /> {t.hero.secondary}
                </a>
              </div>
              <div className="promo-proof">
                <CheckCircleFilled />{" "}
                {language === "bn"
                  ? "৩ মাস ফ্রি, আনলিমিটেড ব্যবহার"
                  : "3 months free, unlimited access"}
              </div>
            </div>
          </div>
        </section>

        <section className="hero-section">
          <div className="hero-glow" aria-hidden="true" />
          <div className="page-shell hero-layout">
            <div className="hero-copy">
              <div className="eyebrow-pill">
                <span className="eyebrow-spark">✦</span> {t.hero.eyebrow}
              </div>
              <h1>
                {t.hero.line1}
                <br />
                <span>{t.hero.line2}</span>
              </h1>
              <p className="hero-description">{t.hero.description}</p>
              <div className="hero-actions">
                <Button type="primary" size="large" href="#early-access">
                  {t.hero.primary} <ArrowRightOutlined />
                </Button>
                <a
                  className="text-link whatsapp-hero"
                  href={WHATSAPP_COMMUNITY}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleWhatsAppClick("hero")}>
                  <WhatsAppOutlined /> {t.hero.secondary}
                </a>
              </div>
              <div className="hero-proof">
                <div className="proof-avatars" aria-hidden="true">
                  <span>R</span>
                  <span>S</span>
                  <span>A</span>
                  <span>+</span>
                </div>
                <p>
                  <strong>{t.hero.proof}</strong>
                  <br />
                  {t.hero.proofDetail}
                </p>
              </div>
            </div>
            <div className="hero-preview">
              <DashboardPreview copy={t.dashboard} />
            </div>
          </div>
          <div className="page-shell hero-footnote">
            <span>
              <CheckCircleFilled /> {t.hero.trust1}
            </span>
            <span>
              <CheckCircleFilled /> {t.hero.trust2}
            </span>
            <span>
              <CheckCircleFilled /> {t.hero.trust3}
            </span>
          </div>
        </section>

        <section className="signup-section section-pad" id="early-access">
          <div className="page-shell signup-layout">
            <div className="signup-copy">
              <span className="section-kicker">{t.signup.kicker}</span>
              <h2>
                {t.signup.title1}
                <br />
                <span>{t.signup.title2}</span>
              </h2>
              <p>{t.signup.description}</p>
              <div className="signup-assurance">
                <SafetyCertificateOutlined />
                <span>
                  <b>{t.signup.privacyTitle}</b>
                  <br />
                  {t.signup.privacy}
                </span>
              </div>
              <div className="founding-benefits">
                <h3>
                  <GiftOutlined /> {t.signup.offerTitle}
                </h3>
                {t.signup.offerBenefits.map((benefit) => (
                  <span key={benefit}>
                    <CheckCircleFilled /> {benefit}
                  </span>
                ))}
              </div>
              <div className="signup-community">
                <WhatsAppOutlined />
                <span>{t.signup.whatsappTitle}</span>
              </div>
              <p className="community-description">
                {t.signup.whatsappDescription}
              </p>
              <a
                className="community-cta"
                href={WHATSAPP_COMMUNITY}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleWhatsAppClick("early_access_panel")}>
                <WhatsAppOutlined /> {t.signup.whatsappButton}{" "}
                <ArrowRightOutlined />
              </a>
            </div>
            <div className="signup-card">
              <div className="signup-card-heading">
                <span className="signup-gift">
                  <GiftOutlined />
                </span>
                <div>
                  <h3>{t.signup.formTitle}</h3>
                  <p>{t.signup.formSubtitle}</p>
                </div>
              </div>
              <div onFocusCapture={handleFormFocus}>
                <Form
                  form={form}
                  layout="vertical"
                  requiredMark={false}
                  onFinish={onFinish}
                  disabled={loading}>
                  <Form.Item
                    name="name"
                    label={t.signup.name}
                    rules={[
                      {
                        required: true,
                        whitespace: true,
                        message: t.signup.required,
                      },
                    ]}>
                    <Input
                      placeholder={t.signup.namePlaceholder}
                      autoComplete="name"
                    />
                  </Form.Item>
                  <Form.Item
                    name="businessName"
                    label={t.signup.businessName}
                    rules={[
                      {
                        required: true,
                        whitespace: true,
                        message: t.signup.required,
                      },
                    ]}>
                    <Input
                      placeholder={t.signup.businessPlaceholder}
                      autoComplete="organization"
                    />
                  </Form.Item>
                  <Form.Item
                    name="businessType"
                    label={t.signup.category}
                    rules={[
                      { required: true, message: t.signup.categoryError },
                    ]}>
                    <Select
                      placeholder={t.signup.categoryPlaceholder}
                      options={businessOptions}
                    />
                  </Form.Item>
                  <Form.Item
                    name="phone"
                    label={t.signup.phone}
                    rules={[
                      {
                        required: true,
                        whitespace: true,
                        message: t.signup.required,
                      },
                      {
                        pattern: /^(?:\+?88)?01[3-9]\d{8}$/,
                        message: t.signup.phoneError,
                      },
                    ]}>
                    <Input
                      placeholder={t.signup.phonePlaceholder}
                      inputMode="tel"
                      autoComplete="tel"
                      prefix={<PhoneOutlined />}
                    />
                  </Form.Item>
                  <Form.Item
                    name="painPoint"
                    label={t.signup.pain}
                    rules={[{ required: true, message: t.signup.painError }]}>
                    <Select
                      placeholder={t.signup.painPlaceholder}
                      options={painPointOptions}
                    />
                  </Form.Item>
                  <Button
                    type="primary"
                    htmlType="submit"
                    size="large"
                    block
                    loading={loading}>
                    {t.signup.submit} <ArrowRightOutlined />
                  </Button>
                </Form>
              </div>
            </div>
          </div>
        </section>

        <section className="business-section section-pad" id="businesses">
          <div className="page-shell">
            <div className="section-heading centered-heading">
              <span className="section-kicker">{t.businesses.kicker}</span>
              <h2>{t.businesses.title}</h2>
              <p>{t.businesses.description}</p>
            </div>
            <div className="business-grid">
              {t.businesses.cards.map((business, index) => (
                <article className="business-card" key={business.title}>
                  <div
                    className={`usecase-icon ${["mint", "blue", "lilac", "amber", "mint", "blue"][index]}`}>
                    {businessIcons[index]}
                  </div>
                  <span className="usecase-label">{business.tag}</span>
                  <h3>{business.title}</h3>
                  <p>{business.detail}</p>
                  <a href="#early-access">
                    {language === "bn"
                      ? "আপনার ব্যবসার জন্য দেখুন"
                      : "Explore for your business"}{" "}
                    <ArrowRightOutlined />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="value-section section-pad" id="value">
          <div className="page-shell">
            <div className="section-heading">
              <span className="section-kicker">{t.value.kicker}</span>
              <h2>{t.value.title}</h2>
              <p>{t.value.description}</p>
            </div>
            <div className="value-layout">
              <div className="benefit-grid">
                {t.value.cards.map((item, index) => (
                  <article className="benefit-card" key={item.title}>
                    <span className={`benefit-icon benefit-${index}`}>
                      {benefitIcons[index]}
                    </span>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </article>
                ))}
              </div>
              <ValueWidgets copy={t.value} />
            </div>
          </div>
        </section>

        <section className="features-section section-pad" id="features">
          <div className="page-shell feature-layout">
            <div className="feature-intro">
              <span className="section-kicker">{t.features.kicker}</span>
              <h2>{t.features.title}</h2>
              <p>{t.features.description}</p>
              <a className="text-link green-link" href="#early-access">
                {t.hero.primary} <ArrowRightOutlined />
              </a>
            </div>
            <div className="feature-list">
              {t.features.items.map((item, index) => (
                <article className="feature-row" key={item.title}>
                  <span className={`feature-icon feature-color-${index}`}>
                    {featureIcons[index]}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                  <span className="feature-number">0{index + 1}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="how-section section-pad" id="how-it-works">
          <div className="page-shell">
            <div className="section-heading centered-heading">
              <span className="section-kicker">{t.workflow.kicker}</span>
              <h2>{t.workflow.title}</h2>
            </div>
            <div className="steps-grid">
              {t.workflow.steps.map((step, index) => (
                <article className="step-card" key={step.title}>
                  <span className="step-number">0{index + 1}</span>
                  <span className="step-icon">
                    {
                      [
                        <FileTextOutlined />,
                        <AuditOutlined />,
                        <LineChartOutlined />,
                      ][index]
                    }
                  </span>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                  {index < 2 && <span className="step-connector" />}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="page-shell faq-layout">
            <div>
              <span className="section-kicker">{t.faq.kicker}</span>
              <h2>
                {t.faq.title1}
                <br />
                <span>{t.faq.title2}</span>
              </h2>
              <a
                className="text-link green-link"
                href={HELPLINE_LINK}
                target="_blank"
                rel="noopener noreferrer">
                {t.faq.contact} <ArrowRightOutlined />
              </a>
            </div>
            <Collapse
              accordion
              items={t.faq.questions.map((item, index) => ({
                key: `${index + 1}`,
                label: item.question,
                children: item.answer,
              }))}
              bordered={false}
              expandIconPosition="end"
              className="faq-collapse"
            />
          </div>
        </section>

        <section className="closing-section">
          <div className="page-shell closing-content">
            <span className="closing-star">✳</span>
            <h2>
              {t.hero.line1}
              <br />
              <span>{t.hero.line2}</span>
            </h2>
            <p>{t.signup.description}</p>
            <Button size="large" href="#early-access">
              {t.hero.primary} <ArrowRightOutlined />
            </Button>
            <a
              className="closing-whatsapp"
              href={WHATSAPP_COMMUNITY}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleWhatsAppClick("closing_section")}>
              <WhatsAppOutlined /> {t.hero.secondary}
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-shell footer-main">
          <div className="footer-brand">
            <Logo />
            <p>{t.footer.summary}</p>
          </div>
          <div className="footer-links">
            <a href="#features">{t.footer.product}</a>
            <a href="#businesses">{t.footer.businesses}</a>
            <a href="#early-access">{t.footer.access}</a>
          </div>
          <a
            className="footer-contact"
            href={WHATSAPP_COMMUNITY}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleWhatsAppClick("footer")}>
            <WhatsAppOutlined /> {t.nav.community}
          </a>
        </div>
        <div className="page-shell footer-bottom">
          <span>© {new Date().getFullYear()} Finora. All rights reserved.</span>
          <span>{t.footer.made}</span>
        </div>
      </footer>

      <Modal
        open={successOpen}
        onCancel={() => setSuccessOpen(false)}
        centered
        footer={null}
        title={null}
        width={440}>
        <div className="success-content">
          <CheckCircleFilled className="success-icon" />
          <Title level={3}>{t.signup.successTitle}</Title>
          <Paragraph type="secondary">{t.signup.success}</Paragraph>
          <Button
            type="primary"
            size="large"
            block
            href={WHATSAPP_COMMUNITY}
            target="_blank"
            rel="noopener noreferrer"
            icon={<WhatsAppOutlined />}
            onClick={() => handleWhatsAppClick("signup_success")}>
            {t.signup.successButton}
          </Button>
          <Button block onClick={() => setSuccessOpen(false)}>
            {t.signup.close}
          </Button>
        </div>
      </Modal>
    </ConfigProvider>
  );
}
