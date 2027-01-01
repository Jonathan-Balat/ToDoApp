import { useState } from 'react'
import { Task } from './Task.jsx'
import './MatrixSection.css'
// RESOURCE: https://css-tricks.com/snippets/css/a-guide-to-flexbox/
function TaskButtonAdd({handleListUpdate})
{
    const [textValue, setTextValue] = useState('');

    let outerText = "+";
    {/* TODO: The handler should allow user to modify the text inside the button, which
        will be added onto the Task list
        */}
    function _handleClick()
    {
        // The second parameter of prompt is a placeholder/default value.
        outerText = prompt("We're still working on that...", "OK!");
        alert(outerText);
    }

    function _handleChange(event)
    {
        setTextValue(event.target.value);
    }

    function _handleSubmit(event)
    {
        if (textValue)
        {
            handleListUpdate(textValue);
        }

        setTextValue('');
        event.preventDefault();
    }

    return (
        <form class="task-button" onSubmit={_handleSubmit}>
            <button type="submit">+</button>
            <input type="text" value={textValue} onChange={_handleChange} placeholder="Add your task here..."/>
        </form>
        );
}

function MatrixSection({sectionLabel, sectionStyle, sectionInitList})
{
    const [taskList, setTaskList] = useState(sectionInitList);

    function _handleListUpdate(data)
    {
        setTaskList(taskList.concat({id:taskList.length, label:data}))
    }

    return (
        <>
            <section className={`matrix-section ${sectionStyle}`}>
                <h2> {sectionLabel} </h2>
                {/* TODO: Make the task-section have scroll behaviour when list items are too long. */}
                <div className="task-section">
                    {(taskList || []).map(item => <Task key={item.id} label={item.label}/> )}
                </div>
                <TaskButtonAdd handleListUpdate={_handleListUpdate}/>
            </section>
        </>
        );
}

// Display APIs
function MatrixDo({sectionList})
{
    const sublist = sectionList.filter((todo) => (todo.type === 0));
    return <MatrixSection sectionLabel="DO" sectionStyle="matrix-do" sectionInitList={sublist}/>;
}

function MatrixSchedule({sectionList})
{
    const sublist = sectionList.filter((todo) => (todo.type === 1));
    return <MatrixSection sectionLabel="SCHEDULE" sectionStyle="matrix-schedule" sectionInitList={sublist}/>;
}

function MatrixDelegate({sectionList})
{
    const sublist = sectionList.filter((todo) => (todo.type === 2));
    return <MatrixSection sectionLabel="DELEGATE" sectionStyle="matrix-delegate" sectionInitList={sublist}/>;
}

function MatrixEliminate({sectionList})
{
    const sublist = sectionList.filter((todo) => (todo.type === 3));
    return <MatrixSection sectionLabel="ELIMINATE" sectionStyle="matrix-eliminate" sectionInitList={sublist}/>;
}

export {MatrixDo, MatrixSchedule, MatrixDelegate, MatrixEliminate}