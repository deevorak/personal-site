import { Component, inject } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SolutionItem, SolutionTopicKey } from '../../../../core/models/site-content.model';
import { ContactService } from '../../../../core/services/contact.service';
import { WhatsappModal } from '../../../../shared/components/whatsapp-modal/whatsapp-modal';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-solutions-section',
  standalone: true,
  imports: [Icon],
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
        'Assistentes integrados via API Oficial do WhatsApp Business (Meta), configurados para responder dúvidas, triar demandas e respeitar a LGPD com regras e limites bem definidos.',
      practicalResults: [
        'Integração pela API Oficial do WhatsApp Business (Meta), evitando riscos de bloqueio do número.',
        'Respostas rápidas baseadas na documentação real da empresa, com tratamento de dados aderente à LGPD.',
        'Triagem organizada e critérios claros de quando acionar o atendimento humano, sem improvisos.',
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
        'Eliminação de tarefas repetitivas com fluxos em n8n rodando em VPS própria da empresa, conectando sistemas sem cobranças abusivas por execução.',
      practicalResults: [
        'Menos retrabalho copiando informações entre formulários, planilhas e atendimentos.',
        'Infraestrutura self-hosted (n8n em servidor próprio) pertencente à sua empresa, sem taxas crescentes por tarefa.',
        'Notificações, registros e encaminhamentos automáticos para a equipe focar em vendas e entregas.',
      ],
      segmentExamples: 'Rotinas administrativas, cadastros, aprovações, envios e fluxos internos.',
      ctaLabel: 'Solicitar diagnóstico de automação',
    },
    {
      key: 'sistemas-sob-medida',
      title: 'Sistemas completos sob medida',
      icon: 'layers',
      summary:
        'Aplicações web desenvolvidas para a realidade da sua operação com código-fonte entregue ao cliente, controle de acesso e aderência à LGPD.',
      practicalResults: [
        'Ferramenta moldada ao processo real da empresa, superando planilhas soltas e sistemas rígidos.',
        'Propriedade do código e dos dados na sua infraestrutura, sem mensalidades por usuário adicional nem aprisionamento.',
        'Permissões de acesso, histórico rastreável e conformidade com a LGPD desde a arquitetura inicial.',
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
