import React from 'react'
import './int.css'

function Intensiv() {
  return (
    <div id='int'>
      <h1 className='bigText'>ТЕБЕ НА ИНТЕНСИВ ЕСЛИ ТЫ</h1>

    <div className='container-card'>

        <div className='card'>

            {/* <img className='icon' src='./img/icon.png'/> */}

            <p className='description'>Основы HTML,<br/> CSS и JavaScript<br/> <span className='greyText'>для начинающих</span></p>

        </div>

        <div className='card'>

            {/* <img className='icon' src='./img/icon.png'/> */}
            
            <p className='description'>Создание <span className='greyText'>адаптивных<br/> сайтов</span> с помощью CSS</p>

        </div>

        <div className='card'>

            {/* <img className='icon' src='./img/icon.png'/> */}

            <p className='description'>Интерактивные элементы<br/><span className='greyText'> на JavaScript</span></p>

        </div>

    </div>


    <div className='req'>


    <p className='textInfo'>ЗАРЯДИСЬ ЭНЕРГИЕЙ И СТАНЬ САМЫМ <br/> ЗНАМЕНИТЫМ МАСТЕРОМ СВОЕГО ГОРОДА</p>

<button className='btn1'>ЗАПИСАТЬСЯ</button>

    </div>
   

    </div>
  )
}

export default Intensiv
