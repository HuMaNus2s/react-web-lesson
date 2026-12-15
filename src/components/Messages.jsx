import { useState } from 'react';
import Like from './Like.jsx';
import Comments from './Comments.jsx';

function Messages({ post, onDelete, comments, setComments, setPosts, favoriteIds = [], setFavoriteIds }) {
  const [isFormVisible, setIsFormVisible] = useState(false);
  const username = window.localStorage.getItem('username') || 'Аноним';
  const postComments = comments.filter((comment) => comment.postId === post.id);

  const toggleLike = () => {
    setPosts((currentPosts) => currentPosts.map((item) => {
      if (item.id !== post.id) return item;
      const liked = Boolean(item.liked);
      return { ...item, liked: !liked, likes: Math.max(0, (item.likes ?? 0) + (liked ? -1 : 1)) };
    }));
  };

  const isFavorite = favoriteIds.includes(post.id);
  const toggleFavorite = () => {
    setFavoriteIds((currentIds) => currentIds.includes(post.id)
      ? currentIds.filter((id) => id !== post.id)
      : [...currentIds, post.id]);
  };

  const addComment = (text) => {
    if (!text.trim()) return;
    const newComment = { id: Date.now(), postId: post.id, author: username, content: text.trim() };
    setComments((currentComments) => [newComment, ...currentComments]);
  };

  const deleteComment = (id) => {
    setComments((currentComments) => currentComments.filter((comment) => comment.id !== id));
  };

  const toggleCommentLike = (id) => {
    setComments((currentComments) => currentComments.map((comment) => {
      if (comment.id !== id) return comment;
      const liked = Boolean(comment.liked);
      return { ...comment, liked: !liked, likes: Math.max(0, (comment.likes ?? 0) + (liked ? -1 : 1)) };
    }));
  };

  return (
    <div className="card d-block border-0 shadow-sm rounded-4 fade-in">
      <div className="flex-column">
        <div className="card-body p-4 pb-2">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <h4 className="card-title mb-0 fw-bold fs-5">{post.title}</h4>
            <button type="button" className="btn btn-sm btn-outline-danger rounded-pill" onClick={onDelete} title="Удалить пост" aria-label="Удалить пост">🗑</button>
          </div>
          {post.description && <p className="card-text mb-0">{post.description}</p>}
        </div>
        <div className="px-4 pt-2 d-flex gap-2">
          <Like count={post.likes ?? 0} liked={Boolean(post.liked)} onToggle={toggleLike} />
          <button type="button" onClick={toggleFavorite} className={`icon-button rounded-2 border-0 ${isFavorite ? 'btn-active' : ''}`} aria-pressed={isFavorite} aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'} title={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'}>
            {isFavorite ? '★' : '☆'}
          </button>
          <button type="button" onClick={() => setIsFormVisible((visible) => !visible)} className="icon-button rounded-2 border-0" title={isFormVisible ? 'Скрыть комментарии' : 'Написать комментарий'} aria-expanded={isFormVisible}>
            {postComments.length} 💬
          </button>
        </div>
        <div className="p-4 pt-2">
          <Comments isVisible={isFormVisible} comments={postComments} onAdd={addComment} onDelete={deleteComment} onToggleLike={toggleCommentLike} />
        </div>
      </div>
    </div>
  );
}

export default Messages;