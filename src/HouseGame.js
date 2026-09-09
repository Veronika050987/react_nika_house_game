import React, { useState } from 'react';
import './HouseGame.css';
import control from './img/control.png';
import drawing from './img/drawing.png';
import housik from './img/housik.png';
import html from './img/html.png';
import html2 from './img/html2.png';
import css from './img/css.png';
import web from './img/web.png';

const translations = {
    "Построй дом с " : "Build a house with ",
    " и измени с помощью" : " and modify it with",
    "Наведи мышку на чертеж слева, чтобы узнать структуру HTML. Раскрась дом с помощью кнопок CSS снизу." : "Hover your mouse over the drawing on the left to see the HTML structure. Color the house using the CSS buttons below.",
    "Чертёж" : "Drawing",
    "Крыша (голова)" : "Roof (head)",
    "Крыша это тег <head>. Там хранятся важные настройки и голова дома." : "Roof is a <head> tag. It stores important settings and the head of the house.",
    "Стены это тег <body>. Это главное тело дома, где происходят все события." : "Walls is a <body> tag. This is the main house body where everything happends.",
    "Стены (тело)" : "Walls (body)",
    "Фундамент это тег <footer>. Наша опора и ноги дома." : "Foundation is a <footer> tag. This is our base and house feet.",
    "Фундамент (ноги)" : "Foundation (feet)",
    "Твой дом (" : "Your house (",
    " страница)" : " page)",
    "Пульт управления" : "Control panel",
    "Цвет крыши:" : "Roof color:",
    "Красный" : "Red",
    "Синий" : "Blue",
    "Зелёный" : "Green",
    "Цвет стен:" : "Walls color:",
    "Жёлтый" : "Yellow",
    "Фиолетовый" : "Violet",
    "Оранжевый" : "Orange",
    "Включить день" : "Switch on day",
    "Включить ночь" : "Switch on night"
}

