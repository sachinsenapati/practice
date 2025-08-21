import React from 'react'
import { useLoaderData } from 'react-router-dom'
import { Outlet } from 'react-router-dom'

const Home = () => {
    const homePageData = useLoaderData()
    return (
        <>
            <div>Home</div>
            <div>{homePageData}</div>
            <Outlet/>
        </>

    )
}

export default Home