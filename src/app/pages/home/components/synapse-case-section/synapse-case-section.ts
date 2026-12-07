import {
  Component,
  ElementRef,
  QueryList,
  TemplateRef,
  ViewChildren,
  inject,
  signal,
} from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import {
  SynapseMetric,
  SynapsePilotStep,
  SynapseScreenItem,
} from '../../../../core/models/site-content.model';
import { ContactService } from '../../../../core/services/contact.service';
import { WhatsappModal } from '../../../../shared/components/whatsapp-modal/whatsapp-modal';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-synapse-case-section',
  standalone: true,
  imports: [Icon],
  templateUrl: './synapse-case-section.html',
  styleUrl: './synapse-case-section.scss',
})
export class SynapseCaseSection {
  readonly contactService = inject(ContactService);
  private readonly modalService = inject(NgbModal);

  @ViewChildren('tabBtn') private tabButtons?: QueryList<ElementRef<HTMLButtonElement>>;

  readonly metrics: readonly SynapseMetric[] = [
    {
      value: '24/7',
      label: 'Autoatendimento imediato com IA nos manuais da empresa',
    },
    {
      value: '24h a 48h',
      label: 'Controle de SLA em horas corridas com alertas preventivos',
    },
    {
      value: '100%',
      label: 'Rastreabilidade cronológica de etapas, responsáveis e tempos',
    },
    {
      value: 'Zero',
      label: 'Vazamento de dados entre empresas clientes na plataforma',
    },
  ];

  readonly screens: readonly SynapseScreenItem[] = [
    {
      key: 'dashboard',
      tabLabel: 'Painel e SLA',
      screenTitle: 'Painel executivo de atendimento e SLA',
      headline: 'Visão executiva da operação e alertas preventivos de atraso',
      description:
        'Concentra em uma única tela os chamados abertos, em análise, respondidos e concluídos, com filtro por cliente e faixa vermelha de atenção para prazos críticos ou vencidos.',
      highlights: [
        'Contadores operacionais consolidados em tempo real por status',
        'Selos visuais de SLA (No prazo, Crítico até 4h, SLA Vencido e Encerrado)',
        'Atalhos diretos para o agente de IA, gestão de empresas e base documental',
      ],
      impact:
        'O gestor identifica gargalos em segundos antes que o atraso vire reclamação do cliente.',
      imageUrl: 'images/synapse/dashboard.webp',
      imageAlt:
        'Tela do painel executivo do Synapse Help Desk com contadores de chamados, alerta de SLA vencido e tabela de solicitações recentes',
    },
    {
      key: 'assistente-ia',
      tabLabel: 'Assistente IA',
      screenTitle: 'Assistente técnico IA (RAG)',
      headline: 'Autoatendimento 24/7 com IA baseada apenas nos manuais oficiais',
      description:
        'O usuário consulta procedimentos, regras de SLA e o andamento dos próprios chamados em linguagem natural, com busca semântica no PgVectorStore e cache semântico no Redis.',
      highlights: [
        'Respostas estritamente fundamentadas nos manuais técnicos vetorizados',
        'Memória contextual das últimas 20 interações vinculada à conta do usuário',
        'Quando não encontra a resposta, orienta a abertura de chamado com evidências',
      ],
      impact:
        'Reduz o volume de dúvidas repetitivas que ocupam a equipe técnica de sustentação.',
      imageUrl: 'images/synapse/assistente-ia.webp',
      imageAlt:
        'Tela do Assistente Técnico IA do Synapse respondendo dúvidas de SLA e listando chamados reais do usuário com perguntas frequentes ao lado',
    },
    {
      key: 'novo-chamado',
      tabLabel: 'Abrir chamado',
      screenTitle: 'Abertura guiada no portal do cliente',
      headline: 'Abertura guiada com evidências e regras visíveis para o cliente',
      description:
        'No portal isolado da empresa, o cliente informa o módulo ou automação afetada, prioridade, prazo de SLA entre 24h e 48h e anexa logs ou arquivos sem ruído por e-mail ou mensagens soltas.',
      highlights: [
        'Anexos em PDF, XML, JSON, planilhas e imagens salvos em storage privado',
        'Regras de atendimento e atalho para o Assistente IA antes do envio',
        'Isolamento multi-empresa garantido por autenticação corporativa Keycloak',
      ],
      impact:
        'A equipe recebe demandas completas desde o primeiro registro, eliminando retrabalho de triagem.',
      imageUrl: 'images/synapse/novo-chamado.webp',
      imageAlt:
        'Formulário de abertura de chamado do cliente no Synapse com seleção de automação, prazo de SLA de 24h e painel lateral de regras de atendimento',
    },
    {
      key: 'atendimento-chamado',
      tabLabel: 'Fluxo e notas',
      screenTitle: 'Atendimento, resposta oficial e notas internas',
      headline: 'Resposta oficial separada de notas técnicas internas',
      description:
        'Cada chamado concentra ações de fluxo, resposta oficial em destaque, comentários, anexos e notas internas invisíveis ao cliente, com notificações automáticas por e-mail a cada mudança.',
      highlights: [
        'Alternância para nota interna privada exclusiva da equipe técnica',
        'Homologação com encerramento ou reabertura em um clique pelo cliente',
        'Bloqueio automático de edição de SLA após entrada em análise técnica',
      ],
      impact:
        'Comunicação limpa para o cliente e alinhamento técnico preservado dentro do mesmo chamado.',
      imageUrl: 'images/synapse/atendimento-chamado.webp',
      imageAlt:
        'Detalhe de chamado no Synapse exibindo Resposta Oficial do Suporte em destaque, ações de fluxo e campo de comentário com opção de nota interna',
    },
    {
      key: 'historico-auditavel',
      tabLabel: 'Auditoria',
      screenTitle: 'Histórico cronológico auditável por etapa',
      headline: 'Linha do tempo cronológica com permanência exata por etapa',
      description:
        'Todas as transições de status ficam gravadas automaticamente com usuário responsável, data e hora de início e fim, tempo exato de permanência e observação registrada.',
      highlights: [
        'Registro imutável desde a abertura até a homologação final do cliente',
        'Medição precisa do tempo gasto em triagem, análise técnica e validação',
        'Evidência objetiva para prestação de contas em contratos B2B',
      ],
      impact:
        'Transparência total para auditorias internas e reuniões de acompanhamento com clientes.',
      imageUrl: 'images/synapse/historico-auditavel.webp',
      imageAlt:
        'Aba Histórico de Status no Synapse listando responsáveis, horários de início e fim, tempo de permanência e observações de cada etapa',
    },
    {
      key: 'base-rag',
      tabLabel: 'Base RAG',
      screenTitle: 'Base de conhecimento RAG e armazenamento privado',
      headline: 'Gestão centralizada de manuais com vetorização assíncrona',
      description:
        'Os documentos enviados pelo painel são armazenados no Cloudflare R2 com validação real de conteúdo via Apache Tika, deduplicação por hash MD5 e fila de vetorização no Redis Streams.',
      highlights: [
        'Upload direto ou por URL pré-assinada com status visível de indexação',
        'Organização por diretórios como manuais, FAQs de clientes e evidências',
        'Reprocessamento imediato para manter o assistente IA sempre atualizado',
      ],
      impact:
        'O conhecimento técnico da empresa deixa de depender de arquivos espalhados e alimenta a IA com segurança.',
      imageUrl: 'images/synapse/base-rag.webp',
      imageAlt:
        'Painel de Base de Conhecimento RAG e Arquivos no Synapse mostrando documento vetorizado em Cloudflare R2 com ações de reprocessamento e download',
    },
  ];

