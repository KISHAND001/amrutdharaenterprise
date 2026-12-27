import {Component,inject} from '@angular/core';import {CommonModule} from '@angular/common';import {FormBuilder,ReactiveFormsModule,Validators} from '@angular/forms';import {ActivatedRoute,RouterLink} from '@angular/router';import {CatalogApiService} from '../../../core/services/catalog-api.service';
import {ContactRequest} from '../../../core/models/product.model';
@Component({standalone:true,imports:[CommonModule,ReactiveFormsModule,RouterLink],templateUrl:'./contact.component.html'})
export class ContactComponent{
private fb=inject(FormBuilder);private api=inject(CatalogApiService);private route=inject(ActivatedRoute);
form=this.fb.group({name:['',[Validators.required,Validators.maxLength(100)]],email:['',[Validators.required,Validators.email]],phone:[''],subject:['',[Validators.required]],message:['',[Validators.required,Validators.maxLength(2000)]]});
success='';error='';sending=false;
constructor(){const p=this.route.snapshot.queryParamMap.get('product');if(p)this.form.patchValue({subject:p});}
invalid(n:string){const c=this.form.get(n);return !!c&&c.invalid&&(c.touched||c.dirty);}
submit(){
  this.success='';
  this.error='';
  if(this.form.invalid){
    this.form.markAllAsTouched();
    return;
  }

  const value=this.form.getRawValue();
  const request: ContactRequest={
    fullName: value.name ?? '',
    email: value.email ?? '',
    phone: value.phone ?? '',
    subject: value.subject ?? '',
    message: value.message ?? ''
  };

  this.sending=true;
  this.api.sendContact(request).subscribe({
    next:r=>{
      this.success=r.message;
      this.form.reset();
      this.sending=false;
    },
    error:()=>{
      this.error='Unable to submit enquiry. Check API connection.';
      this.sending=false;
    }
  });
}
}
