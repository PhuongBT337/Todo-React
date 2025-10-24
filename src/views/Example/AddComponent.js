import React from 'react'

class Addcomponent extends React.Component {
    state = {
        title: '',
        salary: '',
    }

    handleChangeTitleJob = event => {
        this.setState({
            title: event.target.value,
        })
    }

    handleChangeSalary = event => {
        this.setState({
            salary: event.target.value,
        })
    }

    handleSubmit = event => {
        event.preventDefault()
        console.log('>>>>> check data input: ', this.state)
        if (!this.state.title || !this.state.salary) {
            alert('Missing required parameters')
        }
        this.props.addNewJob({
            id: Math.floor(Math.random() * 101),
            title: this.state.title,
            salary: this.state.salary,
        })

        this.setState({
            title: '',
            salary: '',
        })
    }

    render() {
        return (
            <form>
                <label htmlFor="fname" />
                Jobs:
                <br />
                <input
                    type="text"
                    value={this.state.title}
                    onChange={event => {
                        this.handleChangeTitleJob(event)
                    }}
                />
                <br />
                <label htmlFor="lname" />
                Salary:
                <br />
                <input
                    type="text"
                    value={this.state.salary}
                    onChange={event => {
                        this.handleChangeSalary(event)
                    }}
                />
                <br />
                <br />
                <input
                    type="submit"
                    value="Submit"
                    onClick={event => {
                        this.handleSubmit(event)
                    }}
                />
            </form>
        )
    }
}

export default Addcomponent
