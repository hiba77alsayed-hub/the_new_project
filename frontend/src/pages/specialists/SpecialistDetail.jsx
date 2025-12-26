import React, { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useSimpleLanguage } from "../../context/SimpleLanguageContext";
import { t } from "../../utils/simpleTranslations";
import axios from "axios";
import styled from "styled-components";
import LoadingSpinner from "../../components/LoadingSpinner";

import ThemedButton from "../../components/ThemedButton";
import ThemedText from "../../components/ThemedText";
import ThemedHeading from "../../components/ThemedHeading";

const SpecialistDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { language } = useSimpleLanguage();
  const [specialist, setSpecialist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchSpecialist();
  }, [id]);

  const fetchSpecialist = async () => {
    try {
      setError("");
      const response = await axios.get(`/api/specialists/${id}`);

      if (response.data && response.data.success) {
        setSpecialist(response.data.data);
      } else {
        setError(
          response.data?.message ||
            (language === "ar" ? "حدث خطأ أثناء تحميل بيانات الأخصائي" : "Error loading specialist")
        );
      }
    } catch (err) {
      console.error("Error fetching specialist:", err);
      if (err.response?.status === 404) {
        setError(language === "ar" ? "الأخصائي غير موجود" : "Specialist not found");
        setTimeout(() => navigate("/specialists"), 2000);
      } else {
        setError(language === "ar" ? "حدث خطأ أثناء تحميل البيانات" : "Error loading data");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRequestConsultation = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    navigate(`/consultations/create/${id}`);
  };

  if (loading)
    return (
      <LoadingSpinner message={language === "ar" ? "جاري تحميل بيانات الأخصائي..." : "Loading specialist data..."} />
    );

  return (
    <StyledWrapper>
      {/* Back Button */}
      <div className="back-container">
        <Link to="/specialists">
          <ThemedButton color="secondary" outline>
            {t("btn.back", language)}
          </ThemedButton>
        </Link>
      </div>

      {/* Error Message */}
      {error && <div className="error-message">⚠️ {error}</div>}

      {/* Specialist Detail Content */}
      {specialist ? (
        <div className="content-wrapper">
          <div className="detail-container">
            {/* Main Profile Card */}
            <div className="main-card">
              <div className="profile-header">
                <div className="avatar-container">
                  <div className="avatar-circle">{specialist.username?.charAt(0)?.toUpperCase() || "S"}</div>
                </div>
                <div className="profile-info">
                  <h1 className="profile-name">{specialist.username}</h1>
                  <p className="profile-title">
                    {language === "ar" ? "أخصائي زراعي متخصص" : "Agricultural Specialist"}
                  </p>

                  <div className="expertise-container">
                    {specialist.specialistProfile?.expertise?.map((skill, index) => (
                      <span key={index} className="expertise-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="profile-bio">
                <h2 className="section-title">{language === "ar" ? "نبذة عن الأخصائي" : "About the Specialist"}</h2>
                <p className="bio-text">
                  {specialist.specialistProfile?.bio ||
                    (language === "ar"
                      ? "لا توجد نبذة متاحة عن هذا الأخصائي"
                      : "No biography available for this specialist")}
                </p>
              </div>
            </div>

            {/* Side Info Card */}
            <div className="side-card">
              <h2 className="section-title">{language === "ar" ? "معلومات الاستشارة" : "Consultation Info"}</h2>

              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">{language === "ar" ? "سعر الاستشارة" : "Consultation Price"}</span>
                  <span className="info-value price">${specialist.specialistProfile?.price || 0}</span>
                </div>

                <div className="info-item">
                  <span className="info-label">{language === "ar" ? "سنوات الخبرة" : "Years of Experience"}</span>
                  <span className="info-value">{specialist.specialistProfile?.experienceYears || 0}</span>
                </div>

                <div className="info-item">
                  <span className="info-label">{language === "ar" ? "الحالة" : "Status"}</span>
                  <span className="status-badge available">
                    {language === "ar" ? "متاح للاستشارات" : "Available for consultations"}
                  </span>
                </div>
              </div>

              <div className="action-container">
                <button
                  className="consultation-button"
                  onClick={handleRequestConsultation}
                  disabled={user?.role !== "user"}
                >
                  {user?.role === "user"
                    ? language === "ar"
                      ? "طلب استشارة"
                      : "Request Consultation"
                    : language === "ar"
                    ? "متاح للمستخدمين فقط"
                    : "Available for users only"}
                </button>

                {!user && (
                  <p className="login-hint">
                    {language === "ar"
                      ? "يجب تسجيل الدخول لطلب استشارة"
                      : "You must be logged in to request a consultation"}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        !error && (
          <div className="warning-message">⚠️ {language === "ar" ? "الأخصائي غير موجود" : "Specialist not found"}</div>
        )
      )}
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .back-container {
    max-width: 1200px;
    margin: 30px auto 20px;
    padding: 0 20px;
  }

  .error-message {
    max-width: 1200px;
    margin: 0 auto 30px;
    background-color: #ffebee;
    color: #c62828;
    padding: 16px 25px;
    border-radius: 20px;
    text-align: center;
    border: 1px solid #ffcdd2;
    font-size: 15px;
  }

  .warning-message {
    max-width: 1200px;
    margin: 50px auto;
    background-color: #fff8e1;
    color: #ff8f00;
    padding: 16px 25px;
    border-radius: 20px;
    text-align: center;
    border: 1px solid #ffecb3;
    font-size: 15px;
  }

  .content-wrapper {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
  }

  .detail-container {
    display: flex;
    gap: 30px;
    margin-bottom: 50px;

    @media (max-width: 992px) {
      flex-direction: column;
    }
  }

  .main-card {
    flex: 3;
    background: linear-gradient(0deg, rgb(255, 255, 255) 0%, rgb(244, 247, 251) 100%);
    border-radius: 40px;
    padding: 35px;
    border: 2px solid rgb(255, 255, 255);
    box-shadow: rgba(74, 96, 72, 0.1) 0px 20px 30px -15px;
  }

  .side-card {
    flex: 1;
    min-width: 300px;
    background: linear-gradient(0deg, rgb(255, 255, 255) 0%, rgb(244, 247, 251) 100%);
    border-radius: 40px;
    padding: 35px;
    border: 2px solid rgb(255, 255, 255);
    box-shadow: rgba(74, 96, 72, 0.1) 0px 20px 30px -15px;
    display: flex;
    flex-direction: column;
  }

  .profile-header {
    display: flex;
    align-items: flex-start;
    gap: 30px;
    margin-bottom: 35px;

    @media (max-width: 768px) {
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
  }

  .avatar-container {
    flex-shrink: 0;
  }

  .avatar-circle {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: linear-gradient(135deg, #4a6048, #5a7a58);
    color: white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 48px;
    font-weight: 700;
    box-shadow: rgba(74, 96, 72, 0.2) 0px 10px 20px -5px;
  }

  .profile-info {
    flex: 1;
  }

  .profile-name {
    font-size: 32px;
    font-weight: 900;
    color: #4a6048;
    margin-bottom: 8px;
  }

  .profile-title {
    color: #666;
    font-size: 18px;
    margin-bottom: 20px;
    font-weight: 500;
  }

  .expertise-container {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .expertise-tag {
    background: linear-gradient(45deg, #4a6048, #5a7a58);
    color: white;
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 500;
    box-shadow: rgba(74, 96, 72, 0.1) 0px 5px 10px -3px;
    transition: transform 0.2s ease;

    &:hover {
      transform: translateY(-2px);
    }
  }

  .section-title {
    font-size: 22px;
    font-weight: 700;
    color: #4a6048;
    margin-bottom: 20px;
    padding-bottom: 10px;
    border-bottom: 2px solid rgba(74, 96, 72, 0.1);
  }

  .profile-bio {
    margin-top: 30px;
  }

  .bio-text {
    color: #555;
    line-height: 1.7;
    font-size: 16px;
    white-space: pre-line;
  }

  .info-grid {
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-bottom: 30px;
  }

  .info-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 0;
    border-bottom: 1px solid rgba(74, 96, 72, 0.1);

    &:last-child {
      border-bottom: none;
    }
  }

  .info-label {
    color: #666;
    font-size: 15px;
    font-weight: 500;
  }

  .info-value {
    color: #4a6048;
    font-size: 18px;
    font-weight: 700;

    &.price {
      color: #2e7d32;
      font-size: 24px;
    }
  }

  .status-badge {
    padding: 6px 12px;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 600;

    &.available {
      background-color: #e8f5e9;
      color: #2e7d32;
    }
  }

  .action-container {
    margin-top: auto;
  }

  .consultation-button {
    display: block;
    width: 100%;
    font-weight: bold;
    // background: linear-gradient(45deg, #4a6048 0%, #5a7a58 100%);
    background: linear-gradient(45deg, #703030 0%, #703030 100%);
    color: white;
    padding: 18px;
    border-radius: 20px;
    border: none;
    font-size: 16px;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-top: 20px;

    &:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: rgba(74, 96, 72, 0.3) 0px 10px 20px -5px;
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      background: linear-gradient(45deg, #ccc 0%, #ddd 100%);
    }
  }

  .login-hint {
    text-align: center;
    color: #666;
    font-size: 14px;
    margin-top: 15px;
    font-style: italic;
  }

  /* Responsive adjustments */
  @media (max-width: 768px) {
    .main-card,
    .side-card {
      padding: 25px;
      border-radius: 30px;
    }

    .profile-name {
      font-size: 28px;
    }

    .avatar-circle {
      width: 100px;
      height: 100px;
      font-size: 40px;
    }
  }

  @media (max-width: 480px) {
    .content-wrapper {
      padding: 0 15px;
    }

    .main-card,
    .side-card {
      padding: 20px;
      border-radius: 25px;
    }

    .profile-name {
      font-size: 24px;
    }

    .profile-title {
      font-size: 16px;
    }
  }
`;

export default SpecialistDetail;
