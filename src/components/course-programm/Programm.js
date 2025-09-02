import React, { useState } from 'react';
import './prog.css'

const blocks = [
  {
    id: 1,
    title: 'Блок 1: Введение и основы HTML (Уроки 1-10)',
    plan: [
      'Введение в веб-разработку. Что такое HTML, CSS, JS?',
      'Структура HTML-документа. Теги <html>, <head>, <body>',
      'Текстовые теги: заголовки, параграфы, списки',
      'Ссылки и изображения',
      'Таблицы',
      'Формы: поля ввода, кнопки, чекбоксы, радиокнопки',
      'Атрибуты тегов. Семантические теги',
      'Вложенность и структура HTML',
      'Практика: создание простой страницы-портфолио',
      'Введение в валидацию HTML и инструменты разработчика',
    ],
  },
  {
    id: 2,
    title: 'Блок 2: Основы CSS (Уроки 11-20)',
    plan: [
      'Что такое CSS. Подключение CSS к HTML',
      'Селекторы, свойства, значения',
      'Цвета, шрифты, текст',
      'Отступы: margin и padding',
      'Границы и фон',
      'Блочная модель',
      'Работа с изображениями и иконками',
      'Псевдоклассы и псевдоэлементы',
      'Flexbox: основы верстки',
      'Практика: стилизация страницы-портфолио',
    ],
  },
  {
    id: 3,
    title: 'Блок 3: Основы JavaScript (Уроки 21-30)',
    plan: [
      'Введение в JavaScript. Подключение к HTML',
      'Переменные, типы данных',
      'Операторы и выражения',
      'Условия: if, else, switch',
      'Циклы: for, while',
      'Функции',
      'Массивы и объекты',
      'Взаимодействие с HTML: DOM',
      'Обработка событий',
      'Практика: интерактивная форма на странице',
    ],
  },
  {
    id: 4,
    title: 'Блок 4: Итоговый проект и закрепление (Уроки 31-35)',
    plan: [
      'Планирование итогового мини-проекта (лендинг, визитка, блог)',
      'Верстка структуры проекта (HTML)',
      'Стилизация проекта (CSS)',
      'Добавление интерактивности (JS)',
      'Публикация проекта и разбор ошибок',
    ],
  },
];

const CourseProgram = () => {
  const [openBlockId, setOpenBlockId] = useState(null);

  const toggleBlock = (id) => {
    setOpenBlockId(prev => (prev === id ? null : id));
  };

  return (
    <div className="course-program" id='programma'>
      {blocks.map(({ id, title, plan }) => {
        const isOpen = openBlockId === id;
        return (
          <div
            key={id}
            className="prog__card"
            onClick={() => toggleBlock(id)}
            style={{ cursor: 'pointer' }}
          >
            <h1 className="titleBlock">{title}</h1>

            <div className={`acord ${isOpen ? 'acord--open' : ''}`}>
              
              <ol className="plan-list">
                {plan.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ol>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CourseProgram;