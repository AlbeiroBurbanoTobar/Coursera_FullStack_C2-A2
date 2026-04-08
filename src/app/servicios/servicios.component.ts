import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';

import { ServicioFormComponent } from '../servicio-form/servicio-form.component';
import { Servicio, addServicio, removeServicio, upvoteServicio, downvoteServicio } from '../store/servicios.actions';
import { selectAllServicios } from '../store/servicios.selectors';

@Component({
  selector: 'app-servicios',
  standalone: true,
  imports: [CommonModule, ServicioFormComponent],
  templateUrl: './servicios.component.html',
  styleUrl: './servicios.component.css'
})
export class ServiciosComponent implements OnInit {

  // Observable al store de NgRx
  servicios$!: Observable<Servicio[]>;

  constructor(private store: Store) {}

  ngOnInit(): void {
    this.servicios$ = this.store.select(selectAllServicios);
  }

  // Requisito 6: recibe el evento emitido por el componente hijo (ServicioFormComponent)
  onServicioAgregado(servicio: Servicio): void {
    this.store.dispatch(addServicio({ servicio }));
  }

  // Requisito 9: dispatcher de la acción "borrar"
  eliminarServicio(id: number): void {
    this.store.dispatch(removeServicio({ id }));
  }

  // Requisito 10: voto a favor
  votarAFavor(id: number): void {
    this.store.dispatch(upvoteServicio({ id }));
  }

  // Requisito 10: voto negativo
  votarEnContra(id: number): void {
    this.store.dispatch(downvoteServicio({ id }));
  }
}
