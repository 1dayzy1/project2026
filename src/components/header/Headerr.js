import React from 'react'
import './header.css'
function Headerr() {
  return (
    <div className='header'>


        <div className='topBlock'>
            <h1 className='logo'>Course HTML</h1>

            <ul className='listNav'>

                <li ><a href='#int' className='itemList'>ДЛЯ КОГО?</a></li>
                <li ><a href='#programma' className='itemList'>ЧТО БУДЕТ НА ИНТЕНСИВЕ?</a></li>
                <li ><a href='' className='itemList'>О ЮЛИИ</a></li>
                <li ><a href='' className='itemList'>ТАРИФЫ</a></li>
                
            </ul>
        </div>

        <div className='bottomBlock'>

            <div className='leftBlock'>

                <h1 className='textWorld'>ПЕРВЫЙ В МИРЕ ИНТЕНСИВ
                </h1>

                <h1 className='textFast'>ПО БЫСТРОМУ <br/> СОЗДАНИЮ САЙТОВ<br/>
                НА HTML, CSS И JAVASCRIPT</h1>


                <p className='info'>ХОЧЕШЬ НАУЧИТЬСЯ ДЕЛАТЬ САЙТЫ С НУЛЯ? <br/>
                Присоединяйся к интенсиву и научись этому!</p>

                <div className='containerBtn'>

                    <div className='headerBtn'>ЗАПИСАТЬСЯ</div>
                    <div className='headerBtn2'><a href='' className='textLink'>ПРОГРАММА</a></div>
               
                </div>


            </div>



            <div className='rightBlock'>

                <img width={650} height={420}  src='./img/img.png'/>
            </div>

        </div>
      
    </div>
  )
}

export default Headerr
