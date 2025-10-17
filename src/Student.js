import React, { Component } from 'react';
import PropTypes from 'prop-types';

class Student extends React.Component {
    static defalutProps = {
        sid: "No Student Number",
        snm: "No Name",
        college: "George Brown College",
        city: "Toronto"
    }

    constructor(props) {
        super(props)
    }

    render() {
        return (
            <div>
                <h1>Welcome to Fullstack Development - I</h1>
                <h2>React JS Programming Week09 Lab Exercise</h2>
                <p>{this.props.sid}</p>
                <p>{this.props.snm}</p>
                <p>{this.props.college}, {this.props.city}</p>
            </div>
        )
    }
}

Student.propTypes = {
    sid: PropTypes.number.isRequired,
    snm: PropTypes.string.isRequired,
    college: PropTypes.string,
    city: PropTypes.string
}

export default Student