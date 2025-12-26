import React, { useState } from "react";
import styled from "styled-components";
import { useAuth } from "../../context/AuthContext";
import { useSimpleLanguage } from "../../context/SimpleLanguageContext";
import { t } from "../../utils/simpleTranslations";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "user",
    // Specialist-specific fields
    price: "",
    experienceYears: "",
    expertise: "",
    bio: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();
  const { language } = useSimpleLanguage();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (formData.password !== formData.confirmPassword) {
      setError(language === "ar" ? "كلمات المرور غير متطابقة" : "Passwords do not match");
      setLoading(false);
      return;
    }

    // Validate specialist fields if role is specialist
    if (formData.role === "specialist") {
      if (!formData.price || !formData.experienceYears || !formData.expertise) {
        setError(language === "ar" ? "يرجى ملء جميع حقول الأخصائي" : "Please fill all specialist fields");
        setLoading(false);
        return;
      }
    }

    // Prepare data for registration
    const registrationData = {
      username: formData.username,
      email: formData.email,
      password: formData.password,
      role: formData.role,
    };

    // Add specialist profile data if role is specialist
    if (formData.role === "specialist") {
      registrationData.specialistProfile = {
        price: parseFloat(formData.price),
        experienceYears: parseInt(formData.experienceYears),
        expertise: formData.expertise.split(",").map((item) => item.trim()),
        bio: formData.bio || "",
      };
    }

    try {
      const result = await register(registrationData);
      if (result.success) {
        navigate("/");
      } else {
        setError(result.message);
      }
    } catch (err) {
      setError(language === "ar" ? "حدث خطأ أثناء إنشاء الحساب" : "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <StyledWrapper>
      <div className="container">
        <div className="heading">{t("auth.register", language)}</div>
        <p style={{ textAlign: "center", color: "#777", marginBottom: "10px" }}>
          {language === "ar" ? "أنشئ حسابك الجديد" : "Create your new account"}
        </p>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit} className="form">
          {/* Basic Info Fields */}
          <div className="form-section">
            <input
              required
              className="input"
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder={language === "ar" ? "أدخل اسم المستخدم" : "Username"}
            />
            <input
              required
              className="input"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder={language === "ar" ? "أدخل بريدك الإلكتروني" : "E-mail"}
            />
            <input
              required
              className="input"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder={language === "ar" ? "أدخل كلمة المرور" : "Password"}
            />
            <input
              required
              className="input"
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder={language === "ar" ? "أعد إدخال كلمة المرور" : "Confirm Password"}
            />

            <select name="role" value={formData.role} onChange={handleChange} className="input">
              <option value="user">{language === "ar" ? "مستخدم" : "User"}</option>
              <option value="specialist">{language === "ar" ? "أخصائي" : "Specialist"}</option>
            </select>
          </div>

          {/* Specialist-specific fields (conditionally shown) */}
          {formData.role === "specialist" && (
            <div className="specialist-section">
              <div className="section-divider">
                <span className="divider-text">
                  {language === "ar" ? "معلومات الأخصائي" : "Specialist Information"}
                </span>
              </div>

              <div className="form-section">
                <input
                  required
                  className="input"
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  min="1"
                  step="0.01"
                  placeholder={language === "ar" ? "سعر الاستشارة ($)" : "Consultation Price ($)"}
                />

                <input
                  required
                  className="input"
                  type="number"
                  name="experienceYears"
                  value={formData.experienceYears}
                  onChange={handleChange}
                  min="0"
                  max="50"
                  placeholder={language === "ar" ? "سنوات الخبرة" : "Years of Experience"}
                />

                <input
                  required
                  className="input"
                  type="text"
                  name="expertise"
                  value={formData.expertise}
                  onChange={handleChange}
                  placeholder={
                    language === "ar" ? "التخصصات مفصولة بفاصلة (زراعة, ري,... )" : "Expertise (comma separated)"
                  }
                />

                <textarea
                  className="input textarea"
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows={3}
                  placeholder={language === "ar" ? "نبذة عنك (اختياري)" : "About You (Optional)"}
                />
                <p className="field-hint">
                  {language === "ar"
                    ? "أكتب نبذة مختصرة عن خبرتك وخلفيتك المهنية"
                    : "Write a brief about your experience and background"}
                </p>
              </div>
            </div>
          )}

          <button type="submit" className="login-button" disabled={loading}>
            {loading
              ? language === "ar"
                ? "جاري إنشاء الحساب..."
                : "Creating account..."
              : t("auth.register", language)}
          </button>
        </form>

        <span className="agreement">
          <Link to="/login">
            {language === "ar" ? "لديك حساب بالفعل؟ تسجيل الدخول" : "Already have an account? Login"}
          </Link>
        </span>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  .container {
    max-width: 400px;
    background: #fff7e9;
    background: linear-gradient(0deg, rgb(255, 255, 255) 0%, rgb(244, 247, 251) 100%);
    border-radius: 40px;
    padding: 30px 35px;
    border: 2px solid rgb(255, 255, 255);
    box-shadow: #4a6048 0px 30px 30px -20px;
    margin: 30px auto;
  }

  .heading {
    text-align: center;
    font-weight: 900;
    font-size: 32px;
    color: #4a6048;
    margin-bottom: 8px;
  }

  .form {
    margin-top: 20px;
  }

  .form-section {
    margin-bottom: 20px;
  }

  .specialist-section {
    margin: 25px 0;
    padding-top: 15px;
    border-top: 1px solid #e0e0e0;
  }

  .section-divider {
    text-align: center;
    margin: 20px 0;
    position: relative;

    &:before {
      content: "";
      position: absolute;
      top: 50%;
      left: 0;
      right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, #4a6048, transparent);
    }
  }

  .divider-text {
    background: white;
    padding: 0 15px;
    color: #4a6048;
    font-weight: 600;
    font-size: 16px;
    position: relative;
    z-index: 1;
  }

  .form .input {
    width: 100%;
    background: white;
    border: none;
    padding: 15px 20px;
    border-radius: 20px;
    margin-top: 15px;
    // box-shadow: rgba(74, 96, 72, 0.1) 0px 8px 8px -5px;
    box-shadow: #4a6048 0px 8px 8px -5px;

    border: 1px solid #e0e0e0;
    font-family: inherit;
    font-size: 15px;
    transition: all 0.3s ease;

    &:focus {
      outline: none;
      border-color: #4a6048;
      box-shadow: rgba(74, 96, 72, 0.2) 0px 8px 15px -5px;
    }

    &.textarea {
      resize: vertical;
      min-height: 80px;
      line-height: 1.5;
    }
  }

  .role-hint {
    text-align: center;
    color: #666;
    font-size: 13px;
    margin: 8px 0 0;
    font-style: italic;
  }

  .field-hint {
    color: #888;
    font-size: 12px;
    margin: 4px 0 0 5px;
    line-height: 1.4;
  }

  .error-message {
    background-color: #ffebee;
    color: #c62828;
    padding: 12px 20px;
    border-radius: 20px;
    margin-bottom: 20px;
    text-align: center;
    border: 1px solid #ffcdd2;
    font-size: 14px;
  }

  .form .login-button {
    display: block;
    width: 100%;
    font-weight: bold;
    // background: linear-gradient(45deg, #4a6048 0%, #5a7a58 100%);
    background: linear-gradient(45deg, #703030 0%, #703030 100%);

    color: white;
    padding: 16px;
    margin: 25px auto 15px;
    border-radius: 20px;
    border: none;
    font-size: 16px;
    cursor: pointer;
    transition: all 0.3s ease;

    &:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: rgba(74, 96, 72, 0.3) 0px 10px 20px -5px;
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  }

  .agreement {
    display: block;
    text-align: center;
    margin-top: 20px;
    padding-top: 15px;
    border-top: 1px solid #eee;
  }

  .agreement a {
    text-decoration: none;
    color: #4a6048;
    font-size: 14px;
    font-weight: 500;
    transition: color 0.2s;

    &:hover {
      color: #3a5038;
      text-decoration: underline;
    }
  }

  /* Responsive adjustments */
  @media (max-width: 480px) {
    .container {
      margin: 15px;
      padding: 25px;
      border-radius: 30px;
    }

    .heading {
      font-size: 28px;
    }
  }
`;

export default Register;
