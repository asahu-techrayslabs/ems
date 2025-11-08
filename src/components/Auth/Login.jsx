import React, { useState } from 'react'

const Login = () => {

    const [email, setemail] = useState('')
    const [passowrd, setpassowrd] = useState('')

    const submitHandler = (e) => {
        e.preventDefault();
        console.log(`email is ${email}, password is ${passowrd}`)
        setemail('');
        setpassowrd('');
    }

    return (
        <div className='flex w-screen h-screen items-center justify-center'>
            <div className='border-2 border-emerald-600 p-20 rounded-2xl'>
                <form
                    onSubmit={(e) => {
                        submitHandler(e);
                    }}
                    className="flex flex-col items-center round" action="">
                    <input
                        required
                        value={email}
                        onChange={(e) => {
                            setemail(e.target.value);
                            console.log(e.target.value);
                        }}
                        className="outline-none bg-transparent placeholder-gray-600 border-2 rounded-full text-xl py-3 px-5 border-emerald-600" type="email"
                        placeholder='Enter your email'
                    />
                    <input
                        required
                        value={passowrd}
                        onChange={(e) => {
                            setpassowrd(e.target.value);
                            console.log(e.target.value);
                        }}
                        className="outline-none bg-transparent placeholder-gray-600 border-2 rounded-full text-xl py-3 px-5 border-emerald-600 mt-3" type="password"
                        placeholder='Enter yor passowrd'
                    />
                    <button className='cursor-pointer rounded-full text-xl py-3 px-5 bg-emerald-600 mt-5'>login</button>
                </form>
            </div>
        </div>
    )
}

export default Login