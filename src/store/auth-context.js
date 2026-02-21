// the file is used to manage the authentication state of the app
// it provides a context for the authentication state and a provider for the 
// authentication state

import { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const Authcontext = createContext({
    token: '',
    isAuthenticated: false,
    authenticate: (token) => {},
    logout: () => {}, 
});

export function AuthcontextProvider({ children }) {
    const [authToken, setAuthToken] = useState();

    function authenticate(token) {
        setAuthToken(token);
        // to store a new item in the async storage. we neet to provide the item with a key 
        // and a value (that should always be a string):
        AsyncStorage.setItem('token', token);
    }

    function logout(){
        setAuthToken(null);
        // to clear a item from the async storage. we need to provide the key of the item:
        AsyncStorage.removeItem('token');
    }

    const value = {
        token: authToken,
        isAuthenticated: !!authToken,
        authenticate: authenticate,
        logout: logout,
    };

    return (
        <Authcontext.Provider value={value}>
            {children}
        </Authcontext.Provider>
    );
}