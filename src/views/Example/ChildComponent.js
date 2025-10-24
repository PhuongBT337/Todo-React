import React from 'react'
import './Demo.scss'

class ChildComponent extends React.Component {
    state = {
        showJobs: false,
    }

    handleShowHide = () => {
        this.setState({
            showJobs: !this.state.showJobs,
        })
    }

    handleClickDelete = job => {
        console.log('>>>>> handleClickDelete: ', job)
        this.props.deleteJob(job)
    }

    render() {
        let { arrJobs } = this.props
        let { showJobs } = this.state
        let check = showJobs === true ? 'showJobs = true' : 'showJobs = false'
        console.log('>>>> check condition: ', check)
        return (
            <>
                {showJobs === false ? (
                    <div>
                        <button
                            className="btn-1"
                            onClick={() => {
                                this.handleShowHide()
                            }}
                        >
                            Show
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="job-lists">
                            {arrJobs.map((item, index) => {
                                return (
                                    <div key={item.id}>
                                        {item.title} - {item.salary}
                                        <span
                                            onClick={() => {
                                                this.handleClickDelete(item)
                                            }}
                                        >
                                            {' '}
                                            &nbsp; x
                                        </span>
                                    </div>
                                )
                            })}
                        </div>
                        <div>
                            <button
                                onClick={() => {
                                    this.handleShowHide()
                                }}
                            >
                                Hide
                            </button>
                        </div>
                    </>
                )}
            </>
        )
    }
}

// const ChildComponent = (props) => {
//   let { arrJobs } = props;
//   return (
//     <>
//       <div className="job-lists">
//         {arrJobs.map((item, index) => {
//           return (
//             <div key={item.id}>
//               {item.title} - {item.salary}
//             </div>
//           );
//         })}
//       </div>
//     </>
//   );
// };

export default ChildComponent
