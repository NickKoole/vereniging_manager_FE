import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/User.service';
import { toSignal } from '@angular/core/rxjs-interop';
import { ModalComponent } from '../modal/modal.component';
import { User } from '../../models/User';

@Component({
  selector: 'app-user-management',
  imports: [ ModalComponent, FormsModule ],
  templateUrl: './user-management.component.html',
  styleUrls: ['./user-management.component.scss']
})

export class UserManagementComponent implements OnInit {
  private userService = inject(UserService);
  public users = toSignal(this.userService.users$, { initialValue: [] });
  public showDeleteModal = false;
  public showEditModal = false;
  public selectedUser: User | null = null;
  public editUser: User = {} as User;
  public modalTitle: string = '';

  ngOnInit(): void {
    this.userService.getUsers();
  }

  public confirmDelete() {
    if (!this.selectedUser) {
      console.log('No user');
      return;
    }

    this.userService.deleteUser(this.selectedUser.email).subscribe({
      next: () => {
        this.closeModal();      
      },
      error: (err) => {
        console.error('Delete failed:', err);
      }
    });
  }

  public confirmEdit() {
    if (!this.editUser) return;

    const request = this.editUser.id
  }

  public closeModal() {
    this.showDeleteModal = false;
    this.showEditModal = false;
    this.selectedUser = null;
    this.editUser = {} as User;
  }

  public openDeleteModal(user: User) {
    this.modalTitle = 'Gebruiker verwijderen';
    this.showDeleteModal = true;
    this.selectedUser = user;
  }

  public openEditModal(user: User) {
    this.modalTitle = 'Gebruiker aanpassen';
    this.showEditModal = true;
    this.selectedUser = user;
    this.editUser = user ? { ...user } : {} as User;
  }
}
