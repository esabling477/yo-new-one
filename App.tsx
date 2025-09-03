
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import LeftSidebar from './components/LeftSidebar';
import MainContent from './components/MainContent';
import RightSidebar from './components/RightSidebar';
import PositionsPanel from './components/PositionsPanel';
import BottomNav from './components/BottomNav';
import AuthPage from './components/AuthPage';
import { useCoinData } from './hooks/useCoinData';
import type { Coin } from './types';

const App: React.FC = () => {
    const { coins, loading, error } = useCoinData();
    const [selectedCoin, setSelectedCoin] = useState<Coin | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [theme, setTheme] = useState<'light' | 'dark'>('dark');

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    useEffect(() => {
        if (!selectedCoin && coins.length > 0) {
            setSelectedCoin(coins[0]);
        }
    }, [coins, selectedCoin]);

    const handleToggleTheme = () => {
        setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
    };

    const handleSelectCoin = (coin: Coin) => {
        setSelectedCoin(coin);
    };
    
    const handleLogin = () => {
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
    };

    if (!isAuthenticated) {
        return <AuthPage onLogin={handleLogin} />;
    }

    if (loading && coins.length === 0) {
        return (
            <div className="flex items-center justify-center h-screen bg-brand-bg dark:bg-brand-dark-bg text-brand-text dark:text-brand-dark-text">
                Loading Trading Platform...
            </div>
        );
    }

    if (error) {
         return (
            <div className="flex items-center justify-center h-screen bg-brand-bg dark:bg-brand-dark-bg text-brand-red">
                Error loading data: {error}
            </div>
        );
    }

    return (
        <div className="flex flex-col h-screen font-sans text-brand-text dark:text-brand-dark-text bg-brand-bg dark:bg-brand-dark-bg">
            <Header onLogout={handleLogout} theme={theme} onToggleTheme={handleToggleTheme} />
            <div className="flex flex-grow overflow-hidden">
                <div className="hidden md:flex md:flex-shrink-0">
                    <LeftSidebar coins={coins} selectedCoin={selectedCoin} onSelectCoin={handleSelectCoin} />
                </div>
                <div className="flex flex-col flex-grow">
                    <div className="flex flex-grow">
                        <MainContent selectedCoin={selectedCoin} theme={theme} />
                        <div className="hidden lg:flex lg:flex-shrink-0">
                           <RightSidebar selectedCoin={selectedCoin} />
                        </div>
                    </div>
                     <div className="hidden md:block flex-shrink-0">
                        <PositionsPanel />
                    </div>
                </div>
            </div>
            <BottomNav />
        </div>
    );
};

export default App;
