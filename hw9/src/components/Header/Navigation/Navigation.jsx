import React from 'react';

const Navigation = ({user, setPage}) => {

    const goTo = (page) => (event) => {
        event.preventDefault()
        setPage(page)
    }

    return (
        <nav>
            <ul>
                <li><a href="" onClick={goTo('index')}>Home</a></li>
                <li><a href="" onClick={goTo('users')}>Users</a></li>
                {user
                    ?
                    <li><a href="" onClick={goTo('writePost')}>Write Post</a></li>
                    : null
                }
                <li><a href="" onClick={goTo('index')}>Posts</a></li>
            </ul>
        </nav>
    );
};

export default Navigation;
