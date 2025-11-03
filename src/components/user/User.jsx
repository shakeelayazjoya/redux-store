import React from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { increment } from '../../redux/actions/counterActions';

const User = () => {
    const count = useSelector(state => state.counter.count);
  const dispatch = useDispatch();

  return (
    <div>
        <button 
        
        onClick={() => dispatch(increment())}>      
            User Component
        </button>
      
    </div>
  )
}

export default User
