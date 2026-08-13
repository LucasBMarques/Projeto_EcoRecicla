import { useState } from "react";
import { registerUser } from "../services/api";
import "../styles/auth.css";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Register({ setPage }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "", submit: "" }));
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Informe seu nome completo.";
    } else if (form.name.trim().length < 2) {
      nextErrors.name = "Digite um nome válido.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Informe seu e-mail.";
    } else if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = "Digite um e-mail válido.";
    }

    if (!form.password) {
      nextErrors.password = "Crie uma senha.";
    } else if (form.password.length < 6) {
      nextErrors.password = "A senha deve ter pelo menos 6 caracteres.";
    }

    return nextErrors;
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    const nextErrors = validateForm();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const data = await registerUser({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      if (data.message) {
        setErrors({ submit: "Cadastro realizado com sucesso! Faça login para continuar." });
        setPage("login");
        return;
      }

      setErrors({ submit: data.error || "Não foi possível concluir o cadastro." });
    } catch (error) {
      console.error("Erro ao cadastrar:", error);
      setErrors({ submit: "Ocorreu um erro ao cadastrar. Tente novamente." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container auth-shell">
      <div className="auth-card">
        <div className="left">
          <div className="logo-section">
            <div className="logo-icon" aria-hidden="true">♻️</div>
            <h1>EcoRecicla</h1>
          </div>

          <div className="auth-header">
            <p className="eyebrow">Crie sua conta</p>
            <h2>Criar Conta</h2>
          </div>

          <form onSubmit={handleRegister} noValidate>
            <div className="field-group">
              <label htmlFor="register-name">Nome completo</label>
              <input
                id="register-name"
                type="text"
                placeholder="Seu nome completo"
                value={form.name}
                onChange={(e) => handleChange("name", e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "register-name-error" : undefined}
              />
              {errors.name && (
                <small id="register-name-error" className="field-error" role="alert">
                  {errors.name}
                </small>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="register-email">E-mail</label>
              <input
                id="register-email"
                type="email"
                placeholder="seuemail@exemplo.com"
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "register-email-error" : undefined}
              />
              {errors.email && (
                <small id="register-email-error" className="field-error" role="alert">
                  {errors.email}
                </small>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="register-password">Senha</label>
              <div className="password-input-wrapper">
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Crie uma senha segura"
                  value={form.password}
                  onChange={(e) => handleChange("password", e.target.value)}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? "register-password-error" : undefined}
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                >
                  {showPassword ? "👁️" : "🔒"}
                </button>
              </div>
              {errors.password && (
                <small id="register-password-error" className="field-error" role="alert">
                  {errors.password}
                </small>
              )}
            </div>

            {errors.submit && (
              <div className={errors.submit.includes("sucesso") ? "form-feedback form-feedback--success" : "form-feedback form-feedback--error"} role="alert">
                {errors.submit}
              </div>
            )}

            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              {isSubmitting ? "Cadastrando..." : "Cadastrar"}
            </button>
          </form>

          <p className="toggle-text">
            Já tem uma conta?
            <span onClick={() => setPage("login")} className="link" tabIndex={0} onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setPage("login");
              }
            }}>
              Faça login
            </span>
          </p>
        </div>

        <div className="right">
          <div className="right-content">
            <p className="eyebrow eyebrow-light">Junte-se à comunidade</p>
            <h2>Faça parte da mudança.</h2>

            <p>
              Conecte-se com pessoas que querem reduzir resíduos, formar hábitos sustentáveis e transformar o cotidiano em uma rotina mais consciente.
            </p>

            <div className="features">
              <div className="feature-item">
                <span aria-hidden="true">🌱</span>
                <span>Crie hábitos sustentáveis</span>
              </div>
              <div className="feature-item">
                <span aria-hidden="true">🌍</span>
                <span>Contribua para o planeta</span>
              </div>
              <div className="feature-item">
                <span aria-hidden="true">⭐</span>
                <span>Ganhe reconhecimento</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}