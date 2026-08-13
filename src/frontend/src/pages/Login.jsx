import { useState } from "react";
import { loginUser } from "../services/api";
import "../styles/auth.css";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const nextErrors = {};

    if (!email.trim()) {
      nextErrors.email = "Informe seu e-mail.";
    } else if (!emailRegex.test(email.trim())) {
      nextErrors.email = "Digite um e-mail válido.";
    }

    if (!password) {
      nextErrors.password = "Informe sua senha.";
    } else if (password.length < 6) {
      nextErrors.password = "A senha deve ter pelo menos 6 caracteres.";
    }

    return nextErrors;
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    const nextErrors = validateForm();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const data = await loginUser({ email: email.trim(), password });

      if (data.token) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        const nextPage = localStorage.getItem("lastPage") || "home";
        localStorage.setItem("lastPage", nextPage);
        setPage(nextPage);
        return;
      }

      setErrors({ submit: data.message || "Credenciais inválidas. Verifique seus dados." });
    } catch (error) {
      console.error("Erro ao fazer login:", error);
      setErrors({ submit: "Não foi possível entrar agora. Tente novamente." });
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
            <p className="eyebrow">Acesse sua conta</p>
            <h2>Fazer Login</h2>
          </div>

          <form onSubmit={handleLogin} noValidate>
            <div className="field-group">
              <label htmlFor="login-email">E-mail</label>
              <input
                id="login-email"
                type="email"
                placeholder="seuemail@exemplo.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "login-email-error" : undefined}
              />
              {errors.email && (
                <small id="login-email-error" className="field-error" role="alert">
                  {errors.email}
                </small>
              )}
            </div>

            <div className="field-group">
              <label htmlFor="login-password">Senha</label>
              <div className="password-input-wrapper">
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Digite sua senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={errors.password ? "login-password-error" : undefined}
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
                <small id="login-password-error" className="field-error" role="alert">
                  {errors.password}
                </small>
              )}
            </div>

            {errors.submit && (
              <div className="form-feedback form-feedback--error" role="alert">
                {errors.submit}
              </div>
            )}

            <button type="submit" className="btn-primary" disabled={isSubmitting}>
              {isSubmitting ? "Entrando..." : "Entrar"}
            </button>
          </form>

          <p className="toggle-text">
            Não tem uma conta?
            <span onClick={() => setPage("register")} className="link" tabIndex={0} onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setPage("register");
              }
            }}>
              Cadastre-se
            </span>
          </p>
        </div>

        <div className="right">
          <div className="right-content">
            <p className="eyebrow eyebrow-light">Bem-vindo de volta</p>
            <h2>Seu impacto começa hoje.</h2>

            <p>
              Acesse sua conta para acompanhar o peso reciclado, medir sua contribuição e continuar transformando pequenas ações em grandes impactos.
            </p>

            <div className="features">
              <div className="feature-item">
                <span aria-hidden="true">✓</span>
                <span>Registre reciclagens</span>
              </div>
              <div className="feature-item">
                <span aria-hidden="true">✓</span>
                <span>Acompanhe seu progresso</span>
              </div>
              <div className="feature-item">
                <span aria-hidden="true">✓</span>
                <span>Encontre pontos próximos</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}