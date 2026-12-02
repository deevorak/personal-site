import { Component, inject } from '@angular/core';
import { DifferentiatorItem } from '../../../../core/models/site-content.model';
import { ContactService } from '../../../../core/services/contact.service';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-why-work-section',
  standalone: true,
  imports: [Icon],
  templateUrl: './why-work-section.html',
  styleUrl: './why-work-section.scss',
})
export class WhyWorkSection {
  readonly contactService = inject(ContactService);

  readonly differentiators: readonly DifferentiatorItem[] = [
    {
      icon: 'award',
      title: 'Mais de 20 anos em engenharia corporativa',
      description:
        'Vivência consolidada em projetos críticos de empresas, garantindo arquitetura madura, código estável e evolução sustentável no longo prazo.',
    },
    {
      icon: 'people',
      title: 'Clareza de fluxo herdada de sistemas públicos',
      description:
        'Experiência em sistemas voltados ao atendimento ao cidadão, onde organização de jornada, linguagem simples e confiabilidade são indispensáveis.',
    },
    {
      icon: 'person-check',
      title: 'Contato direto com quem projeta e desenvolve',
      description:
        'Alinhamento objetivo do diagnóstico à publicação, sem intermediários comerciais nem perda de contexto entre o que foi combinado e o que vai para o ar.',
    },
    {
      icon: 'compass',
      title: 'Foco em resultado operacional, sem jargões',
      description:
        'Cada decisão técnica é traduzida para impacto real na rotina da empresa: atender mais rápido, eliminar retrabalho e organizar dados.',
    },
  ];
}
