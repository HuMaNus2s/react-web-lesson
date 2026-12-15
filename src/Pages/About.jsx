function About() {
  return (
    <section className="container" style={{ maxWidth: '720px' }}>
      <h2 className="fw-bold fs-4">О проекте</h2>
      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <p className="card-text mb-4">
            Пространство для публикаций, общения и сохранения постов, которые хочется перечитать.
          </p>
          <h3 className="fw-bold fs-5 mb-3">Возможности</h3>
          <div className="table-responsive">
            <table className="about-table mb-0">
              <tbody>
                <tr>
                  <th scope="row">Лента</th>
                  <td>Публикации, поиск и фильтрация постов</td>
                </tr>
                <tr>
                  <th scope="row">Общение</th>
                  <td>Лайки и комментарии к постам</td>
                </tr>
                <tr>
                  <th scope="row">Избранное</th>
                  <td>Сохранение интересных публикаций</td>
                </tr>
                <tr>
                  <th scope="row">Профиль</th>
                  <td>Настройка имени, возраста и аватара</td>
                </tr>
                <tr>
                  <th scope="row">Хранение данных</th>
                  <td>Публикации, реакции и настройки сохраняются в браузере</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;