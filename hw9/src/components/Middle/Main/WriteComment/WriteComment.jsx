import React, {useRef, useState} from 'react';

const WriteComment = ({postId, user, createComment}) => {
    const textInputRef = useRef(null);
    const [error, setError] = useState(null);

    const handleSubmit = (event) => {
        event.preventDefault();
        const text = textInputRef.current.value.trim();
        if (!text) {
            setError('Comment cannot be empty');
            return;
        }
        createComment({postId, userId: user.id, text});
        textInputRef.current.value = '';
        setError(null);
    };

    return (
        <section className="form write-comment">
            <h2 className="header">Leave a comment</h2>
            <form onSubmit={handleSubmit}>
                <div className="field">
                    <label className="name" htmlFor="comment">Your comment</label>
                    <div className="value">
                        <textarea
                            id="comment"
                            name="text"
                            ref={textInputRef}
                            placeholder="Write something thoughtful…"
                            onChange={() => setError(null)}
                        />
                    </div>
                </div>
                {error && <div className="error">{error}</div>}
                <div className="button-field">
                    <input type="submit" value="Publish comment"/>
                </div>
            </form>
        </section>
    );
};

export default WriteComment;
