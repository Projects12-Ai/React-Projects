import React, { useState } from "react";
import './Keyboard.css';

export default function Keyboard() {
    const [inputText, setInputText] = useState('');
    const [isCaps, setIsCaps] = useState(false);
    const [isShift, setIsShift] = useState(false);

    const isUpperCase = () => (isCaps && !isShift) || (!isCaps && isShift);

    const getDisplayChar = (key) => {
        if (key.includes('.')) {
            const [shiftChar, normalChar] = key.split('.');
            return isShift ? shiftChar : normalChar;
        } else if (key.includes('_')) {
            const [shiftChar, normalChar] = key.split('_');
            return isShift ? shiftChar : normalChar;
        }
        return isUpperCase() ? key.toUpperCase() : key.toLowerCase();
    };

    const handleKeyClick = (key) => {
        switch (key) {
            case 'Enter':
                setInputText(prev => prev + '\n');
                break;
            case 'Tab':
                setInputText(prev => prev + '     ');
                break;
            case ' ':
                setInputText(prev => prev + '\u00A0');
                break;
            case 'Caps Lock':
                setIsCaps(prev => !prev);
                break;
            case 'Shift':
                setIsShift(prev => !prev);
                break;
            case 'Delete':
                setInputText(prev => prev.slice(0, -1));
                break;
            case 'Ctrl':
            case 'Alt':
            case '<':
            case '>':
                // Do nothing for these keys
                break;
            default:
                setInputText(prev => prev + getDisplayChar(key));
        }
    };

    const renderKey = (keyvalue, index) => {
        let display;
        if (keyvalue === 'Delete') {
            display = <i className="fa-solid fa-delete-left"></i>;
        } else if (keyvalue.includes('.') || keyvalue.includes('_')) {
            const [shiftChar, normalChar] = keyvalue.split(/[._]/);
            display = (
                <>
                    <span>{shiftChar}</span>
                    <span>{normalChar}</span>
                </>
            );
        } else {
            display = <span>{keyvalue}</span>;
        }

        return (
            <div
                key={index}
                className={`key ${keyvalue === 'Shift' && isShift ? 'active' : ''} ${keyvalue === 'Caps Lock' && isCaps ? 'active' : ''}`}
                onClick={() => handleKeyClick(keyvalue)}
            >
                {display}
            </div>
        );
    };

    return (
        <div className="keyboard">
            <div className="textcontainer">
                <pre>{inputText}</pre>
            </div>
            <div className="keyboardcontainer">
                <div className="container">
                    <div className="row">
                        {['~.`','!.1','@.2','#.3','$.4','%.5','^.6','&.7','*.8','(.9',').0','_.-','+.=','Delete'].map(renderKey)}
                    </div>
                    <div className="row">
                        {['Tab', 'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '{_[', '}_]', '|_\\'].map(renderKey)}
                    </div>
                    <div className="row">
                        {['Caps Lock', 'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', ':_;', `"_'`,'Enter'].map(renderKey)}
                    </div>
                    <div className="row">
                        {['Shift','z','x','c','v','b','n','m','<_,','>_.','?_/','Shift'].map(renderKey)}
                    </div>
                    <div className="row">
                        {['Ctrl','Alt',' ','Ctrl','Alt','<','>'].map(renderKey)}
                    </div>
                </div>
            </div>
        </div>
    );
}
