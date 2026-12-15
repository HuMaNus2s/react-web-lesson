import { useState } from 'react';
import Messages from './Messages.jsx';

function Main({ data, favoritesOnly = false }) {
  const { posts, setPosts, comments, setComments, favoriteIds, setFavoriteIds } = data;
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const visiblePosts = posts
    .filter((post) => !favoritesOnly || favoriteIds.includes(post.id))
    .filter((post) => {
      if (filter === 'liked') return Boolean(post.liked);
      return true;
    })
    .filter((post) => `${post.title} ${post.description} ${post.author || ''}`
      .toLowerCase()
      .includes(search.trim().toLowerCase()))
    .sort((first, second) => filter === 'popular'
      ? (second.likes ?? 0) - (first.likes ?? 0)
      : 0);

  const handleDelete = (id) => {
    setPosts((currentPosts) => currentPosts.filter((post) => post.id !== id));
    setComments((currentComments) => currentComments.filter((comment) => comment.postId !== id));
    setFavoriteIds((currentIds) => currentIds.filter((favoriteId) => favoriteId !== id));
  };

  return (
    <div className="container" style={{ maxWidth: '720px' }}>
      <h2>{favoritesOnly ? 'Избранное' : 'Главная'}</h2>
      {!favoritesOnly && (
        <div className="d-flex flex-column gap-2 mb-3">
          <input
            type="search"
            className="form-control"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Найти пост..."
            aria-label="Поиск по постам"
          />
          <div className="d-flex flex-wrap gap-2" role="group" aria-label="Фильтр постов">
            {[
              { id: 'all', label: 'Все посты' },
              { id: 'popular', label: 'Популярные' },
              { id: 'liked', label: 'Понравившиеся' },
            ].map((option) => (
              <button
                type="button"
                key={option.id}
                onClick={() => setFilter(option.id)}
                className={`btn btn-sm ${filter === option.id ? 'btn-primary shadow-sm' : 'btn-outline-primary'}`}
                aria-pressed={filter === option.id}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="d-flex flex-column gap-3">
        {visiblePosts.length === 0 ? (
          <p className="text-center text-muted">
            {favoritesOnly
              ? 'В избранном пока нет постов'
              : search || filter !== 'all' ? 'Посты не найдены' : 'Пока нет постов'}
          </p>
        ) : (
          visiblePosts.map((post) => (
            <Messages
              key={post.id}
              post={post}
              onDelete={() => handleDelete(post.id)}
              comments={comments}
              setComments={setComments}
              setPosts={setPosts}
              favoriteIds={favoriteIds}
              setFavoriteIds={setFavoriteIds}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Main;