import {Component,OnInit,inject} from '@angular/core';import {ActivatedRoute,RouterLink} from '@angular/router';import {CatalogApiService} from '../../../core/services/catalog-api.service';import {Product} from '../../../core/models/product.model';
@Component({standalone:true,imports:[RouterLink],templateUrl:'./product-detail.component.html',styleUrl:'./product-pages.css'})
export class ProductDetailComponent implements OnInit{private route=inject(ActivatedRoute);private api=inject(CatalogApiService);product?:Product;features:string[]=[];error='';
ngOnInit(){this.api.getProduct(Number(this.route.snapshot.paramMap.get('id'))).subscribe({next:p=>{this.product=p;this.features=(p.features||'').split(';').map(x=>x.trim()).filter(Boolean);},error:()=>this.error='Product not found or API unavailable.'});}
imageUrl(path: string): string { return this.api.getImageUrl(path); }
}
