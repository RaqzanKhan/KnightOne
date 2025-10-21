import { Component, ElementRef } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'knightone';
  constructor(private el: ElementRef) { }

  scrollToSection(sectionId: string) {
    const element = this.el.nativeElement.querySelector('#' + sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  showBlog = false;

  openBlogSection() {
    this.showBlog = true;
  }

  closeBlogSection() {
    this.showBlog = false;
  }
  slickInit(e: any) {
    console.log('Slick initialized!', e);
  }
}
