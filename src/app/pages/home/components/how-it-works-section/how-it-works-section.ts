import { Component } from '@angular/core';
import { ProcessStep } from '../../../../core/models/site-content.model';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-how-it-works-section',
  standalone: true,
  imports: [Icon],
  templateUrl: './how-it-works-section.html',
  styleUrl: './how-it-works-section.scss',
})
export class HowItWorksSection {
  readonly steps: readonly ProcessStep[] = [
    {
      stepNumber: '1',
      title: 'Conversa inicial e diagnóstico',
      description:
        'Alinhamento rápido para entender como sua empresa atende hoje, onde estão os gargalos operacionais e qual resultado você espera alcançar.',
      outcome: 'Sem compromisso e sem termos técnicos desnecessários.',
    },
    {
      stepNumber: '2',
      title: 'Definição de escopo e proposta',
      description:
        'Organização clara do que será construído, divisão em entregas objetivas, prazos realistas e investimento transparente.',
      outcome: 'Previsibilidade do que entra em cada fase do projeto.',
    },
    {
      stepNumber: '3',
      title: 'Desenvolvimento e validação',
      description:
        'Construção acompanhada de perto, com demonstrações práticas ao longo do processo para validar textos, fluxos e regras junto à sua equipe.',
      outcome: 'Ajustes em tempo hábil para aderência total à operação.',
    },
    {
      stepNumber: '4',
      title: 'Publicação e próximos passos',
      description:
        'Entrada em produção assistida, orientações objetivas de uso para o time, refinamentos pós-lançamento e suporte para futuras evoluções.',
      outcome: 'Solução no ar com tranquilidade e autonomia para a empresa.',
    },
  ];
}
