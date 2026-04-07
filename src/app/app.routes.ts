import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Details } from './details/details';
import { Login } from './login/login';
import { Register } from './register/register';
import { Products } from './products/products';
import { AdminProducts } from './admin/admin-products/admin-products';

export const routes: Routes = [
    {path:"", component: Home},
    {path:"about", component: About},
    {path:"details", component: Details},
    {path:"products", component: Products},
    {path:"login", component: Login},
    {path:"register", component: Register},
    {path:"admin/products", component: AdminProducts},
    {path:"**", redirectTo:""}
];

