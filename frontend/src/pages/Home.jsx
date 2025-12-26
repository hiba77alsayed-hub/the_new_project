import React from "react";
import { Link } from "react-router-dom";
import { useSimpleLanguage } from "../context/SimpleLanguageContext";
import ThemedButton from "../components/ThemedButton";
import ThemedText from "../components/ThemedText";
import ThemedCard from "../components/ThemedCard";
import ThemedHeading from "../components/ThemedHeading";
import ThemedContainer from "../components/ThemedContainer";
import colors from "../context/color";
import Carousel from "react-bootstrap/Carousel";
import a1 from "../assets/img/a1.jpg";
import a2 from "../assets/img/a2.jpg";
import a3 from "../assets/img/a3.jpg";
import heroImg from "../assets/img/wheat.jpg";
import "../components/CarouselOverlay.css";
import Buttonnice from "../components/Buttonnice";

const Home = () => {
  const { language } = useSimpleLanguage();

  return (
    <ThemedContainer>
      {/* Carousel Section */}
      <div className="container-fluid p-0" style={{ marginBottom: "40px" }}>
        <Carousel>
          <Carousel.Item>
            <img src={a1} className="d-block w-100 caroimg" alt="slide1" />
            <div className="overlay-box top-left">“Sustainable fields, thriving yields”</div>
          </Carousel.Item>
          <Carousel.Item>
            <img src={a2} className="d-block w-100 caroimg" alt="slide2" />
            <div className="overlay-box bottom-right">“Guiding farmers, growing futures”</div>
          </Carousel.Item>
          <Carousel.Item>
            <img src={a3} className="d-block w-100 caroimg" alt="slide3" />
            <div className="overlay-box center">“Rooted in Nature, Growing Together”</div>
          </Carousel.Item>
        </Carousel>
      </div>

      {/* Hero Section */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: "40px",
          textAlign: "center",
        }}
      >
        <div style={{ flex: 1, paddingRight: "20px" }}>
          <ThemedHeading level={1} style={{ color: colors.secondary }}>
            {language === "ar" ? "منصة الاستشارات الزراعية" : "Agricultural Consultation Platform"}
          </ThemedHeading>
          <ThemedText size="18px">
            {language === "ar"
              ? "تواصل مع أفضل الخبراء والمتخصصين في المجال الزراعي للحصول على استشارات متخصصة وحلول عملية لمشاكلك الزراعية."
              : "Connect with the best experts and specialists in the agricultural field to get specialized consultations and practical solutions for your agricultural problems."}
          </ThemedText>
          <div style={{ display: "flex", gap: "15px", marginTop: "20px", justifyContent: "center" }}>
            <Link to="/specialists">
              <ThemedButton type="primary">{language === "ar" ? "عرض الأخصائيين" : "View Specialists"}</ThemedButton>
            </Link>
            <Link to="/articles">
              <ThemedButton type="secondary">{language === "ar" ? "قراءة المقالات" : "Read Articles"}</ThemedButton>
            </Link>
          </div>
        </div>
        {/* <div style={{ flex: 1 }}>
          <img
            src="/images/agriculture-hero.jpg"
            alt={language === "ar" ? "زراعة" : "Agriculture"}
            style={{ width: "100%", borderRadius: "8px", boxShadow: "0 2px 5px rgba(0,0,0,0.2)" }}
          />
        </div> */}
      </div>

      {/* Features Section */}
      <div style={{ display: "flex", gap: "20px", marginTop: "20px", justifyContent: "center" }}>
        <ThemedHeading level={2}>
          {language === "ar" ? "لماذا تختار منصتنا؟" : "Why Choose Our Platform?"}
        </ThemedHeading>
      </div>
      <div style={{ display: "flex", gap: "20px", marginTop: "20px", justifyContent: "center" }}>
        <ThemedCard title={language === "ar" ? "أخصائيون معتمدون" : "Certified Specialists"}>
          <ThemedText>
            {language === "ar"
              ? "تحدث مع أخصائيين زراعيين معتمدين ذوي خبرة واسعة في مختلف المجالات الزراعية."
              : "Talk with certified agricultural specialists with extensive experience in various agricultural fields."}
          </ThemedText>
        </ThemedCard>

        <ThemedCard title={language === "ar" ? "استشارات مباشرة" : "Direct Consultations"}>
          <ThemedText>
            {language === "ar"
              ? "تواصل مباشر مع الأخصائيين عبر نظام محادثة آمن وسهل الاستخدام."
              : "Direct communication with specialists through a secure and easy-to-use chat system."}
          </ThemedText>
        </ThemedCard>

        <ThemedCard title={language === "ar" ? "معرفة مجانية" : "Free Knowledge"}>
          <ThemedText>
            {language === "ar"
              ? "تصفح مكتبتنا من المقالات والموارد الزراعية المجانية."
              : "Browse our library of free agricultural articles and resources."}
          </ThemedText>
        </ThemedCard>
      </div>

      {/* CTA Section */}
      {/* <div style={{ backgroundColor: "#ffffff", padding: "30px", borderRadius: "8px", marginTop: "40px", textAlign: "center" }}>
        <ThemedHeading level={3}>
          {language === "ar" ? "ابدأ رحلتك الزراعية معنا اليوم" : "Start Your Agricultural Journey With Us Today"}
        </ThemedHeading>
        <ThemedText>
          {language === "ar"
            ? "انضم إلى مجتمعنا الزراعي واحصل على الدعم والاستشارات التي تحتاجها لنجاح مشروعك الزراعي."
            : "Join our agricultural community and get the support and consultations you need for your agricultural project success."}
        </ThemedText>
        <Link to="/register">
          <ThemedButton type="primary">
            {language === "ar" ? "انضم إلينا الآن" : "Join Us Now"}
          </ThemedButton>
        </Link>
      </div> */}
      <div
        style={{
          //   backgroundImage: `linear-gradient(rgba(255,255,255,0.5), rgba(0,0,0,0.4)), url(${heroImg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          padding: "30px",
          border: "none",
          marginTop: "40px",
          textAlign: "center",
          color: "#fff",
        }}
      >
        <ThemedHeading level={3}>
          {language === "ar" ? "ابدأ رحلتك الزراعية معنا اليوم" : "Start Your Agricultural Journey With Us Today"}
        </ThemedHeading>
        <ThemedText>
          {language === "ar"
            ? "انضم إلى مجتمعنا الزراعي واحصل على الدعم والاستشارات التي تحتاجها لنجاح مشروعك الزراعي."
            : "Join our agricultural community and get the support and consultations you need for your agricultural project success."}
        </ThemedText>
        <Link to="/register">
          <Buttonnice type="primary">{language === "ar" ? "انضم إلينا الآن" : "Join Us Now"}</Buttonnice>
        </Link>
      </div>
    </ThemedContainer>
  );
};

export default Home;
