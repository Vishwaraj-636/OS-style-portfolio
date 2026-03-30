import React, { useState, useEffect } from 'react';
import { Rnd } from 'react-rnd';
import './window.scss';

const MacWindow = ({children,width="40vw",height="40vw",windowName,setwindowsState}) => {
    return (
        <Rnd
            default={{
                width: width,
                height: height,
                x: 300,
                y:200

            }}
        >
            <div className="window">
                <div className="nav">
                    <div className="dots">
                        <div className="dot minus"></div>
                        <div className="dot square"></div>
                        <div onClick={()=>{setwindowsState(state=>({...state,[windowName]:false}))}} className="dot cross"></div>
                    </div>
                </div>
                <div className="main-content">
                    {children}
                </div>
            </div>
        </Rnd>
    );
};

export default MacWindow;