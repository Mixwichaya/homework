import { Routes } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Start } from './start/start';
import { Fast } from './fast/fast';
export const routes: Routes = [
    {path:'navbar',component:Navbar},
    {path:'start',component:Start},
    {path:'fast',component:Fast}

];
