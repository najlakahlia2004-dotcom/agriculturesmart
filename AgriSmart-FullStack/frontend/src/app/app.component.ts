import {Component, OnInit, inject} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {HttpClient} from '@angular/common/http';
interface Crop {id?:number; name:string; location:string; area:number; status:string; notes:string;}
const empty=():Crop=>({name:'',location:'',area:1,status:'SAIN',notes:''});
@Component({selector:'app-root',standalone:true,imports:[CommonModule,FormsModule],templateUrl:'./app.component.html'})
export class AppComponent implements OnInit {
 private http=inject(HttpClient); crops:Crop[]=[]; draft=empty(); error=''; busy=false; loading=true; search=''; page='dashboard';
 ngOnInit(){this.load();}
 get filtered(){const q=this.search.toLowerCase();return this.crops.filter(c=>(c.name+' '+c.location).toLowerCase().includes(q));}
 get area(){return this.crops.reduce((sum,c)=>sum+c.area,0);}
 get alerts(){return this.crops.filter(c=>c.status!=='SAIN').length;}
 load(){this.loading=true;this.error='';this.http.get<Crop[]>('/api/crops').subscribe({next:cs=>{this.crops=cs;this.loading=false;},error:()=>{this.error='Connexion au serveur impossible. Vérifiez Spring Boot et MySQL.';this.loading=false;}});}
 edit(c:Crop){this.draft={...c};this.page='crops';}
 save(){if(this.busy||!this.draft.name.trim()||!this.draft.location.trim()||!(this.draft.area>0))return;this.busy=true;this.error='';const d=this.draft;const request=d.id?this.http.put<Crop>('/api/crops/'+d.id,d):this.http.post<Crop>('/api/crops',d);request.subscribe({next:()=>{this.busy=false;this.draft=empty();this.load();},error:()=>{this.busy=false;this.error='Enregistrement impossible.';}});}
 remove(c:Crop){if(!confirm('Supprimer cette parcelle ?'))return;this.http.delete('/api/crops/'+c.id).subscribe({next:()=>this.load(),error:()=>this.error='Suppression impossible.'});}
 reset(){this.draft=empty();}
}
