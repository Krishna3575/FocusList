import PropTypes from 'prop-types';

export default function CounterButton( {by,incrementParent,decrementParent} ){
    
    return(
        <div className="Counter">
            
            <div>
                <button className="counter-button" 
                    onClick={() => incrementParent(by)}
                >+{by}</button>
                <button className="counter-button"
                    onClick={() => decrementParent(by)}
                >-{by}</button>
            </div>

        </div>
    )
}

CounterButton.propTypes={
    by: PropTypes.number.isRequired
}

CounterButton.defaultProps = {
    by: 5
}