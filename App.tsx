
import React, { useState, useEffect } from 'react';
import { ThemeProvider, useTheme } from './hooks/useTheme';
import SplashScreen from './components/SplashScreen';
import HomeScreen from './screens/HomeScreen';
import LessonsScreen from './screens/LessonsScreen';
import LessonDetailScreen from './screens/LessonDetailScreen';
import BookmarksScreen from './screens/BookmarksScreen';
import SettingsScreen from './screens/SettingsScreen';
import AdminScreen from './screens/AdminScreen';
import EditLessonScreen from './screens/EditLessonScreen';
import BottomNavBar from './components/BottomNavBar';
import type { NavigationState, Screen } from './types';
import { CrossIcon } from './components/Icons';

const AppContent: React.FC = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [navigation, setNavigation] = useState<NavigationState>({ screen: 'home' });
    const { theme, fontSize } = useTheme();

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const navigate = (screen: Screen, params?: Record<string, any>) => {
        setNavigation({ screen, params });
    };

    const renderScreen = () => {
        switch (navigation.screen) {
            case 'home':
                return <HomeScreen navigate={navigate} />;
            case 'lessons':
                return <LessonsScreen navigate={navigate} />;
            case 'lessonDetail':
                return <LessonDetailScreen lessonId={navigation.params?.id} navigate={navigate} />;
            case 'bookmarks':
                return <BookmarksScreen navigate={navigate} />;
            case 'settings':
                return <SettingsScreen navigate={navigate} />;
            case 'admin':
                return <AdminScreen navigate={navigate} />;
            case 'editLesson':
                return <EditLessonScreen lessonId={navigation.params?.id} navigate={navigate} />;
            default:
                return <HomeScreen navigate={navigate} />;
        }
    };
    
    if (isLoading) {
        return <SplashScreen />;
    }

    const showNavBar = !['editLesson', 'admin'].includes(navigation.screen);

    return (
        <div className={`${theme} ${fontSize} font-sans`}>
            <div className="bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark min-h-screen flex flex-col">
                <main className={`flex-grow ${showNavBar ? 'pb-20' : ''}`}>
                    {renderScreen()}
                </main>
                {showNavBar && <BottomNavBar currentScreen={navigation.screen} navigate={navigate} />}
            </div>
        </div>
    );
};

const App: React.FC = () => {
    return (
        <ThemeProvider>
            <AppContent />
        </ThemeProvider>
    );
};

export default App;
