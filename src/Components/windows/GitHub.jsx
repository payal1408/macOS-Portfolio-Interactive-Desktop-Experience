import React from 'react'
import MacWindow from './MacWindow'
import githubdata from '../../assets/github.json'
import "./GitHub.scss"

const GetData = ({
    data = {
        id: 1,
        title: "",
        image: "",
        description: "",
        tags: [],
        repoLink: "",
        demoLink: "",
    }
}) => {
    return (
        <div className="card">
            <img src={data.image} alt="" />
            <h1>{data.title}</h1>
            <p className='description'>{data.description}</p>
            <div className="tags">{
                data.tags.map((tag, index) => <p className='tag' key={index}>{tag}</p>)}</div>
            <div className="urls">
                <a href={data.repoLink}></a>
                {data.demoLink && <a href={data.demoLink}></a>}
            </div>
        </div>
    );
}
const GitHub = ({ setwindowsState, windowName }) => {
    return (
        <div>
            <MacWindow windowName={windowName} setwindowsState={setwindowsState}>
                <div className="cards">
                    {githubdata.map((elem) => (
                        < GetData key={elem.id} data={elem} />
                    ))}
                </div>
            </MacWindow>
        </div>
    )
}

export default GitHub
