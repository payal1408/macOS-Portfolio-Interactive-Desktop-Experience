import React, { useState, useEffect } from 'react';
import SyntaxHighlighter from 'react-syntax-highlighter'
import { atelierDuneDark } from 'react-syntax-highlighter/dist/esm/styles/hljs';
import Markdown from 'react-markdown';
import MacWindow from './MacWindow';
import './note.scss'

const Note = ({ setwindowsState, windowName }) => {
    const [markdown, setMarkdown] = useState(null);

    useEffect(() => {
        fetch("nav-bar/note.txt")
            .then((res) => res.text())   // Return res.text()
            .then((text) => {
                setMarkdown(text);
            })
            .catch((err) => {
                console.error(err);
            });
    }, []);

    return (
        <div>
            <MacWindow windowName={windowName} setwindowsState={setwindowsState}>
                <div className="note-window">
                    {markdown ?
                        // <Markdown>{markdown}</Markdown>
                        <SyntaxHighlighter language="javascript" style={atelierDuneDark}>{markdown}</SyntaxHighlighter>
                        :
                        <p>Loading...</p>
                    }
                </div>
            </MacWindow>
        </div>
    );
};

export default Note;