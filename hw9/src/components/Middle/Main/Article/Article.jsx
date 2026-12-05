import React from 'react';

const Article = ({post, commentsCount, viewPost}) => {
    return (
        <article className="post-article">
            <h2 className="title">
                {viewPost
                    ? <a href="#" onClick={(event) => {
                        event.preventDefault();
                        viewPost(post.id);
                    }}>{post.title}</a>
                    : post.title
                }
            </h2>
            <div className="body">
                <p>{post.text}</p>
            </div>
            <div className="footer">
                <span className="comments-count">
                    {commentsCount} {commentsCount === 1 ? 'comment' : 'comments'}
                </span>
            </div>
        </article>
    );
};

export default Article;
