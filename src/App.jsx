import React, { useState } from 'react';

// Шаг 1. Исходные данные.
// Создаем простой список фильмов, который покажем при первом запуске приложения.
// Каждый фильм — это объект с уникальным номером (id), названием (title) и числом лайков (likes).
const INITIAL_MOVIES = [
  { id: 1, title: 'Интерстеллар', likes: 5 },
  { id: 2, title: 'Унесённые призраками', likes: 3 },
  { id: 3, title: 'Матрица', likes: 4 }
];

function App() {
  // Шаг 2. Состояние компонента (State).
  // В React обычные переменные не обновляют экран при изменении. Для этого используется useState.
  // useState возвращает массив из двух элементов:
  // 1. Текущее значение состояния (например, movies).
  // 2. Функция для обновления этого состояния (например, setMovies).
  
  // movies — хранит наш список фильмов. При его изменении через setMovies экран автоматически перерисуется.
  const [movies, setMovies] = useState(INITIAL_MOVIES);

  // newMovieTitle — хранит текст, который пользователь вводит в поле ввода для нового фильма.
  const [newMovieTitle, setNewMovieTitle] = useState('');

  // Шаг 3. Функции-обработчики событий.

  // Функция для добавления нового фильма
  const handleAddMovie = (event) => {
    // Предотвращаем стандартное поведение формы (перезагрузку страницы)
    event.preventDefault();

    // Проверяем, что название не пустое
    if (newMovieTitle.trim() === '') {
      alert('Пожалуйста, введите название фильма!');
      return;
    }

    // Создаем объект нового фильма
    const newMovie = {
      id: Date.now(), // Уникальный id на основе текущего времени в миллисекундах
      title: newMovieTitle.trim(),
      likes: 0 // У нового фильма изначально 0 лайков
    };

    // Обновляем состояние списка фильмов.
    // В React нельзя изменять массив напрямую (например, movies.push(newMovie) не сработает).
    // Мы должны передать НОВЫЙ массив в функцию setMovies.
    // Синтаксис [...movies, newMovie] берет все старые фильмы и добавляет новый в конец.
    setMovies([...movies, newMovie]);

    // Очищаем поле ввода после добавления
    setNewMovieTitle('');
  };

  // Функция для лайка фильма
  const handleLikeMovie = (id) => {
    // Чтобы изменить лайки конкретного фильма, мы проходим по всему списку с помощью метода map().
    // map() создает новый массив на основе старого.
    const updatedMovies = movies.map((movie) => {
      if (movie.id === id) {
        // Если нашли фильм с нужным id, возвращаем новый объект фильма с увеличенным количеством лайков.
        return { ...movie, likes: movie.likes + 1 };
      }
      // Остальные фильмы оставляем без изменений
      return movie;
    });

    // Сохраняем обновленный массив в состояние
    setMovies(updatedMovies);
  };

  // Функция для удаления фильма
  const handleDeleteMovie = (id) => {
    // Метод filter() оставляет в массиве только те элементы, которые подходят под условие.
    // Мы оставляем все фильмы, кроме того, у которого id равен удаляемому.
    const updatedMovies = movies.filter((movie) => movie.id !== id);
    
    // Сохраняем отфильтрованный массив в состояние
    setMovies(updatedMovies);
  };

  // Шаг 4. Вспомогательные вычисления.
  // Считаем общее количество лайков у всех фильмов.
  // Метод reduce() складывает лайки всех фильмов в массиве.
  const totalLikes = movies.reduce((sum, movie) => sum + movie.likes, 0);

  // Шаг 5. Отрисовка интерфейса (JSX).
  // JSX позволяет писать HTML-подобный код прямо в JavaScript.
  return (
    <div className="app-container">
      {/* Главный заголовок сайта */}
      <header className="header">
        <h1>🍿 Мой Список Фильмов</h1>
        <p className="subtitle">Простое приложение для изучения React</p>
      </header>

      {/* Статистика */}
      <section className="stats-section">
        <div className="stat-card">
          <span className="stat-value">{movies.length}</span>
          <span className="stat-label">Всего фильмов</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{totalLikes}</span>
          <span className="stat-label">Всего 👍 лайков</span>
        </div>
      </section>

      {/* Форма для добавления фильма */}
      <section className="form-section">
        <form onSubmit={handleAddMovie} className="add-form">
          <input
            type="text"
            placeholder="Введите название фильма..."
            value={newMovieTitle}
            // Каждый раз, когда пользователь вводит символ, вызывается onChange.
            // event.target.value содержит текущий текст в инпуте.
            // Мы сохраняем его в состояние newMovieTitle.
            onChange={(event) => setNewMovieTitle(event.target.value)}
          />
          <button type="submit" className="add-btn">
            Добавить фильм
          </button>
        </form>
      </section>

      {/* Список фильмов */}
      <section className="list-section">
        {movies.length > 0 ? (
          <ul className="movie-list">
            {/* 
              Мы перебираем массив фильмов с помощью метода map() 
              и для каждого фильма создаем тег <li>.
              В React при выводе списков обязательно указывать уникальный ключ key для каждого элемента.
            */}
            {movies.map((movie) => (
              <li key={movie.id} className="movie-item">
                <span className="movie-title">{movie.title}</span>
                
                <div className="movie-actions">
                  {/* Кнопка Лайка */}
                  <button 
                    onClick={() => handleLikeMovie(movie.id)} 
                    className="like-btn"
                  >
                    👍 {movie.likes}
                  </button>
                  
                  {/* Кнопка Удаления */}
                  <button 
                    onClick={() => handleDeleteMovie(movie.id)} 
                    className="remove-btn"
                  >
                    Удалить
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          // Если фильмов в списке нет, покажем эту плашку
          <div className="empty-state">
            <p>Ваш список пуст. Добавьте первый фильм выше! 🎬</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default App;
