import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { MyProjects} from './my-projects/my-projects';
export const routes: Routes = [
    {path:'', component:Home},
    {path:'about', component:About},
    {path:'contact',component:Contact},
    {path:'projects', component: MyProjects},
    {path:'**', redirectTo:'/projects', pathMatch:'full'}
];
