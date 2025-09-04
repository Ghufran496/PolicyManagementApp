import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EditPolicyComponent } from './pages/edit-policy/edit-policy.component';
import { AddPolicyComponent } from './pages/add-policy/add-policy.component';
import { ViewPolicyComponent } from './pages/view-policy/view-policy.component';

const routes: Routes = [
  { path: 'view', component: ViewPolicyComponent },
  { path: '', redirectTo: 'view', pathMatch: 'full' },
  { path: 'edit', component: EditPolicyComponent },
  { path: 'add', component: AddPolicyComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
