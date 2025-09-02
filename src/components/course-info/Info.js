import React from "react";
import "./info.css";
function Info() {
  return (
    <div className="info">
      <h1 className="courseCenter">НА ИНТЕНСИВЕ ТЕБЯ ЖДЕТ</h1>

      <div className="container-info">
        <div className="cardInfo">

          <p className="courseText">🎓 <span className="first">35 УРОКОВ</span> с подробными объяснениями <br /> и домашними заданиями</p>

        </div>

        <div className="cardInfo">

        <p className="courseText">💻 <span className="first">ОНЛАЙН-ВСТРЕЧИ</span> для обсуждения вопросов  <br /> и разбора сложных тем</p>

        </div>

        <div className="cardInfo">

        <p className="courseText">🤝 <span className="first">Активное</span> комьюнити для <br />  обмена опытом и поддержки</p>

        </div>
      </div>


      <section class="course-about">
  <h2 class="course-about__title">О курсе</h2>
  <div class="course-about__content">
    <p>За время обучения ты освоишь <strong>HTML, CSS и JavaScript</strong> — от основ до продвинутых техник. Мы не просто изучаем теорию, а сразу применяем знания на практике, создавая реальные проекты, которые можно добавить в портфолио.</p>

    <p>Курс построен так, чтобы каждый шаг был понятен и доступен, даже если ты начинающий. Ты получишь не только технические навыки, но и научишься работать с современными инструментами и методологиями веб-разработки.</p>

    <p>В процессе обучения тебя ждут:</p>
    <ul>
      <li>35 подробных уроков с практическими заданиями</li>
      <li>Регулярные онлайн-встречи для разбора вопросов и обмена опытом</li>
      <li>Создание 3 полноценных проектов, которые станут основой твоего портфолио</li>
      <li>Поддержка преподавателя и комьюнити единомышленников</li>
    </ul>

    <p>Этот курс — твой первый шаг к профессии веб-разработчика, которая открывает множество возможностей в IT-сфере.</p>
  </div>
</section>
      
    </div>
  );
}

export default Info;
