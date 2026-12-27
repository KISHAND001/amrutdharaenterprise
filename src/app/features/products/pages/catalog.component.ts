import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CatalogApiService } from '../../../core/services/catalog-api.service';
import { Product } from '../../../core/models/product.model';
import { PRODUCT_CATEGORIES } from '../../../core/models/product-categories';

@Component({
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './catalog.component.html',
  styleUrl: './product-pages.css'
})
export class CatalogComponent implements OnInit {
  private readonly api = inject(CatalogApiService);
  private readonly route = inject(ActivatedRoute);
  readonly categories = [
    ...PRODUCT_CATEGORIES.map(category => category.name),
    'RO Water Purifier'
  ];

  products: Product[] = [];
  category = '';
  subCategory = '';
  search = '';
  loading = true;
  error = '';
  private timer?: ReturnType<typeof setTimeout>;

  get subCategories(): string[] {
    return PRODUCT_CATEGORIES.find(item => item.name === this.category)?.subCategories ?? [];
  }

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      this.category = params.get('category') ?? '';
      this.subCategory = params.get('subCategory') ?? '';
      this.search = params.get('search') ?? '';
      this.load();
    });
  }

  setCategory(category: string): void {
    this.category = category;
    this.subCategory = '';
    this.load();
  }

  imageUrl(path: string): string {
    return this.api.getImageUrl(path);
  }

  load(): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.loading = true;
      this.api.getProducts(this.category, this.search, this.subCategory).subscribe({
        next: products => {
          this.products = products;
          this.loading = false;
          this.error = '';
        },
        error: () => {
          this.loading = false;
          this.error = 'Could not connect to API. Start the .NET backend and verify the API URL.';
        }
      });
    }, 180);
  }
}
