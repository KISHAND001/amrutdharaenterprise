import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogApiService } from '../../../core/services/catalog-api.service';
import { Product } from '../../../core/models/product.model';
import { PRODUCT_CATEGORIES } from '../../../core/models/product-categories';

@Component({
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  private readonly catalogApi = inject(CatalogApiService);

  readonly categories = PRODUCT_CATEGORIES;
  readonly applications = PRODUCT_CATEGORIES.flatMap(category =>
    category.subCategories.map(subCategory => ({
      category: category.name,
      displayName: category.displayName,
      subCategory,
      icon: category.icon,
      description: `Browse ${subCategory.toLowerCase()} ${category.name.toLowerCase()} products and specifications.`
    }))
  );
  readonly highlights = [
    { count: PRODUCT_CATEGORIES.length, title: 'Product families', icon: 'fas fa-boxes' },
    {
      count: PRODUCT_CATEGORIES.reduce((total, category) => total + category.subCategories.length, 0),
      title: 'Catalogue categories',
      icon: 'fas fa-th-large'
    },
    {
      count: PRODUCT_CATEGORIES.filter(category => category.subCategories.includes('Industries')).length,
      title: 'Families with industry options',
      icon: 'fas fa-industry'
    },
    {
      count: PRODUCT_CATEGORIES.find(category => category.name === 'Geyser')?.subCategories.length ?? 0,
      title: 'Geyser types',
      icon: 'fas fa-fire'
    }
  ];

  featuredProducts: Product[] = [];
  featuredProductsLoading = true;
  featuredProductsError = '';

  ngOnInit(): void {
    this.catalogApi.getProducts().subscribe({
      next: products => {
        const productsWithImages = products.filter(product => product.imageUrl);
        this.featuredProducts = (productsWithImages.length ? productsWithImages : products).slice(0, 3);
        this.featuredProductsLoading = false;
      },
      error: () => {
        this.featuredProductsLoading = false;
        this.featuredProductsError = 'Featured products could not be loaded. You can still browse the full catalogue.';
      }
    });
  }

  imageUrl(path: string): string {
    return this.catalogApi.getImageUrl(path);
  }
}
