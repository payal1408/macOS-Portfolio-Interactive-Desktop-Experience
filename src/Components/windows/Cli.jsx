import React from "react";
import Terminal from 'react-console-emulator'
import "./cli.scss";
import MacWindow from "./MacWindow";

const Cli = () => {
    const commands = {
        help: {
            description: 'Show all available portfolio commands.',
            usage: 'help',
            fn: () => [
                'Available commands:',
                '  help      - Show this list',
                '  about     - Learn about the portfolio owner',
                '  skills    - Show featured skills',
                '  projects  - View sample projects',
                '  contact   - Show contact info',
                '  resume    - Preview the resume summary',
                '  echo      - Repeat a message'
            ].join('\n')
        },
        about: {
            description: 'Show a short intro about the portfolio.',
            usage: 'about',
            fn: () => 'Hello! I am a creative developer building polished web experiences with React, Sass, and modern UI design.'
        },
        skills: {
            description: 'Show featured skills.',
            usage: 'skills',
            fn: () => 'Skills: React, JavaScript, CSS, Sass, UI/UX, Portfolio Design, Frontend Development'
        },
        projects: {
            description: 'Show featured projects.',
            usage: 'projects',
            fn: () => 'Projects: MacOS-style portfolio, GitHub explorer, Spotify-inspired UI, Resume window demo'
        },
        contact: {
            description: 'Show contact options.',
            usage: 'contact',
            fn: () => 'Contact: hello@portfolio.dev | GitHub | LinkedIn | Email'
        },
        resume: {
            description: 'Preview a resume summary.',
            usage: 'resume',
            fn: () => 'Resume: Frontend developer with experience building interactive portfolios and responsive web apps.'
        },
        echo: {
            description: 'Echo a passed string.',
            usage: 'echo <string>',
            fn: (...args) => args.join(' ')
        }
    };

    const welcomeMessage = [
        'Welcome to the portfolio terminal!',
        'Type help to see all available commands.',
        '',
        'Available commands: help, about, skills, projects, contact, resume, echo'
    ].join('\n');

    return (
        <MacWindow>
            <div className="cli-window">
                <Terminal
                    commands={commands}
                    welcomeMessage={welcomeMessage}
                    promptLabel={'me@portfolio:~$'}
                    promptLabelStyle={{ color: "red" }}
                />
            </div>
        </MacWindow>
    );
};

export default Cli;
