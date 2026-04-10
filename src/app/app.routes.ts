import { Routes } from '@angular/router';
import { Main } from './components/main/main';
import { Blog } from './components/blog/blog';
import { About } from './components/about/about';
import { Errorpage } from './components/errorpage/errorpage';

export const routes: Routes = [
    {
        path : "",
        component : Main
    },
    {
        path : "blog",
        component : Blog
    },
    {
        path : "about",
        component : About
    },
    {
        path : "**",
        component : Errorpage
    }
];
