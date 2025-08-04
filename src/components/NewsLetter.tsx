import { useState, type ChangeEvent, type FormEvent } from 'react'
import './newsletter.css'

const NewsLetter = ()=>{
    const[email,setEmail]=useState('')
    const handleEmailChange=(event:ChangeEvent<HTMLInputElement>)=>{
        console.log('event', event.target.value);
        
        setEmail(event.target.value)
    }
    const onSubmit = (event:FormEvent<HTMLFormElement>)=>{
        event.preventDefault()
        console.log('email submitted', email);
        
    }
    return(
        <section>
        <h2 className="newsletter-heading">Subscribe to my newsletter</h2>
        <form action="" className="newsletter-form" onSubmit={onSubmit}>
            <label htmlFor="email">Email</label>
            <input value={email}
            onChange={handleEmailChange}
            type="email" id="email" placeholder="type your email" />
            <button type="submit">Submit</button>
        </form>
        </section>
    )
}

export default NewsLetter