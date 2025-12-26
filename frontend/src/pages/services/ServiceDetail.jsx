import React, { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { useSimpleLanguage } from "../../context/SimpleLanguageContext";
import { t } from "../../utils/simpleTranslations";
import axios from "axios";
import LoadingSpinner from "../../components/LoadingSpinner";

import ThemedButton from "../../components/ThemedButton";
import ThemedHeading from "../../components/ThemedHeading";
import ThemedText from "../../components/ThemedText";

const ServiceDetail = () => {
  const { id } = useParams();
  const { language } = useSimpleLanguage();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setError(language === "ar" ? "معرف الخدمة غير صالح" : "Invalid service ID");
      setLoading(false);
      return;
    }
    fetchService();
  }, [id, language]);

  const fetchService = async () => {
    try {
      setError("");
      const response = await axios.get(`/api/services/${id}`);

      if (response.data && response.data.success) {
        setService(response.data.data);
      } else {
        setError(
          response.data?.message || (language === "ar" ? "حدث خطأ أثناء تحميل الخدمة" : "Error loading service")
        );
      }
    } catch (err) {
      console.error("Error fetching service:", err);
      if (err.response?.status === 404) {
        setError(language === "ar" ? "الخدمة غير موجودة" : "Service not found");
      } else {
        setError(language === "ar" ? "حدث خطأ أثناء تحميل الخدمة" : "Error loading service");
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner message={language === "ar" ? "جاري تحميل الخدمة..." : "Loading service..."} />;

  return (
    <div className="service-detail my-5" style={{ display: "flex", justifyContent: "center" }}>
      {error ? (
        <div className="alert alert-danger">⚠️ {error}</div>
      ) : service ? (
        <div className="card shadow p-4" style={{ margin: "30px", textAlign: "center", alignItems: "center" }}>
          {/* <Link to="/services" className="mb-4" style={{ justifyContent: "flex-end" }}>
            <ThemedButton color="secondary" outline>
              {t("btn.back", language)}
            </ThemedButton>
          </Link> */}
          <div className="text-center mb-4">
            <div
              className="avatar-circle mx-auto mb-3"
              style={{
                width: "100px",
                height: "100px",
                borderRadius: "50%",
                background: "linear-gradient(135deg, #4a6048, #a4ada3)",
                color: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "3rem",
              }}
            >
              🔧
            </div>
            <ThemedHeading level={2} color="success">
              {service.title}
            </ThemedHeading>
            <ThemedText color="success" bold size="large">
              ${service.price} {language === "ar" ? "للخدمة" : "per service"}
            </ThemedText>
          </div>

          <div className="mb-5">
            <ThemedHeading level={4} color="success">
              {language === "ar" ? "وصف الخدمة" : "Service Description"}
            </ThemedHeading>
            <ThemedText variant="muted">{service.description}</ThemedText>
          </div>

          {service.features && service.features.length > 0 && (
            <div className="mb-5">
              <ThemedHeading level={4} color="success">
                {language === "ar" ? "مميزات الخدمة" : "Service Features"}
              </ThemedHeading>
              <div className="features-grid">
                {service.features.map((feature, index) => (
                  <div key={index} className="feature-item">
                    ✅ {feature}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="card border-success mt-4 p-4 text-center" style={{ backgroundColor: "#fff7e9" }}>
            <ThemedHeading level={5} color="success">
              {language === "ar" ? "طلب هذه الخدمة" : "Request This Service"}
            </ThemedHeading>
            <ThemedText variant="muted">
              {language === "ar"
                ? "للحصول على هذه الخدمة، يرجى التواصل مع أحد أخصائيينا"
                : "To get this service, please contact one of our specialists"}
            </ThemedText>
            <Link to="/specialists">
              <ThemedButton color="success" fullWidth>
                {language === "ar" ? "عرض الأخصائيين" : "View Specialists"}
              </ThemedButton>
            </Link>
          </div>
          <Link to="/services" className="m-4">
            <ThemedButton color="secondary" outline>
              {t("btn.back", language)}
            </ThemedButton>
          </Link>
        </div>
      ) : (
        <div className="alert alert-warning">⚠️ {language === "ar" ? "الخدمة غير موجودة" : "Service not found"}</div>
      )}
    </div>
  );
};

export default ServiceDetail;
