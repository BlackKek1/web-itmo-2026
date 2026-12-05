import React, {useRef, useState} from 'react';

const validate = (users, login, name) => {
    if (!/^[a-z]{3,16}$/.test(login)) {
        return 'Login must consist of 3 to 16 lowercase latin letters'
    }
    if (users.some((user) => user.login === login)) {
        return 'Login is already in use'
    }
    if (name.length < 1 || name.length > 32) {
        return 'Name must be from 1 to 32 characters long'
    }
    return null
}

const Register = ({users, createUser, setPage}) => {

    const loginInputRef = useRef(null)
    const nameInputRef = useRef(null)
    const [error, setError] = useState(null)

    const handleSubmit = (event) => {
        event.preventDefault()
        const login = loginInputRef.current.value
        const name = nameInputRef.current.value.trim()

        const validationError = validate(users, login, name)
        if (validationError) {
            setError(validationError)
            return
        }
        createUser({login, name})
        setPage('enter')
    }

    return (
        <div className="registration form-box">
            <div className="header">Register</div>
            <div className="body">
                <form onSubmit={handleSubmit}>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="login">Login</label>
                        </div>
                        <div className="value">
                            <input
                                autoFocus
                                id="login"
                                name="login"
                                ref={loginInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    <div className="field">
                        <div className="name">
                            <label htmlFor="name">Name</label>
                        </div>
                        <div className="value">
                            <input
                                id="name"
                                name="name"
                                ref={nameInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>
                    {error
                        ? <div className={'error'}>{error}</div>
                        : null
                    }
                    <div className="button-field">
                        <input type="submit" value="Register"/>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
