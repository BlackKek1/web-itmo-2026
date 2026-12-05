import React, {useMemo} from 'react';
import Aside from "./Aside/Aside";

const Middle = ({posts, viewPost, page}) => {

    const aside = useMemo(() => {
        return (<Aside posts={posts} viewPost={viewPost}/>)
    }, [posts, viewPost])

    return (
        <div className="middle">
            {aside}
            <main>
                {page}
            </main>
        </div>
    );
};

export default Middle;
