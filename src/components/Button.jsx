import Button from "../components/Button";

function Button({ children, href, onClick, type = "button", className = "" }) {
  if (href) {
    return (
      <a href={href} className={`custom-button ${className}`}>
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`custom-button ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;