export default function HouseGame() {
  const [isEnglish, setIsEnglish] = useState(false);

  const t = (text) => (isEnglish && translations[text] ? translations[text] : text);
  // Состояния для CSS стилей

  const [houseColor, setHouseColor] = useState('#f1c40f'); // цвет стен

  const [roofColor, setRoofColor] = useState('#e74c3c'); // цвет крыши

  const [isNight, setIsNight] = useState(false); // режим день/ночь
 
  // Состояние для подсказки чертежа (HTML)

  const [hoveredPart, setHoveredPart] = useState('');
 
  // Стили

  const styles = {

    container: {

      maxWidth: '800px',

      margin: '0 auto',

      textAlign: 'center',

      backgroundColor: isNight ? '#2c3e50' : '#E0FFFF',

      color: isNight ? '#ffffff' : '#333333',

      borderRadius: '15px',

      transition: 'all 0.5s ease',

    },

    blueprint: {

      border: '3px dashed #3498db',

      padding: '20px',

      borderRadius: '10px',

      backgroundColor: isNight ? '#34495e' : '#ffffff',

      width: '310px',

    },

roof: {
  // 1. Увеличиваем размеры, чтобы вместить 4 строки кода
  width: '320px',             // Сделали пошире, чтобы <meta> не переносился
  height: '140px',            // Сделали повыше, чтобы влезло 4 строчки
  backgroundColor: roofColor, // Цвет переносим из borderBottom
  
  // 2. Превращаем прямоугольник в треугольник
  clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)', 

  // 3. Позиционируем текст в нижней (самой широкой) части крыши
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-end',     // Опускаем блок кода вниз
  paddingBottom: '12px',      // Небольшой отступ от нижнего края крыши
  
  // 4. Ваша плавная анимация
  transition: 'all 0.3s ease',
},

roofContent: {
  color: '#191970',           // Белый цвет кода (можно заменить на любой другой)
  fontFamily: 'monospace',    // Моноширинный шрифт, как в редакторе кода
  fontSize: '11px',           // Компактный размер, чтобы всё точно влезло
  fontWeight: 'bold',
  lineHeight: '1.4',          // Комфортный отступ между строками кода
  textAlign: 'left',          // Выравнивание кода по левому краю внутри блока
  display: 'flex',
  flexDirection: 'column',    // Строки будут идти друг за другом сверху вниз
},

  walls: {
  width: '200px',
  height: '160px',
  backgroundColor: houseColor,
  position: 'relative', // Важно: удерживает абсолютные элементы внутри стен
  transition: 'all 0.3s ease',
  display: 'flex',
  flexDirection: 'column', 
  justifyContent: 'space-between', // Распределяет текст по верхней и нижней частям
  padding: '12px 0',               // Внутренние отступы, чтобы текст не прилипал к краям
  boxSizing: 'border-box',
  
  // Стили для текста, чтобы он выглядел аккуратно
  color: '#ffffff', 
  fontFamily: 'monospace',
  fontSize: '13px',
  fontWeight: 'bold',
  alignItems: 'center', // Центрируем строчки текста по горизонтали
},

window: {
  width: '50px',
  height: '50px',
  backgroundColor: isNight ? '#f39c12' : '#e0e0e0',
  border: '4px solid #7f8c8d',
  borderRadius: '5px',
  
  // Абсолютное позиционирование намертво ставит окно в центр, 
  // и текст теперь будет обтекать его сверху и снизу
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)', // Идеальное центрирование
  zIndex: 1, // Окно гарантированно будет выше фона стен
},

    controls: {

      marginTop: '10px',

      padding: '2px',

      backgroundColor: isNight ? '#191970' : '#FAEBD7',

      borderRadius: '10px',

    },

    button: {

      padding: '10px 15px',

      margin: '5px',

      border: 'none',

      borderRadius: '5px',

      cursor: 'pointer',

      fontWeight: 'bold',

    }
  };
 
  return (
<div style={styles.container}>
<button className='language' onClick={() => setIsEnglish(!isEnglish)}>
                {isEnglish ? "Русский" : "English"}
            </button>
<h1 className='header'>{t('Построй дом с ')} 
  <img src={html} width={75} height={34} alt="HTML"/> 
  {t(' и измени с помощью')}
  <img src={css} width={65} height={34} alt="CSS"/> 
</h1>
<p className='text'>
  {t('Наведи мышку на чертеж слева, чтобы узнать структуру HTML. Раскрась дом с помощью кнопок CSS снизу.')}
</p>
 
      <div className='gameZone'>

        {/* ЧЕРТЕЖ (HTML) */}
<div style={styles.blueprint}>
<h3 className='drawing'>
  <img src={html2} width={75} height={34} alt="HTML2"/> 
  {t('Чертёж')}
  <img src={drawing} width={34} height={34} alt="Drawing"/> 
  </h3>
<div 

            className='blueprintPart'

            onMouseEnter={() => setHoveredPart(t('Крыша это тег <head>. Там хранятся важные настройки и голова дома.'))}

            onMouseLeave={() => setHoveredPart('')}
>

            {t('Крыша (голова)')}
</div>
 
          <div 

            className='blueprintPart'

            onMouseEnter={() => setHoveredPart(t('Стены это тег <body>. Это главное тело дома, где происходят все события.'))}

            onMouseLeave={() => setHoveredPart('')}
>

            {t('Стены (тело)')}
</div>
 
          <div 

            className='blueprintPart'

            onMouseEnter={() => setHoveredPart(t('Фундамент это тег <footer>. Наша опора и ноги дома.'))}

            onMouseLeave={() => setHoveredPart('')}
>

            {t('Фундамент (ноги)')}
</div>
 
          <div className='infoBox'>

            {hoveredPart}
</div>
</div>
 
        {/* ВИЗУАЛИЗАЦИЯ ДОМА */}
<div className='houseContainer'>
<h3 className='drawing'>
  <img src={housik} width={30} height={30} alt='House'/>
  {t('Твой дом (')}
  <img src={web} width={60} height={30} alt='Web'/>
  {t(' страница)')}
  </h3>
<div style={styles.roof}>
  <div style={styles.roofContent}>
      <span>&lt;head&gt;</span>
      <span>&lt;meta&gt; charset="utf-8" /&gt;</span>
      <span>&lt;title&gt;WebForms&gt;title&gt;</span>
      <span>&lt;/head&gt;</span>
    </div>
</div>
<div div style={styles.walls}>
  <span>&lt;body&gt;</span>
    <span>&lt;h1&gt;WebForms&lt;/h1&gt;</span>
  <span>&lt;/body&gt;</span>
<div style={styles.window}></div>
</div>
<div className='foundation'>
  <span>&lt;footer&gt;</span>
        <span>&lt;p&gt;Copyright &copy; &mdash; {new Date().getFullYear()};&lt;/p&gt;</span>
  <span>&lt;/footer&gt;</span>
</div>
</div>
</div>
 
      {/* УПРАВЛЕНИЕ (CSS) */}
<div style={styles.controls}>
<h3 className='drawing'>
   <img src={control} width={30} height={40} alt='Control'/>
  {t('Пульт управления')}
  <img src={css} width={60} height={30} alt="CSS"/>
  </h3>
<div>
<span style={{ marginRight: '10px' }}>{t('Цвет крыши:')}</span>
<button style={{ ...styles.button, backgroundColor: '#e74c3c', color: 'white' }} onClick={() => setRoofColor('#e74c3c')}>{t('Красный')}</button>
<button style={{ ...styles.button, backgroundColor: '#f1c40f', color: 'white' }} onClick={() => setRoofColor('#f1c40f')}>{t('Жёлтый')}</button>
<button style={{ ...styles.button, backgroundColor: '#2ecc71', color: 'white' }} onClick={() => setRoofColor('#2ecc71')}>{t('Зелёный')}</button>
</div>
 
        <div style={{ marginTop: '10px' }}>
<span style={{ marginRight: '10px' }}>{t('Цвет стен:')}</span>
<button style={{ ...styles.button, backgroundColor: '#0000FF', color: 'white' }} onClick={() => setHouseColor('#0000FF')}>{t('Синий')}</button>
<button style={{ ...styles.button, backgroundColor: '#9b59b6', color: 'white' }} onClick={() => setHouseColor('#9b59b6')}>{t('Фиолетовый')}</button>
<button style={{ ...styles.button, backgroundColor: '#e67e22', color: 'white' }} onClick={() => setHouseColor('#e67e22')}>{t('Оранжевый')}</button>
</div>
 
        <div style={{ marginTop: '15px' }}>
<button 

            style={{ ...styles.button, backgroundColor: isNight ? '#f1c40f' : '#2c3e50', color: isNight ? '#191970' : '#fff' }} 

            onClick={() => setIsNight(!isNight)}
>

            {isNight ? `☀️ ${t('Включить день')}` : `🌙 ${t('Включить ночь')}`}
</button>
</div>
</div>
</div>

  );

}