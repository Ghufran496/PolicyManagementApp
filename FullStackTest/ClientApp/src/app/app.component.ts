import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  title = 'client-webapp';

  navActiveItem: any = [
    {
      name: 'View Policy',
      isActive: true,
    },
    {
      name: 'Add Policy',
      isActive: false,
    },
    {
      name: 'Edit Policy',
      isActive: false,
    },
  ];

  mobileNav: boolean = true;

  constructor(private router: Router) {}

  ngOnInit(): void {}

  selNav(navitem: string, urlnav: string, reload: boolean) {
    this.navActiveItem.forEach((item: any) => {
      item.isActive = item.name === navitem;
    });
    if (reload) {
      this.router.navigate([urlnav]);
    }
  }
}