  readonly pilotSteps: readonly SynapsePilotStep[] = [
    {
      stepNumber: '01',
      phase: 'Semana 1',
      title: 'Diagnóstico e carga de manuais',
      description:
        'Mapeamento das automações e sistemas críticos, organização da documentação na base RAG e validação das respostas do assistente.',
    },
    {
      stepNumber: '02',
      phase: 'Semana 2',
      title: 'Portal no ar para equipe piloto',
      description:
        'Configuração das empresas participantes, acesso centralizado via Keycloak, prazos de SLA de 24h a 48h e alertas automáticos por e-mail.',
    },
    {
      stepNumber: '03',
      phase: 'Resultados',
      title: 'Operação mensurável e escalável',
      description:
        'Acompanhamento da redução de dúvidas repetitivas, cumprimento de SLA e histórico formal de homologações para expandir a toda a carteira.',
    },
  ];

  readonly activeKey = signal<string>(this.screens[0].key);
  readonly zoomedScreen = signal<SynapseScreenItem>(this.screens[0]);

  selectScreen(key: string): void {
    this.activeKey.set(key);
  }

  onTabKeydown(event: KeyboardEvent, currentIndex: number): void {
    const total = this.screens.length;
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
    const targetScreen = this.screens[nextIndex];
    this.activeKey.set(targetScreen.key);
    const btn = this.tabButtons?.get(nextIndex)?.nativeElement;
    btn?.focus();
    btn?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  openZoom(content: TemplateRef<unknown>, screen: SynapseScreenItem): void {
    this.zoomedScreen.set(screen);
    this.modalService.open(content, {
      centered: true,
      size: 'xl',
      ariaLabelledBy: 'synapseZoomModalTitle',
    });
  }

  openSynapseDemo(): void {
    this.contactService.selectTopic('case-synapse');
    this.modalService.open(WhatsappModal, {
      centered: true,
      size: 'lg',
      ariaLabelledBy: 'whatsappModalTitle',
    });
  }
}
