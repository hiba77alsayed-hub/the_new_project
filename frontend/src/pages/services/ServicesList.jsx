import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSimpleLanguage } from "../../context/SimpleLanguageContext";
import { t } from "../../utils/simpleTranslations";
import axios from "axios";
import LoadingSpinner from "../../components/LoadingSpinner";

import ThemedButton from "../../components/ThemedButton";
import ThemedHeading from "../../components/ThemedHeading";
import ThemedText from "../../components/ThemedText";

const ServicesList = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { language } = useSimpleLanguage();

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      setError("");
      const response = await axios.get("/api/services");

      if (response.data && response.data.success) {
        setServices(Array.isArray(response.data.data) ? response.data.data : []);
      } else {
        setError(
          response.data?.message || (language === "ar" ? "حدث خطأ أثناء تحميل الخدمات" : "Error loading services")
        );
      }
    } catch (err) {
      console.error("Error fetching services:", err);
      setError(language === "ar" ? "حدث خطأ أثناء تحميل البيانات" : "Error loading data");
      setServices([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner message={language === "ar" ? "جاري تحميل الخدمات..." : "Loading services..."} />;

  return (
    <div className={`my-5 ${language === "ar" ? "text-end" : "text-start"}`}>
      <div className="mb-4" style={{ textAlign: "center" }}>
        <ThemedHeading level={2} color="success">
          {t("services.title", language)}
        </ThemedHeading>
        <ThemedText variant="muted">
          {language === "ar" ? "اكتشف خدماتنا الزراعية المتخصصة" : "Discover our specialized agricultural services"}
        </ThemedText>
      </div>

      {error && <div className="alert alert-danger mb-4">⚠️ {error}</div>}

      {!error && services.length > 0 ? (
        <div className="services-grid">
          {services.map((service) => {
            const serviceId = service?._id || "";
            const title = service?.title || (language === "ar" ? "خدمة بدون عنوان" : "Untitled Service");
            const description =
              service?.description || (language === "ar" ? "لا يوجد وصف متاح" : "No description available");
            const price = service?.price || 0;

            return (
              <div key={serviceId} className="service-card">
                <div className="avatar-circle">🔧</div>

                <ThemedHeading level={4} color="success">
                  {title}
                </ThemedHeading>

                <ThemedText variant="muted" size="small">
                  {description.length > 100 ? `${description.substring(0, 100)}...` : description}
                </ThemedText>

                <div className="info-row">
                  <ThemedText color="success" bold>
                    {price} $<div className="small muted">{language === "ar" ? "للخدمة" : "per service"}</div>
                  </ThemedText>
                </div>

                <Link to={`/services/${serviceId}`}>
                  <ThemedButton color="success" outline fullWidth disabled={!serviceId}>
                    {language === "ar" ? "عرض التفاصيل" : "View Details"}
                  </ThemedButton>
                </Link>
              </div>
            );
          })}
        </div>
      ) : (
        !error && (
          <div className="no-services text-center py-5">
            <div className="avatar-empty">🔧</div>
            <ThemedHeading level={4} variant="muted">
              {language === "ar" ? "لا توجد خدمات" : "No Services"}
            </ThemedHeading>
            <ThemedText variant="muted">
              {language === "ar" ? "لم يتم إضافة أي خدمات بعد" : "No services have been added yet"}
            </ThemedText>
            <ThemedButton color="success" outline onClick={fetchServices}>
              🔄 {language === "ar" ? "إعادة المحاولة" : "Try Again"}
            </ThemedButton>
          </div>
        )
      )}
    </div>
  );
};

export default ServicesList;
