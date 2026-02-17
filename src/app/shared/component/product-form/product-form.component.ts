import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ProductsService } from '../../service/products.service';
import { Ipro } from '../../models/prod';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {

  productForm !: FormGroup
  isInEditMode : boolean = false
  editId !: string

  constructor(
    private _service : ProductsService
  ) { }

  ngOnInit(): void {
    this.cresteForm()
    this.patchData()
  }

  cresteForm(){
    this.productForm = new FormGroup({
      name : new FormControl(null,[Validators.required]),
      overview : new FormControl(null,[Validators.required]),
      image : new FormControl(null,[Validators.required]),
    })
  }

  get f(){
    return this.productForm.controls
  }

  onSubmit(){
    if(this.productForm.valid){
      let obj = this.productForm.value
      console.log(obj);

      this._service.createProd(obj).subscribe(res => {
        this.productForm.reset()
        this._service.setEditPro({...obj,id:res.name})
      })
      
    }

  }


  patchData(){
    this._service.editProObs$.subscribe(res => {
      this.productForm.patchValue(res)
      this.isInEditMode = true
      this.editId = res.id
    })
  }

  onUpdate(){
    if(this.productForm.valid){
      let obj : Ipro = {
        ...this.productForm.value,
        id : this.editId
      }
      console.log(obj);

      this._service.updatePro(obj).subscribe(res => {
        this.isInEditMode = false
        this.productForm.reset()

        this._service.setUpdatePro(obj)
      })
      
    }
  }

}
