/*   import React, { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from './message.module.css';
import './Navbar.css';




const Calendar = () => {
  const [events, setEvents] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {

    const fetchEvents = async () => {
      try {
        // Загрузка принятых событий
        const token1 = localStorage.getItem('token')
        const response = await axios.post('https://ipa-8w10.onrender.com/events_docs', {"token":token1});
        const acceptedEvents = response.data.map(event => ({ ...event }));
      
        // Загрузка предложенных событий
        const suggestedResponse = await axios.post('https://ipa-8w10.onrender.com/suggested_events',{"token":token1});
        const  suggestedEvents= suggestedResponse.data.map(event => ({ ...event, color: '#FFA500' }));
   
        // Объединение событий
        setEvents([...acceptedEvents, ...suggestedEvents]);
      } catch (error) {
        
        console.error('Ошибка при получении данных о событиях', error);
      } 
    }; 

    fetchEvents();
  }, []);
  
  const handleDateClick = (arg) => {
    console.log("Дата клика", arg.dateStr);
  };

  const handleEventClick = (clickInfo) => {
    // Проверяем, что цвет события жёлтый
    if (clickInfo.event.backgroundColor === '#FFA500') { 
      setSelectedEvent(clickInfo.event);
      setModalOpen(true);
    } else {
      
      console.log('Это событие уже принято, действие не требуется.');
    }
  };

  const Window = ({ event, closeModal }) => {
    const handleAccept = async () => {
      try {
        const response = await axios.post(`https://ipa-8w10.onrender.com/conf`, {"token":localStorage.getItem('token') ,"idd":event.id});
   
        closeModal();
      } catch (error) {
        console.error('Ошибка при принятии события:', error);

      }
    };
    const handleReject = async () => {
      try {
        const response = await axios.post(`https://ipa-8w10.onrender.com/reject`, {"token":localStorage.getItem('token') ,"idd":event.id});

        console.log(response.data); 
        closeModal();
      } catch (error) {
        console.error('Ошибка при отказе от события:', error);

      }
    };
  
         


    const formatDate = (dateStr) => {
      const date = new Date(dateStr);
      return date.toLocaleString('ru', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
    };
  
    return (
      <>
        <div className="modalBackground">
      <div className={styles.gridS}>
        <div className={styles.block}>
          <div className={styles.name}>Cобытие: {event.title}   {event.extendedProps.username}</div>
         
          <div className={styles.time}>
            Time: {event.allDay ? 'Весь день' : `${formatDate(event.start)}${event.end ? ` - ${formatDate(event.end)}` : ''}`}
          </div>
          <div className={styles.btnGroup}>
          <button className={styles.btn} onClick={handleAccept}><span>Accept</span></button>
            <button className={styles.btn2} onClick={handleReject}><span>Reject</span></button>
          </div>
        </div>
      </div>
    </div>
      </>
    );
  };
  

  return (
    <>
<style>
      {`
        .fc-event {
          cursor: pointer;
        }
      `}
    </style>
 
       <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          start: "today prev,next",
          center: "title",
          end: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        height={"90vh"}
        events={events}
        eventClick={handleEventClick} 
        
      />

 {modalOpen && <Window event={selectedEvent} closeModal={() => setModalOpen(false)} />}
    </>
  );
};
export default Calendar; */ 

 /* import React, { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from './message.module.css';
import './Navbar.css';

const Calendar = () => {
  const [events, setEvents] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const navigate = useNavigate();

  // Функция для нормализации формата даты
  const normalizeDateTime = (dateTimeString) => {
    if (!dateTimeString) return null;
    
    try {
      // Заменяем пробел на T если он есть
      let normalizedString = dateTimeString.replace(' ', 'T');
      
      // Парсим дату и время
      const [datePart, timePart] = normalizedString.split('T');
      const [year, month, day] = datePart.split('-');
      const [hour, minute, second = '00'] = timePart.split(':');
      
      // Форматируем каждую часть с ведущими нулями
      const formattedDate = [
        year,
        month.padStart(2, '0'),
        day.padStart(2, '0')
      ].join('-');
      
      const formattedTime = [
        hour.padStart(2, '0'),
        minute.padStart(2, '0'),
        second.padStart(2, '0')
      ].join(':');
      
      const isoString = `${formattedDate}T${formattedTime}`;
      
      // Проверяем валидность даты
      const date = new Date(isoString);
      if (isNaN(date.getTime())) {
        throw new Error('Invalid date');
      }
      
      return date.toISOString();
    } catch (error) {
      console.error('Ошибка парсинга даты:', dateTimeString, error);
      return null;
    }
  };

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const token1 = localStorage.getItem('token');
        console.log('Token:', token1);
        if (!token1) {
          console.error('No token found in localStorage');
          return;
        }

        console.log('Sending request with token:', token1);
        
        // Получаем принятые события
        const response = await axios.post('https://ipa-8w10.onrender.com/events_docs', 
          { "token": token1 }, 
          { headers: { 'Content-Type': 'application/json' } }
        );
        
        console.log('Raw accepted events:', response.data);
        
        const acceptedEvents = response.data.map(event => {
          const startDate = normalizeDateTime(event.start);
          const endDate = normalizeDateTime(event.end);
          
          if (!startDate) {
            console.warn('Пропущено событие с невалидной датой начала:', event);
            return null;
          }
          
          return {
            ...event,
            start: startDate,
            end: endDate,
          };
        }).filter(event => event !== null); // Убираем null события

        // Получаем предложенные события
        const suggestedResponse = await axios.post('https://ipa-8w10.onrender.com/suggested_events', 
          { "token": token1 }, 
          { headers: { 'Content-Type': 'application/json' } }
        );
        
        console.log('Raw suggested events:', suggestedResponse.data);
        
        const suggestedEvents = suggestedResponse.data.map(event => {
          const startDate = normalizeDateTime(event.start);
          const endDate = normalizeDateTime(event.end);
          
          if (!startDate) {
            console.warn('Пропущено предложенное событие с невалидной датой начала:', event);
            return null;
          }
          
          return {
            ...event,
            start: startDate,
            end: endDate,
            color: '#FFA500',
          };
        }).filter(event => event !== null); // Убираем null события

        const allEvents = [...acceptedEvents, ...suggestedEvents];
        setEvents(allEvents);
        console.log('Events set in state:', allEvents);
      } catch (error) {
        console.error('Ошибка при получении данных о событиях', {
          message: error.message,
          response: error.response ? error.response.data : 'No response data',
          status: error.response ? error.response.status : 'Unknown',
          stack: error.stack
        });
      }
    };
    
    fetchEvents();
  }, []);

  const handleDateClick = (arg) => {
    console.log("Дата клика", arg.dateStr);
  };

  const handleEventClick = (clickInfo) => {
    if (clickInfo.event.backgroundColor === '#FFA500') {
      setSelectedEvent(clickInfo.event);
      setModalOpen(true);
    } else {
      console.log('Это событие уже принято, действие не требуется.');
    }
  };

  const Window = ({ event, closeModal }) => {
    const handleAccept = async () => {
      try {
        const response = await axios.post(`https://ipa-8w10.onrender.com/conf`, { 
          "token": localStorage.getItem('token'), 
          "idd": event.id 
        });
        console.log('Событие принято:', response.data);
        closeModal();
        // Перезагружаем события после принятия
        window.location.reload();
      } catch (error) {
        console.error('Ошибка при принятии события:', error);
      }
    };
    
    const handleReject = async () => {
      try {
        const response = await axios.post(`https://ipa-8w10.onrender.com/reject`, { 
          "token": localStorage.getItem('token'), 
          "idd": event.id 
        });
        console.log('Событие отклонено:', response.data);
        closeModal();
        // Перезагружаем события после отклонения
        window.location.reload();
      } catch (error) {
        console.error('Ошибка при отказе от события:', error);
      }
    };

    const formatDate = (dateStr) => {
      try {
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) {
          return 'Невалидная дата';
        }
        return date.toLocaleString('ru', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric', 
          hour: '2-digit', 
          minute: '2-digit' 
        });
      } catch (error) {
        console.error('Ошибка форматирования даты:', dateStr, error);
        return 'Ошибка даты';
      }
    };

    return (
      <>
        <div className="modalBackground">
          <div className={styles.gridS}>
            <div className={styles.block}>
              <div className={styles.name}>
                Событие: {event.title} {event.extendedProps?.username || ''}
              </div>
              <div className={styles.time}>
                Time: {event.allDay 
                  ? 'Весь день' 
                  : `${formatDate(event.start)}${event.end ? ` - ${formatDate(event.end)}` : ''}`
                }
              </div>
              <div className={styles.btnGroup}>
                <button className={styles.btn} onClick={handleAccept}>
                  <span>Accept</span>
                </button>
                <button className={styles.btn2} onClick={handleReject}>
                  <span>Reject</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  };

  return (
    <>
      <style>
        {`
          .fc-event {
            cursor: pointer;
          }
        `}
      </style>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          start: "today prev,next",
          center: "title",
          end: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        height={"90vh"}
        events={events}
        eventClick={handleEventClick}
      />
      {modalOpen && <Window event={selectedEvent} closeModal={() => setModalOpen(false)} />}
    </>
  );
};

export default Calendar;  
 */

  import React, { useState, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import ruLocale from "@fullcalendar/core/locales/ru";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import styles from './message.module.css';
import './Navbar.css';

const Calendar = () => {
  const [events, setEvents] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const navigate = useNavigate();

  // Функция для нормализации формата даты
  const normalizeDateTime = (dateTimeString) => {
    if (!dateTimeString) return null;
    
    try {
      // Заменяем пробел на T если он есть
      let normalizedString = dateTimeString.replace(' ', 'T');
      
      // Парсим дату и время
      const [datePart, timePart] = normalizedString.split('T');
      const [year, month, day] = datePart.split('-');
      const [hour, minute, second = '00'] = timePart.split(':');
      
      // Форматируем каждую часть с ведущими нулями
      const formattedDate = [
        year,
        month.padStart(2, '0'),
        day.padStart(2, '0')
      ].join('-');
      
      const formattedTime = [
        hour.padStart(2, '0'),
        minute.padStart(2, '0'),
        second.padStart(2, '0')
      ].join(':');
      
      const isoString = `${formattedDate}T${formattedTime}`;
      
      // Проверяем валидность даты
      const date = new Date(isoString);
      if (isNaN(date.getTime())) {
        throw new Error('Invalid date');
      }
      
      return date.toISOString();
    } catch (error) {
      console.error('Ошибка парсинга даты:', dateTimeString, error);
      return null;
    }
  };

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const token1 = localStorage.getItem('token');
        console.log('Token:', token1);
        if (!token1) {
          console.error('No token found in localStorage');
          return;
        }

        console.log('Sending request with token:', token1);
        
        // Получаем принятые события
        const response = await axios.post('https://ipa-8w10.onrender.com/events_docs', 
          { "token": token1 }, 
          { headers: { 'Content-Type': 'application/json' } }
        );
        
        console.log('Raw accepted events:', response.data);
        
        const acceptedEvents = response.data.map(event => {
          const startDate = normalizeDateTime(event.start);
          const endDate = normalizeDateTime(event.end);
          
          if (!startDate) {
            console.warn('Пропущено событие с невалидной датой начала:', event);
            return null;
          }
          
          return {
            ...event,
            start: startDate,
            end: endDate,
          };
        }).filter(event => event !== null); // Убираем null события

        // Получаем предложенные события
        const suggestedResponse = await axios.post('https://ipa-8w10.onrender.com/suggested_events', 
          { "token": token1 }, 
          { headers: { 'Content-Type': 'application/json' } }
        );
        
        console.log('Raw suggested events:', suggestedResponse.data);
        
        const suggestedEvents = suggestedResponse.data.map(event => {
          const startDate = normalizeDateTime(event.start);
          const endDate = normalizeDateTime(event.end);
          
          if (!startDate) {
            console.warn('Пропущено предложенное событие с невалидной датой начала:', event);
            return null;
          }
          
          return {
            ...event,
            start: startDate,
            end: endDate,
            color: '#FFA500',
          };
        }).filter(event => event !== null); // Убираем null события

        const allEvents = [...acceptedEvents, ...suggestedEvents];
        setEvents(allEvents);
        console.log('Events set in state:', allEvents);
      } catch (error) {
        console.error('Ошибка при получении данных о событиях', {
          message: error.message,
          response: error.response ? error.response.data : 'No response data',
          status: error.response ? error.response.status : 'Unknown',
          stack: error.stack
        });
      }
    };
    
    fetchEvents();
  }, []);

  const handleDateClick = (arg) => {
    console.log("Дата клика", arg.dateStr);
  };

  const handleEventClick = (clickInfo) => {
    if (clickInfo.event.backgroundColor === '#FFA500') {
      setSelectedEvent(clickInfo.event);
      setModalOpen(true);
    } else {
      console.log('Это событие уже принято, действие не требуется.');
    }
  };

  const Window = ({ event, closeModal }) => {
  const handleAccept = async () => {
    try {
      const response = await axios.post(`https://ipa-8w10.onrender.com/conf`, { 
        "token": localStorage.getItem('token'), 
        "idd": event.id 
      });
      console.log('Событие принято:', response.data);
      closeModal();
      window.location.reload();
    } catch (error) {
      console.error('Ошибка при принятии события:', error);
    }
  };
  
  const handleReject = async () => {
    try {
      const response = await axios.post(`https://ipa-8w10.onrender.com/reject`, { 
        "token": localStorage.getItem('token'), 
        "idd": event.id 
      });
      console.log('Событие отклонено:', response.data);
      closeModal();
      window.location.reload();
    } catch (error) {
      console.error('Ошибка при отказе от события:', error);
    }
  };

  const formatDate = (dateStr) => {
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) {
        return 'Невалидная дата';
      }
      return date.toLocaleString('ru', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric', 
        hour: '2-digit', 
        minute: '2-digit' 
      });
    } catch (error) {
      console.error('Ошибка форматирования даты:', dateStr, error);
      return 'Ошибка даты';
    }
  };

  return (
    <>
      <div className="modalBackground">
        <div className={styles.gridS}>
          <div className={styles.block}>
            {/* Кнопка закрытия с иконкой крестика */}
            <button className={styles.closebtn} onClick={closeModal} title="Закрыть">
           <svg viewBox="0 0 16 16">
            <path d="M.293.293a1 1 0 011.414 0L8 6.586 14.293.293a1 1 0 111.414 1.414L9.414 8l6.293 6.293a1 1 0 01-1.414 1.414L8 9.414l-6.293 6.293a1 1 0 01-1.414-1.414L6.586 8 .293 1.707a1 1 0 010-1.414z" />
          </svg>
            </button>
            
            <div className={styles.name}>
              Запрос на запись: {event.extendedProps?.username || ''}
            </div>
            <div className={styles.time}>
              Время: {event.allDay 
                ? 'Весь день' 
                : `${formatDate(event.start)}${event.end ? ` - ${formatDate(event.end)}` : ''}`
              }
            </div>
            <div className={styles.btnGroup}>
              <button className={styles.btn} onClick={handleAccept}>
                <span>Принять</span>
              </button>
              <button className={styles.btn2} onClick={handleReject}>
                <span>Отклонить</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
  return (
    <>
      <style>
        {`
          .fc-event {
            cursor: pointer;
          }
        `}
      </style>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        locale={ruLocale}
        headerToolbar={{
          start: "today prev,next",
          center: "title",
          end: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        buttonText={{
          today: 'Сегодня',
          month: 'Месяц',
          week: 'Неделя',
          day: 'День'
        }}
        height={"90vh"}
        events={events}
        eventClick={handleEventClick}
      />
      {modalOpen && <Window event={selectedEvent} closeModal={() => setModalOpen(false)} />}
    </>
  );
};

export default Calendar; 
 