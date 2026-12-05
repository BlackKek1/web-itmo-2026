import './App.css';
import Enter from "./components/Middle/Main/Enter/Enter";
import Register from "./components/Middle/Main/Register/Register";
import Users from "./components/Middle/Main/Users/Users";
import WritePost from "./components/Middle/Main/WritePost/WritePost";
import Index from "./components/Middle/Main/Index/Index";
import Post from "./components/Middle/Main/Post/Post";
import React, {useCallback, useState} from "react";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import {nextId} from "./utils";

function App({usersData, postsData, commentsData}) {
    const [user, setUser] = useState(null);
    const [page, setPage] = useState('index');
    const [postId, setPostId] = useState(null);
    const [users, setUsers] = useState(usersData);
    const [posts, setPosts] = useState(postsData);
    const [comments, setComments] = useState(commentsData);

    const createUser = useCallback((newUser) => {
        setUsers((current) => [...current, {...newUser, id: nextId(current)}]);
    }, []);

    const createPost = useCallback((post) => {
        setPosts((current) => [...current, {...post, id: nextId(current)}]);
    }, []);

    const createComment = useCallback((comment) => {
        setComments((current) => [...current, {...comment, id: nextId(current)}]);
    }, []);

    const viewPost = useCallback((id) => {
        setPostId(id);
        setPage('post');
    }, []);

    const getPage = () => {
        switch (page) {
            case 'index':
                return <Index posts={posts} comments={comments} viewPost={viewPost}/>;
            case 'enter':
                return <Enter users={users} setUser={setUser} setPage={setPage}/>;
            case 'register':
                return <Register users={users} createUser={createUser} setPage={setPage}/>;
            case 'users':
                return <Users users={users}/>;
            case 'writePost':
                return <WritePost createPost={createPost} setPage={setPage}/>;
            case 'post':
                return (
                    <Post
                        post={posts.find((post) => post.id === postId)}
                        user={user}
                        users={users}
                        comments={comments}
                        createComment={createComment}
                        setPage={setPage}
                    />
                );
            default:
                return null;
        }
    };

    return (
        <div className="App">
            <Header setUser={setUser} setPage={setPage} user={user}/>
            <Middle posts={posts} viewPost={viewPost} page={getPage()}/>
            <Footer usersCount={users.length} postsCount={posts.length}/>
        </div>
    );
}

export default App;
