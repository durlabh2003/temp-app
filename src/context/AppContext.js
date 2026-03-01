import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { themes } from '../styles/theme';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [tasks, setTasks] = useState([]);
    const [theme, setTheme] = useState('slate');
    const [loading, setLoading] = useState(true);

    const STORAGE_KEY_TASKS = '@advanced_todo_tasks';
    const STORAGE_KEY_THEME = '@advanced_todo_theme';

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const storedTasks = await AsyncStorage.getItem(STORAGE_KEY_TASKS);
            const storedTheme = await AsyncStorage.getItem(STORAGE_KEY_THEME);

            if (storedTasks) setTasks(JSON.parse(storedTasks));
            if (storedTheme) setTheme(storedTheme);
        } catch (e) {
            console.error('Failed to load storage:', e);
        } finally {
            setLoading(false);
        }
    };

    const saveTasks = async (newTasks) => {
        try {
            setTasks(newTasks);
            await AsyncStorage.setItem(STORAGE_KEY_TASKS, JSON.stringify(newTasks));
        } catch (e) {
            console.error('Failed to save tasks:', e);
        }
    };

    const saveTheme = async (newTheme) => {
        try {
            setTheme(newTheme);
            await AsyncStorage.setItem(STORAGE_KEY_THEME, newTheme);
        } catch (e) {
            console.error('Failed to save theme:', e);
        }
    };

    const addTask = (task) => {
        const newTasks = [...tasks, { ...task, id: Date.now().toString(), completed: false, createdAt: new Date().toISOString() }];
        saveTasks(newTasks);
    };

    const toggleTask = (id) => {
        const newTasks = tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        );
        saveTasks(newTasks);
    };

    const deleteTask = (id) => {
        const newTasks = tasks.filter(task => task.id !== id);
        saveTasks(newTasks);
    };

    const currentTheme = themes[theme] || themes['slate'];

    const value = {
        tasks,
        theme,
        currentTheme,
        loading,
        addTask,
        toggleTask,
        deleteTask,
        saveTheme
    };

    return (
        <AppContext.Provider value={value}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => useContext(AppContext);
