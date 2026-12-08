import { Component, inject } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SolutionItem, SolutionTopicKey } from '../../../../core/models/site-content.model';
import { ContactService } from '../../../../core/services/contact.service';
import { WhatsappModal } from '../../../../shared/components/whatsapp-modal/whatsapp-modal';
import { Icon } from '../../../../shared/components/icon/icon';
import { SynapseCaseSection } from '../synapse-case-section/synapse-case-section';

@Component({
  selector: 'app-solutions-section',
  standalone: true,
  imports: [Icon, SynapseCaseSection],
  templateUrl: './solutions-section.html',
  styleUrl: './solutions-section.scss',
})
export class SolutionsSection {
  readonly contactService = inject(ContactService);
  private readonly modalService = inject(NgbModal);

  readonly solutions: readonly SolutionItem[] = [
    {
      key: 'agentes-ia',
      title: 'Agentes de IA para atendimento',
      icon: 'robot',
      summary:
        'Assistentes configurados para responder dúvidas, triar demandas e agilizar o primeiro contato com regras e limites bem definidos.',
      practicalResults: [
        'Respostas rápidas sobre serviços, horários, requisitos e orientações iniciais.',
        'Triagem organizada antes de encaminhar o cliente para a sua equipe.',
        'Limites claros do que a IA responde e quando acionar atendimento humano.',
      ],
      segmentExamples: 'Clínicas, escritórios, prestadores de serviços, comércios e atendimento local.',
      ctaLabel: 'Solicitar diagnóstico de IA',
    },
    {
      key: 'sites-corporativos',
      title: 'Sites corporativos',
      icon: 'globe2',
      summary:
        'Páginas institucionais rápidas, responsivas e otimizadas para fortalecer a credibilidade da empresa e gerar contatos qualificados.',
      practicalResults: [
        'Comunicação direta do que a empresa faz e por que vale conversar com você.',
        'Estrutura rápida e legível em celulares, tablets e computadores.',
        'Caminhos estratégicos para WhatsApp e e-mail sem distrações visuais.',
      ],
      segmentExamples: 'Empresas que buscam autoridade profissional e captação além das redes sociais.',
      ctaLabel: 'Solicitar diagnóstico de site',
    },
    {
      key: 'automacao-processos',
      title: 'Automação de processos',
      icon: 'arrow-repeat',
      summary:
        'Eliminação de tarefas repetitivas e manuais, conectando sistemas e tornando o dia a dia operacional mais previsível.',
      practicalResults: [
        'Menos retrabalho copiando informações entre formulários, planilhas e atendimentos.',
        'Notificações, registros e encaminhamentos executados de forma automática.',
        'Mais tempo da equipe dedicado a vendas, entregas e atendimento estratégico.',
      ],
      segmentExamples: 'Rotinas administrativas, cadastros, aprovações, envios e fluxos internos.',
      ctaLabel: 'Solicitar diagnóstico de automação',
    },
    {
      key: 'sistemas-sob-medida',
      title: 'Sistemas completos sob medida',
      icon: 'layers',
      summary:
        'Aplicações web desenvolvidas para a realidade da sua operação quando ferramentas genéricas já não acompanham o crescimento.',
      practicalResults: [
        'Ferramenta moldada ao processo real da empresa, superando planilhas soltas.',
        'Organização segura de cadastros, históricos, pedidos ou atendimentos.',
        'Base estruturada para evoluir em etapas conforme orçamento e prioridade.',
      ],
      segmentExamples: 'Operações com regras particulares, permissões de acesso e dados críticos.',
      ctaLabel: 'Solicitar diagnóstico de sistema',
    },
  ];

  openTopicInquiry(topic: SolutionTopicKey): void {
    this.contactService.selectTopic(topic);
    this.modalService.open(WhatsappModal, {
      centered: true,
      size: 'lg',
      ariaLabelledBy: 'whatsappModalTitle',
    });
  }
}
