import React from 'react'
import { toast } from 'react-toastify'

class AddTodo extends React.Component {
    state = {
        title: '',
    }

    handleOnChangeTitle = event => {
        this.setState({
            title: event.target.value,
        })
    }

    handleAddTodo = () => {
        //undefine/null/empty => false
        if (!this.state.title) {
            alert('Missing Title')
            return
        }
        let todo = {
            id: Math.floor(Math.random() * 10000),
            title: this.state.title,
        }
        this.props.addNewTodo(todo)
        this.setState({
            title: '',
        })
        toast.success('Wow so easy!')
    }

    render() {
        let { title } = this.state
        return (
            <div className="add-todo">
                <input
                    type="text"
                    value={title}
                    onChange={event => {
                        this.handleOnChangeTitle(event)
                    }}
                />
                <button
                    type="button"
                    className="add"
                    onClick={() => {
                        this.handleAddTodo()
                    }}
                >
                    Add
                </button>
            </div>
        )
    }
}

export default AddTodo
