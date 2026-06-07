import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-featured',
  imports: [CommonModule],
  templateUrl: './featured.html',
  styleUrl: './featured.css',
})
export class Featured {
  selectedProject: any = null;

  projects = [
    // {
    //   id: 'drac',
    //   title: 'Full-Stack Web Application',
    //   shortDescription: 'Development of a website and e-commerce platform for a local association, including online payment processing, automated invoicing, and user registration functionality.',
    //   fullDescription: 'This full-stack application was built from scratch to serve a local association. It features a robust Spring Boot backend handling security, transactions, and automated PDF invoicing. The frontend is an Angular SPA providing a seamless user experience for event registration, e-commerce purchases, and member management. I integrated a payment gateway and established a CI/CD pipeline for automated deployments.',
    //   images: ['assets/images/drac.jpeg'],
    //   tags: ['Java', 'Spring', 'Angular', 'PrimeNG', 'PostgreSQL'],
    //   links: [
    //     { label: 'GitHub', url: 'https://github.com/leonprietobailo/drac-back' }
    //   ]
    // },
    {
      id: 'gradcam',
      title: 'Deep Learning for Computer Vision',
      shortDescription:
        'Deep learning–based defect detection system for metallurgical quality control, using Grad-CAM for explainable predictions.',
      fullDescription:
        'Developed as part of my Master\'s thesis in AI. This project explores multiple CNN architectures to identify structural defects in metallurgical manufacturing. Beyond just classification, it implements Grad-CAM (Gradient-weighted Class Activation Mapping) to highlight the specific regions of the image that caused the model to predict a defect. This explainability is crucial for industrial applications where "black box" models are often rejected.',
      images: ['assets/images/gradcam2.jpeg', 'assets/images/gradcam1.jpeg'],
      tags: ['Python', 'Keras', 'Grad-CAM', 'Fine-Tuning', 'Computer Vision'],
      links: [
        {
          label: 'GitHub',
          url: 'https://github.com/leonprietobailo/msc-cv-thesis',
        },
        { label: 'Website', url: 'https://tfm.leonprieto.com' },
      ],
    },
  ];

  openModal(project: any) {
    this.selectedProject = project;
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  }

  closeModal() {
    this.selectedProject = null;
    document.body.style.overflow = '';
  }
}
