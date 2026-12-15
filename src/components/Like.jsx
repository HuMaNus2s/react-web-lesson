function Like({ count = 0, liked = false, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={`icon-button rounded-2 border-0 ${liked ? 'btn-active' : ''}`}
      aria-pressed={liked}
      aria-label={liked ? 'Убрать лайк' : 'Поставить лайк'}
    >
      {count} 👍
    </button>
  );
}

export default Like;