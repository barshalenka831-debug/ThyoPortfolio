import './AutoCounter.css'
import { useState, useEffect } from 'react';

const AutoCounter3 = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (count >= 20) return;

        const interval = setInterval(() => {
            setCount(prev => prev + 1);
        }, 300);

        return () => clearInterval(interval);
    }, [count]);

    return <div className="counter-box p-4  text-center">
        <h1 className="counter-number">{count}+</h1>
        <p className="counter-text">Awards Won

        </p>
    </div>
};

export default AutoCounter3;
