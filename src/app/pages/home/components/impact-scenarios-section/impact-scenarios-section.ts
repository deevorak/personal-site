import { Component, ElementRef, ViewChildren, QueryList, inject, signal } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ImpactScenario, SolutionTopicKey } from '../../../../core/models/site-content.model';
import { ContactService } from '../../../../core/services/contact.service';
import { WhatsappModal } from '../../../../shared/components/whatsapp-modal/whatsapp-modal';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-impact-scenarios-section',
  standalone: true,
  imports: [Icon],
  templateUrl: './impact-scenarios-section.html',
  styleUrl: './impact-scenarios-section.scss',
})
export class ImpactScenariosSection {
  readonly contactService = inject(ContactService);
  private readonly modalService = inject(NgbModal);

  @ViewChildren('tabBtn') private tabButtons?: QueryList<ElementRef<HTMLButtonElement>>;

  readonly scenarios: readonly ImpactScenario[] = [
    {
      key: 'agentes-ia',
      tabLabel: 'Agentes de IA',
      headline: 'Primeiro atendimento imediato no WhatsApp, sem perda de leads fora do horário',
      imageUrl: 'images/scenario-ia.webp',
      imageAlt: 'Recepção executiva com iluminação azul ciano representando triagem ágil com inteligência artificial',
      beforeTitle: 'Antes',
      beforeText:
        'Clientes aguardam horas por respostas repetitivas sobre horários, serviços e requisitos, enquanto a equipe interrompe tarefas críticas para responder mensagens básicas.',
      afterTitle: 'Depois',
      afterText:
        'O agente responde em segundos usando a base validada da empresa, realiza a triagem inicial e encaminha o resumo estruturado ao responsável certo.',
      outcome: 'Triagem instantânea 24/7 com regras claras de transferência para atendimento humano.',
      ctaLabel: 'Quero um agente de IA na minha empresa',
    },
    {
      key: 'automacao-processos',
      tabLabel: 'Automação de processos',
      headline: 'Fim do copia e cola entre formulários, planilhas e notificações internas',
      imageUrl: 'images/scenario-automacao.webp',
      imageAlt: 'Blocos arquitetônicos conectados por canais de luz ciano representando automação de processos',
      beforeTitle: 'Antes',
      beforeText:
        'Dados de pedidos e atendimentos são digitados manualmente em vários lugares, gerando atrasos, falhas de conferência e retrabalho diário.',
      afterTitle: 'Depois',
      afterText:
        'Webhooks e fluxos automatizados conectam captação, agendamentos, cadastros e alertas internos sem intervenção manual da equipe.',
      outcome: 'Menos erros operacionais e horas semanais devolvidas para vendas e entregas.',
      ctaLabel: 'Quero automatizar minhas rotinas',
    },
    {
      key: 'sistemas-sob-medida',
      tabLabel: 'Sistemas sob medida',
      headline: 'Operação centralizada em um sistema moldado às regras reais do negócio',
      imageUrl: 'images/scenario-sistema.webp',
      imageAlt: 'Estação de engenharia executiva exibindo arquitetura de software estruturada em monitor ultrawide',
      beforeTitle: 'Antes',
      beforeText:
        'A empresa tenta adaptar processos únicos a planilhas frágeis ou ferramentas genéricas que não conversam entre si nem controlam permissões.',
      afterTitle: 'Depois',
      afterText:
        'Sistema web próprio com controle de acesso seguro, histórico completo de clientes e fluxo desenhado exatamente para o modo como sua equipe opera.',
      outcome: 'Base sólida para crescer em etapas com controle total dos dados da empresa.',
      ctaLabel: 'Quero avaliar um sistema sob medida',
    },
    {
      key: 'sites-corporativos',
      tabLabel: 'Sites corporativos',
      headline: 'Presença digital rápida e convincente que transforma visitas em conversas',
      imageUrl: 'images/scenario-site.webp',
      imageAlt: 'Notebook em alumínio escuro sobre pedra arquitetônica exibindo interface luminosa',
      beforeTitle: 'Antes',
      beforeText:
        'Site lento, genérico ou desatualizado que não passa credibilidade e depende apenas de redes sociais para tentar gerar contatos comerciais.',
      afterTitle: 'Depois',
      afterText:
        'Página institucional de alto desempenho, otimizada para o Google e celulares, com proposta clara e caminho direto para o WhatsApp ou e-mail.',
      outcome: 'Mais autoridade na primeira impressão e conversão contínua de novos clientes.',
      ctaLabel: 'Quero renovar meu site corporativo',
    },
  ];

  readonly activeKey = signal<SolutionTopicKey>('agentes-ia');

  selectScenario(key: SolutionTopicKey): void {
    this.activeKey.set(key);
  }

  onTabKeydown(event: KeyboardEvent, currentIndex: number): void {
    const total = this.scenarios.length;
    let nextIndex = currentIndex;

    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % total;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    } else {
      return;
    }

    event.preventDefault();
    const targetScenario = this.scenarios[nextIndex];
    this.activeKey.set(targetScenario.key);
    const btn = this.tabButtons?.get(nextIndex)?.nativeElement;
    btn?.focus();
    btn?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  openScenarioInquiry(topic: SolutionTopicKey): void {
    this.contactService.selectTopic(topic);
    this.modalService.open(WhatsappModal, {
      centered: true,
      size: 'lg',
      ariaLabelledBy: 'whatsappModalTitle',
    });
  }
}
