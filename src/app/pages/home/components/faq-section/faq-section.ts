import { Component, inject } from '@angular/core';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';
import { FaqItem } from '../../../../core/models/site-content.model';
import { ContactService } from '../../../../core/services/contact.service';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-faq-section',
  standalone: true,
  imports: [NgbAccordionModule, Icon],
  templateUrl: './faq-section.html',
  styleUrl: './faq-section.scss',
})
export class FaqSection {
  readonly contactService = inject(ContactService);

  readonly faqs: readonly FaqItem[] = [
    {
      id: 'faq-segmentos',
      question: 'Você atende pequenas e médias empresas de qualquer segmento?',
      answer:
        'Sim. Embora cada empresa tenha particularidades, os desafios de atendimento ao cliente, presença digital, automação de rotinas e organização de dados acontecem em todos os setores, de clínicas, escritórios e prestadores de serviços a comércios, escolas e pequenas indústrias. Na conversa inicial, entendo a sua operação antes de propor qualquer solução.',
    },
    {
      id: 'faq-contratacao',
      question: 'Como funciona o formato de contratação, o contrato e o comprovante fiscal?',
      answer:
        'O atendimento é conduzido diretamente por Carlos Rocha como profissional autônomo (pessoa física). Antes do início, formalizamos contrato de prestação de serviços com escopo fechado, cronograma e marcos de pagamento vinculados às entregas (entrada e validação por etapa). Para a contabilidade da empresa, a comprovação ocorre via contrato formal, recibo de prestação de serviços ou RPA (Recibo de Pagamento Autônomo), conforme a política fiscal da contratante.',
    },
    {
      id: 'faq-agentes-ia',
      question: 'Como funcionam os agentes de IA no WhatsApp? Há risco de respostas erradas ou bloqueio do número?',
      answer:
        'Os agentes de IA são configurados com foco em controle, segurança e conformidade com a LGPD: utilizam a API Oficial do WhatsApp Business (Meta) para evitar riscos de bloqueio de número e trabalham estritamente sobre as informações validadas do seu negócio, com regras claras do que podem responder, tom adequado ao cliente e critérios definidos para encaminhar situações específicas para atendimento humano.',
    },
    {
      id: 'faq-propriedade-lgpd',
      question: 'O código do sistema e as automações em n8n ficam com a minha empresa? Como fica a LGPD?',
      answer:
        'Sim. Tanto o código-fonte de sistemas e sites sob medida quanto as automações em n8n implantadas em VPS própria pertencem à sua empresa, evitando dependência de fornecedor e cobranças abusivas por usuário ou por execução. Além disso, os projetos seguem boas práticas da LGPD, com isolamento dos dados no ambiente do cliente e controle rigoroso de acesso.',
    },
    {
      id: 'faq-projeto-pronto',
      question: 'Preciso já ter todo o projeto desenhado antes de entrar em contato?',
      answer:
        'Não. Basta saber qual problema ou gargalo deseja resolver, como demora para responder clientes, tarefas repetitivas em planilhas ou um site que não gera contatos. A partir da conversa inicial, ajudo a organizar o fluxo, priorizar o que traz mais retorno primeiro e estruturar um plano realista.',
    },
    {
      id: 'faq-prazos',
      question: 'Quais são os prazos médios e como acompanho o andamento?',
      answer:
        'O prazo varia conforme o tipo de solução: sites corporativos e automações enxutas costumam sair em poucas semanas, enquanto sistemas sob medida são divididos em entregas parciais. Você acompanha cada etapa com validações práticas antes de avançar para a seguinte.',
    },
    {
      id: 'faq-evolucao',
      question: 'Posso começar com algo pontual, como um site ou automação, e evoluir depois?',
      answer:
        'Sim, inclusive recomendo essa abordagem quando faz sentido para o momento da empresa. Podemos resolver primeiro o ponto mais urgente, como melhorar a página institucional ou automatizar um atendimento, e depois integrar novas automações, agentes de IA ou módulos sob medida.',
    },
  ];
}
