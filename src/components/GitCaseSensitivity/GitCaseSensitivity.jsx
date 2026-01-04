import "./GitCaseSensitivity.css";

function GitCaseSensitivity() {
  return (
    <section className="git-case-card">
      <h2>Учёт регистра в Git</h2>
      <p>
        На локальной машине и на GitHub важно, чтобы название файла совпадало
        точно по регистру с импортом, иначе при деплое или на Linux-серверах
        компонент не найдётся.
      </p>

      <div className="git-instructions">
        <h3>Инструкция по исправлению:</h3>
        <ol>
          <li>
            Выполните команду: <code>git config core.ignoreCase false</code>
          </li>
          <li>
            Переименуйте файл в любой временный (например, <code>MyName</code> в{" "}
            <code>tempName</code>)
          </li>
          <li>Закоммитьте это изменение</li>
          <li>
            Верните правильное имя (например, <code>MyName</code>)
          </li>
          <li>
            Закоммитьте финальный вариант — теперь Git точно увидит разницу
          </li>
        </ol>
      </div>

      <p className="git-warning">
        <strong>Важно:</strong> Windows часто игнорирует разницу между
        "Component" и "component", но Vercel и Netlify этого не простят!
      </p>
    </section>
  );
}

export default GitCaseSensitivity;
