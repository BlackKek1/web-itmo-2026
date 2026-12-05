import React, {useMemo} from 'react';
import Article from "../Article/Article";

const Index = ({posts, comments, viewPost}) => {

    const sortedPosts = useMemo(() => {
        return [...posts].sort((a, b) => b.id - a.id)
    }, [posts])

    return (
        <>
            {sortedPosts.map((post) =>
                <Article
                    key={post.id}
                    post={post}
                    commentsCount={comments.filter((comment) => comment.postId === post.id).length}
                    viewPost={viewPost}
                />
            )}
        </>
    );
};

export default Index;
