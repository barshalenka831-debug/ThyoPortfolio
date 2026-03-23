import React from 'react';
import { useState, useEffect } from 'react';
import './AutoCounter.css'
const AutoCounter = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (count >= 10) return;

        const interval = setInterval(() => {
            setCount(prev => prev + 1);
        }, 500);

        return () => clearInterval(interval);
    }, [count]);

    return (
        <div className="counter-box p-4  text-center">
            <h1 className="counter-number">{count}+</h1>
            <p className="counter-text">Years of Experienced
            </p>
        </div>
    );
};

export default AutoCounter;
