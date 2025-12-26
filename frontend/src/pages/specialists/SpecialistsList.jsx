import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSimpleLanguage } from "../../context/SimpleLanguageContext";
import { t } from "../../utils/simpleTranslations";
import axios from "axios";
import LoadingSpinner from "../../components/LoadingSpinner";

// مكوناتك المخصصة
import ThemedButton from "../../components/ThemedButton";
import ThemedText from "../../components/ThemedText";
import ThemedHeading from "../../components/ThemedHeading";

const SpecialistsList = () => {
  const [specialists, setSpecialists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { language } = useSimpleLanguage();

  useEffect(() => {
    fetchSpecialists();
  }, []);

  const fetchSpecialists = async () => {
    try {
      setError("");
      const response = await axios.get("/api/specialists");

      if (response.data && response.data.success) {
        setSpecialists(Array.isArray(response.data.data) ? response.data.data : []);
      } else {
        setError(
          response.data?.message ||
            (language === "ar"
              ? "حدث خطأ أثناء تحميل قائمة الأخصائيين"
              : "Error loading specialists")
        );
      }
    } catch (err) {
      console.error("Error fetching specialists:", err);
      setError(language === "ar" ? "حدث خطأ أثناء تحميل البيانات" : "Error loading data");
      setSpecialists([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <LoadingSpinner
        message={language === "ar" ? "جاري تحميل قائمة الأخصائيين..." : "Loading specialists..."}
      />
    );

  return (
    <div className={`my-5 ${language === "ar" ? "text-end" : "text-start"}`}>
      <div className="mb-4" style={{textAlign: "center"}}>
        <ThemedHeading level={2} color="success">
          {t("specialists.title", language)}
        </ThemedHeading>
        <ThemedText variant="muted">
          {language === "ar"
            ? "اختر من بين أفضل الأخصائيين الزراعيين للحصول على استشارة متخصصة"
            : "Choose from the best agricultural specialists for expert consultation"}
        </ThemedText>
      </div>

      {error && (
        <div className="alert alert-danger mb-4">
          <span>⚠️ {error}</span>
        </div>
      )}

      {!error && specialists.length > 0 ? (
        <div className="specialists-grid">
          {specialists.map((specialist) => {
            const specialistId = specialist?._id || "";
            const username = specialist?.username || (language === "ar" ? "غير معروف" : "Unknown");
            const expertises = specialist?.specialistProfile?.expertise || [];
            const bio =
              specialist?.specialistProfile?.bio ||
              (language === "ar" ? "لا توجد سيرة ذاتية متاحة" : "No bio available");
            const experienceYears = specialist?.specialistProfile?.experienceYears || 0;
            const price = specialist?.specialistProfile?.price || 0;

            return (
              <div key={specialistId} className="specialist-card">
                <div className="avatar">
                  <span role="img" aria-label="specialist">
                    👨‍🌾
                  </span>
                </div>

                <ThemedHeading level={5} color="success">
                  {username}
                </ThemedHeading>

                <div className="expertise-list">
                  {expertises.length > 0 ? (
                    <>
                      {expertises.slice(0, 3).map((skill, index) => (
                        <span key={index} className="badge badge-success">
                          {skill}
                        </span>
                      ))}
                      {expertises.length > 3 && (
                        <span className="badge badge-outline-success">
                          +{expertises.length - 3} {language === "ar" ? "أكثر" : "more"}
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="badge badge-secondary">
                      {language === "ar" ? "بدون تخصصات" : "No specialties"}
                    </span>
                  )}
                </div>

                <ThemedText variant="muted" size="small">
                  {bio.length > 100 ? `${bio.substring(0, 100)}...` : bio}
                </ThemedText>

                <div className="info-row">
                  <ThemedText>
                    ⭐ {experienceYears} {language === "ar" ? "سنة خبرة" : "years experience"}
                  </ThemedText>
                  <ThemedText color="success" bold>
                    {price} $
                    <div className="small muted">
                      {language === "ar" ? "للاستشارة" : "per consultation"}
                    </div>
                  </ThemedText>
                </div>

                {/* <ThemedButton
                  as={Link}
                  to={`/specialists/${specialistId}`}
                  color="success"
                  fullWidth
                  disabled={!specialistId}
                >
                  {language === "ar" ? "عرض الملف الشخصي" : "View Profile"}
                </ThemedButton> */}
                <Link to={`/specialists/${specialistId}`}>
                  <ThemedButton color="success" fullWidth disabled={!specialistId}>
                    {language === "ar" ? "عرض الملف الشخصي" : "View Profile"}
                  </ThemedButton>
                </Link>
              </div>
            );
          })}
        </div>
      ) : (
        !error && (
          <div className="no-specialists text-center py-5">
            <div className="avatar-empty">🙅‍♂️</div>
            <ThemedHeading level={4} variant="muted">
              {language === "ar" ? "لا توجد أخصائيين" : "No Specialists"}
            </ThemedHeading>
            <ThemedText variant="muted">
              {language === "ar" ? "لم يتم تسجيل أي أخصائيين بعد" : "No specialists have registered yet"}
            </ThemedText>
            <ThemedButton color="success" outline onClick={fetchSpecialists}>
              🔄 {language === "ar" ? "إعادة المحاولة" : "Try Again"}
            </ThemedButton>
          </div>
        )
      )}
    </div>
  );
};

export default SpecialistsList;