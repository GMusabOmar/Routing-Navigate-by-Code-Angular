import { Component } from '@angular/core';

@Component({
  selector: 'app-home-page',
  standalone: false,
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  myItems: IProduct[] = [
    {
      id: 1,
      name: 'Hp',
      Price: 5000,
    },
    {
      id: 2,
      name: 'Hp proBook',
      Price: 5900,
    },
    {
      id: 3,
      name: 'Hp 4540s',
      Price: 6500,
    },
    {
      id: 4,
      name: 'Dell',
      Price: 7000,
    },
    {
      id: 5,
      name: 'Dell Gaming',
      Price: 8000,
    },
    {
      id: 6,
      name: 'Msi',
      Price: 12000,
    },
    {
      id: 7,
      name: 'Samsaung',
      Price: 2000,
    },
    {
      id: 8,
      name: 'Mac',
      Price: 13000,
    },
    {
      id: 9,
      name: 'Apple IPhone ProMax18',
      Price: 1500,
    },
    {
      id: 10,
      name: 'Lenovo',
      Price: 99000,
    },
  ];
}

interface IProduct {
  id: number;
  name: string;
  Price: number;
}
