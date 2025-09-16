const DarkModeToggle = ({ darkMode, toggleDarkMode }) => {
  return (
    <button
      onClick={toggleDarkMode}
      className={`btn btn-sm ${darkMode ? 'btn-light' : 'btn-dark'}`}
      aria-label="Toggle dark mode"
    >
      {darkMode ? (
        <>
          <i className="bi bi-sun"></i> Light Mode
        </>
      ) : (
        <>
          <i className="bi bi-moon"></i> Dark Mode
        </>
      )}
    </button>
  );
};

export default DarkModeToggle;
