import { Component, OnInit } from '@angular/core';
import { Ipro } from '../../models/prod';
import { ProductsService } from '../../service/products.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-product-dashboard',
  templateUrl: './product-dashboard.component.html',
  styleUrls: ['./product-dashboard.component.scss']
})
export class ProductDashboardComponent implements OnInit {

  prodArr : Array<Ipro> = []

  constructor(
    private _service : ProductsService,
    private _snackbar : SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetchD()
    this.onAdd()
    this.onUpdateP()
    this.onRemove()
  }

  trackById(index : number, o : Ipro){
    return o.id
  }

  onAdd(){
    this._service.newProObs$.subscribe(res => {
      this.prodArr.unshift(res)
      this._snackbar.opensnackbar(`Added successfully!!!`)
    })
  }

  fetchD(){
    this._service.fetchAllProducts().subscribe(res => {
      this.prodArr = res
       this._snackbar.opensnackbar(`Data fetched successfully!!!`)
    })
  }

  onUpdateP(){
    this._service.updateProObs$.subscribe(res => {
      let g = this.prodArr.findIndex(e => e.id === res.id)
      this.prodArr[g] = res
       this._snackbar.opensnackbar(`Updated successfully!!!`)
    })
  }

  onRemove(){
    this._service.removeProObs$.subscribe(res => {
      let get = this.prodArr.findIndex(u => u.id === res)
      this.prodArr.splice(get,1)
       this._snackbar.opensnackbar(`Removed successfully!!!`)
    })
  }

}
