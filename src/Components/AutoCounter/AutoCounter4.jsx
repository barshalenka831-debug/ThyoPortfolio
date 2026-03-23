import { useState, useEffect } from 'react';
import './AutoCounter.css'
const AutoCounter3 = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (count >= 50) return;

        const interval = setInterval(() => {
            setCount(prev => prev + 1);
        },100);

        return () => clearInterval(interval);
    }, [count]);

    return <div className="counter-box p-4  text-center">
        <h1 className="counter-number">{count}+</h1>
        <p className="counter-text">Expert Consultant

        </p>
    </div>
};

export default AutoCounter3;



