import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { UserManagementComponent } from './components/user-management/user-management.component';
import { TrainingManagementComponent } from './components/training-management/training-management.component';
import { MyTimetableComponent } from './components/my-timetable/my-timetable.component';
import { MyTrainingComponent } from './components/my-training/my-training.component';

export const routes: Routes = [
    { path: 'home', component: HomeComponent },
    { path: 'about', component: AboutComponent},
    { path: 'rooster', component: MyTimetableComponent},
    { path: 'trainingschemas', component: MyTrainingComponent},
    { path: 'gebruikers-beheren', component: UserManagementComponent},
    { path: 'trainingen-beheren', component: TrainingManagementComponent},
    { path: '', redirectTo: 'home', pathMatch: 'full'},
    { path: '**', redirectTo: 'home'}
];
