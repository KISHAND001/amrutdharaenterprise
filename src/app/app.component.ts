import { HostListener, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { PRODUCT_CATEGORIES } from './core/models/product-categories';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html'
})
export class AppComponent {
  private readonly router = inject(Router);

  year = new Date().getFullYear();
  searchTerm = '';
  isSticky = false;
  showBackToTop = false;
  readonly categoryMenus = PRODUCT_CATEGORIES;

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isSticky = window.scrollY > 45;
    this.showBackToTop = window.scrollY > 300;
  }

  searchProducts(): void {
    const search = this.searchTerm.trim();
    this.router.navigate(['/products'], { queryParams: { search: search || null } });
    this.searchTerm = '';
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
