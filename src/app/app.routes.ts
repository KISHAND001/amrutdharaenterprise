import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/pages/home.component';
import { CatalogComponent } from './features/products/pages/catalog.component';
import { ProductDetailComponent } from './features/products/pages/product-detail.component';
import { ContactComponent } from './features/contact/pages/contact.component';
import { AboutComponent } from './features/about/pages/about.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Amrutdhara Enterprise | Home' },
  { path: 'products', component: CatalogComponent, title: 'Products | Amrutdhara Enterprise' },
  { path: 'products/:id', component: ProductDetailComponent, title: 'Product Details | Amrutdhara Enterprise' },
  { path: 'about', component: AboutComponent, title: 'About | Amrutdhara Enterprise' },
  { path: 'contact', component: ContactComponent, title: 'Contact | Amrutdhara Enterprise' },
  { path: '**', redirectTo: '' }
];
