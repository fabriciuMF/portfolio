import { Component, OnInit } from '@angular/core';
import { TranslationLoaderService } from '../service/translation-loader.service';
import { locale as english } from '../shared/i18n/en';
import { locale as deutsch } from '../shared/i18n/de';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent implements OnInit {
  skillGroups: { title: string; items: string[] }[] = [
    { title: 'Languages', items: ['Java', 'Go', 'PHP', 'TypeScript / JavaScript', 'Python', 'SQL'] },
    { title: 'Backend', items: ['Spring Boot', 'Java EE', 'Maven', 'REST / SOAP APIs', 'Microservices', 'JUnit, Mockito'] },
    { title: 'Frontend', items: ['Angular', 'Vue.js', 'Thymeleaf', 'HTML, CSS, Bootstrap'] },
    { title: 'Databases', items: ['PostgreSQL', 'MySQL', 'SQL Server'] },
    { title: 'DevOps & Infra', items: ['Linux', 'Docker, Docker Compose', 'GitHub Actions', 'NGINX', 'Hetzner Cloud', 'Git, GitHub, GitLab'] },
    { title: 'Security', items: ['OpenSSF Scorecard', 'IEC 62443', 'CVE, OSV, EPSS', 'Active Directory, Microsoft 365'] },
    { title: 'Ways of working', items: ['Agile, Scrum (SFPC)', 'Code reviews', 'AI coding tools (Claude Code, Codex) with review and tests'] },
  ];

  constructor(private _translationLoaderService: TranslationLoaderService) {
    this._translationLoaderService.loadTranslations(english, deutsch);
  }

  ngOnInit(): void {
  }

}

    
    
  
