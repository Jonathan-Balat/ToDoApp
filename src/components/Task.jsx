import { useState } from 'react'
import './Task.css'





function Task({label})
{
//  TODO: Add clickable behaviour to make pop up(new component) and display more details

    function _onClick()
    {
        let userResponse = prompt("This worked?")
    }

    return (
        <div class="task" onClick={_onClick}>
            {label}
        </div>
        );
}

export {Task}