import { Routes } from '@angular/router';
import { Home } from './components/pages/home/home';
import { About } from './components/pages/about/about';
import { NewMoment } from './components/pages/new-moment/new-moment';
import { Moment } from './components/pages/moment/moment';
import { EditMoment } from './components/pages/edit-moment/edit-moment';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'about', component: About},
    {path: 'moments/new', component: NewMoment},
    {path: 'moments/edit/:id', component: EditMoment},
    {path: 'moments/:id' , component: Moment}
];
