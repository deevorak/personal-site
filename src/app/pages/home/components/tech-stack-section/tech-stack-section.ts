import { Component } from '@angular/core';
import { TechBusinessBenefit, TechCategory } from '../../../../core/models/site-content.model';
import { Icon } from '../../../../shared/components/icon/icon';

@Component({
  selector: 'app-tech-stack-section',
  standalone: true,
  imports: [Icon],
  templateUrl: './tech-stack-section.html',
  styleUrl: './tech-stack-section.scss',
})
export class TechStackSection {
  readonly businessBenefits: readonly TechBusinessBenefit[] = [
    {
      icon: 'sliders',
      title: 'Custo previsível e enxuto',
      description:
        'Roda em servidor próprio sob medida, sem mensalidades crescentes por usuário ou por volume de execuções.',
    },
    {
      icon: 'shield-check',
      title: 'Segurança corporativa desde o dia 1',
      description:
        'Controle de acesso, isolamento de dados e histórico rastreável sem improvisos ou ferramentas frágeis.',
    },
    {
      icon: 'layers',
      title: 'Zero aprisionamento (vendor lock-in)',
      description:
        'Tecnologias abertas e consolidadas no mercado: o código e a infraestrutura pertencem à sua empresa.',
    },
  ];

  readonly categories: readonly TechCategory[] = [
    {
      title: 'Backend corporativo e segurança de acesso',
      subtitle: 'Base sólida para regras de negócio críticas, APIs e controle de usuários.',
      icon: 'shield-lock',
      items: [
        {
          name: 'Java 25',
          role: 'Linguagem corporativa moderna, de alta performance e estabilidade para sistemas duradouros.',
          iconUrl: 'icons/tech/java.svg',
        },
        {
          name: 'Spring Boot',
          role: 'Framework consolidado para estruturar APIs seguras, organizadas e fáceis de evoluir.',
          iconUrl: 'icons/tech/spring.svg',
        },
        {
          name: 'Keycloak',
          role: 'Gestão centralizada de login, perfis de acesso e autenticação segura (SSO e OAuth2).',
          iconUrl: 'icons/tech/keycloak.svg',
        },
      ],
    },
    {
      title: 'Agentes de IA, automação e eventos',
      subtitle: 'Fluxos inteligentes, integrações entre sistemas e processamento em tempo real.',
      icon: 'cpu',
      items: [
        {
          name: 'n8n',
          role: 'Orquestração ágil de automações, webhooks, atendimento no WhatsApp e fluxos com IA.',
          iconUrl: 'icons/tech/n8n.svg',
        },
        {
          name: 'Apache Kafka',
          role: 'Mensageria e eventos assíncronos para integrar rotinas de alto volume sem perda de dados.',
          iconUrl: 'icons/tech/kafka.svg',
        },
        {
          name: 'APIs REST, Webhooks e LLMs',
          role: 'Conexão controlada entre canais de atendimento, modelos de IA e regras da empresa.',
          iconUrl: 'icons/tech/openai.svg',
        },
      ],
    },
    {
      title: 'Dados, memória para IA e armazenamento',
      subtitle: 'Persistência confiável, respostas rápidas e busca inteligente sobre documentos.',
      icon: 'database-check',
      items: [
        {
          name: 'PostgreSQL com pgvector',
          role: 'Banco relacional robusto com busca vetorial para agentes de IA consultarem sua base com precisão.',
          iconUrl: 'icons/tech/postgres.svg',
        },
        {
          name: 'Redis',
          role: 'Cache e controle de estado em memória para respostas instantâneas, filas e sessões.',
          iconUrl: 'icons/tech/redis.svg',
        },
        {
          name: 'Cloudflare R2',
          role: 'Armazenamento em nuvem de documentos, anexos e arquivos com alta disponibilidade e baixo custo.',
          iconUrl: 'icons/tech/cloudflare.svg',
        },
      ],
    },
    {
      title: 'Infraestrutura, containers e front-end',
      subtitle: 'Implantação previsível, escalável e ajustada ao porte e orçamento da operação.',
      icon: 'hdd-network',
      items: [
        {
          name: 'Docker',
          role: 'Empacotamento em containers para implantação limpa, reproduzível e rápida em qualquer servidor.',
          iconUrl: 'icons/tech/docker.svg',
        },
        {
          name: 'Kubernetes',
          role: 'Orquestração com alta disponibilidade e escala quando o projeto exige maior porte.',
          iconUrl: 'icons/tech/kubernetes.svg',
        },
        {
          name: 'VPS Linux, Angular e Bootstrap',
          role: 'Servidores dimensionados sob medida, sem desperdício, e interfaces web rápidas e responsivas.',
          iconUrl: 'icons/tech/linux-tux.svg',
          secondaryIconUrls: ['icons/tech/angular.svg', 'icons/tech/bootstrap.svg'],
        },
      ],
    },
  ];
}
