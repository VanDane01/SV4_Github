import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { PageNotFound } from './page-not-found/page-not-found';
import { Depreciation } from './depreciation/depreciation';
import { Aba } from './aba/aba';
import { Login } from './login/login';

export const routes: Routes = [
  {path:'',redirectTo:'home',pathMatch:'full'},
  {path:'home', component: Home },
  {path:'about', component: About},
  {path:'contact', component: Contact},
  {path:'depreciation',component:Depreciation},
  {path:'aba',component:Aba},
  {path:'login',component:Login},
  {path:'**', component:PageNotFound}
];
