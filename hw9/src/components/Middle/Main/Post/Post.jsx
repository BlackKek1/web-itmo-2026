import React from 'react';
import Article from "../Article/Article";
import WriteComment from "../WriteComment/WriteComment";

const Post = ({post, user, users, comments, createComment}) => {
    if (!post) {
        return <div className="message">Post not found</div>;
    }

    const postComments = comments.filter((comment) => comment.postId === post.id);

    return (
        <>
            <Article post={post} commentsCount={postComments.length}/>
            {postComments.map((comment) => {
                const author = users.find((item) => item.id === comment.userId);

                return (
                    <article key={comment.id}>
                        <div className="information">
                            {author ? author.name : 'Unknown user'}
                        </div>
                        <div className="body">
                            <p>{comment.text}</p>
                        </div>
                    </article>
                );
            })}

            {user
                ? <WriteComment postId={post.id} user={user} createComment={createComment}/>
                : <p>Вы не авторизованы.</p>
            }
        </>
    );
};

export default Post;
