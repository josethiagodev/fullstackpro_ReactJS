import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/Home';
import Blog from './pages/Blog';
import Code from './pages/Code';
import NotFound from './pages/NotFound';
import Product from './pages/Product';

import Header from './components/Header';


export default function RoutesApp() {
    return (
        <BrowserRouter>
            <Header />
            <Routes>
                <Route path="/" element={ <Home /> } />
                <Route path="/blog" element={ <Blog /> } />
                <Route path="/code" element={ <Code /> } />
                <Route path="/product/:id" element={ <Product /> } />

                <Route path="*" element={ <NotFound /> } />
            </Routes>
        </BrowserRouter>
    )
}