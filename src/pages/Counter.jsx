import React, { useState } from 'react'
import { useSelector,useDispatch } from 'react-redux'
import {increment,reset,decrement, incrementByAmount} from '../redux/slices/counterSlice'

function Counter() {


const count=useSelector(state=>state.counterReducer.count) //useSelector hook is used for accessing slice-
console.log(count)
const [amount,setAmount] =useState(0)
console.log(amount)
 const dispatch=useDispatch()
  return (
    <>
      <div className='d-flex justify-content-center align-items-center min-vh-100 bg-dark'>
        <div className='border border-2 p-3'>
         <h4 className='text-light text-center'>Counter</h4>
         <h2 className='text-center text-light'>{count}</h2>
         <div className='d-flex gap-4'>
         <button className='btn  btn-success' onClick={()=>{dispatch(increment())}}>Increment</button>
        <button className='btn  btn-primary'onClick={()=>{dispatch(reset())}}>Reset</button>
        <button className='btn btn-danger'onClick={()=>{dispatch(decrement())}}>Decrement</button>
         </div>
         <div className='w-100 my-3 d-flex gap-2'>
          <input type="text"  className='form-control w-75' onChange={(e)=>{setAmount(e.target.value)}}/>
          <button className='btn btn-primary w-25'onClick={()=>{dispatch(incrementByAmount(amount))}}>ADD</button>

         </div>
         </div>
        </div>
    </>
  )
}

export default Counter
