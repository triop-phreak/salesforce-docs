---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 607cc5efcde9644427e3e8d875335396adc327f9570c1ca98fa89a4c6b04c831
title: Como criar gráficos do Salesforce
collection: architect
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/architect/next/pt-br/reference-diagrams/guides/introduction.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/pt-br/reference-diagrams/guide/introduction.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: b4a8aee58c83a600b1f669f61b12582061729d4a22b1912a77aec77d7a52ee20
products:
  - Diagramas de referência
  - Architect Site Content Repo
updated_at: 2024-09-01T00:00:00Z
---
## Introdução

Os diagramas são uma ferramenta essencial e uma parte importante do trabalho arquitetônico. Eles nos permitem comunicar muitas ideias diferentes a muitos tipos diferentes de partes interessadas.

Os gráficos ajudam as equipes de entrega a se manterem alinhadas, servindo como uma única fonte de verdade sobre as realidades de implementações e produtos. Os gráficos também são uma maneira crítica de capacitar as partes interessadas dos negócios a tomar as decisões de compra e tecnologia certas.

**Diagramas devem sempre:**

- Ler da esquerda para a direita e de cima para baixo o mais de perto possível
- Transmita uma mensagem de forma concisa, com um escopo adequado de informações para legibilidade
- Use [componentes padrão do Salesforce Diagrams](https://staging.architect.salesforce.com/docs/architect/pt-br/reference-diagrams/guide/kit-of-parts), incluindo cartões e um cabeçalho com uma descrição clara descrevendo o conteúdo, o escopo e o propósito do diagrama

## Escopo do diagrama

O escopo de um diagrama deve ser limitado apenas às informações críticas a serem transmitidas para um tópico específico. Qualquer coisa que não seja necessária para capturar a mensagem que você pretende comunicar deve ser excluída. Vários diagramas podem (e devem) ser criados para capturar conceitos variados, a fim de comunicar com mais clareza e limitar o foco do conteúdo do diagrama.

- Defina as informações/mensagem essenciais que você precisa transmitir ao seu público
- Classifique escopos lógicos para focar as informações para capturar a mensagem
- Identifique os tipos de diagrama mais adequados para usar como modelos

## Tipos de diagrama

O Salesforce Diagrams definiu nossos tipos de diagramas mais úteis/populares para ajudá-lo a utilizar facilmente modelos e entender convenções de diagramação. Nossos recursos atuais são classificados como:

### Mapas de capacidade

- Capture a combinação de propriedades e os principais recursos relevantes incluídos em uma solução
- Foco em funcionalidade, valores e fatores de negócios

✨ Encontre Mapas de capacidade na [Galeria de arquitetura de referência](https://staging.architect.salesforce.com/docs/architect/pt-br/reference-diagrams/guide/section-capability-map)

### Paisagens do sistema

- Capture os produtos e/ou sistemas técnicos envolvidos em uma determinada implementação
- Concentre-se nas propriedades, nos aspectos de propriedade específicos e nas conexões entre as propriedades

✨ Encontre exemplos e modelos de Paisagem do Sistema na [Galeria de Arquitetura de Referência](https://staging.architect.salesforce.com/docs/architect/pt-br/reference-diagrams/guide/section-system-landscape)

### Arquiteturas de soluções

- Inclua produtos ou tecnologias com integração, comportamento e/ou funcionalidade
- Concentre-se nas conexões detalhadas e/ou nos aspectos de comunicação entre as propriedades

✨ Encontre exemplos e modelos de Arquitetura de soluções na [Galeria de Arquitetura de Referência](https://staging.architect.salesforce.com/docs/architect/pt-br/reference-diagrams/guide/section-solution-architecture)

### Roteiro

- Ajude as organizações a planejar e visualizar a implementação estratégica de recursos, componentes, recursos e sistemas ao longo do tempo
- Forneça uma visão clara da ordem de implementação, das dependências e das prioridades

✨ Encontre exemplos e modelos de roteiro na [Galeria de Arquitetura de Referência](https://staging.architect.salesforce.com/docs/architect/pt-br/reference-diagrams/guide/section-roadmap)

### Interação/Processo/Fluxos

- Capture etapas baseadas em tempo, fluxos de dados ou interações necessárias para dar suporte a um processo
- Concentre e esclareça (com numeração sequencial) a ordem dos aspectos/propriedades

✨ Encontre exemplos e modelos de diagramas de Interação, Processo e Fluxo na [Galeria de Arquitetura de Referência](https://staging.architect.salesforce.com/docs/architect/pt-br/reference-diagrams/guide/section-interaction-process-flow)

### Modelos de dados/ERDs

- Capture entidades (objetos), relacionamentos e conceitos para implementações de metadados

✨ Encontre exemplos e modelos de Modelo de dados na [Galeria de modelos de dados](https://developer.salesforce.com/docs/platform/data-models/guide/get-started.html)

Veja exemplos dos Tipos de diagrama na [Galeria de Arquitetura de Referência](https://staging.architect.salesforce.com/diagrams) ou na nossa [Galeria de modelos de dados](https://developer.salesforce.com/docs/platform/data-models/guide/get-started.html) dedicada. Use um modelo para criar rapidamente ou facilmente um diagrama para seu caso de uso.

## Etapas para criar um diagrama:

- Defina o **escopo** da mensagem que você precisa transmitir:

  - _Pense no seu público, quais propriedades/aspectos você precisa representar, quais informações são necessárias para capturar a mensagem e o que pode ser excluído._

- Certifique-se de que haja um **Cabeçalho** com um **Título** claro e uma **Descrição** concisa e bem formulada que capture o propósito, o escopo e a mensagem do seu diagrama

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-header.png" alt="Assegure que haja um Cabeçalho com um Título claro e uma Descrição concisa e bem formulada que capture o propósito, o escopo e a mensagem do seu diagrama."></img>

- Use **Cartões** para capturar as propriedades (sistemas, conceitos, entidades, etc.)

- Capture detalhes da propriedade ou os principais aspectos / recursos conforme necessário em **Atributos do cartão**

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-cards.png" alt="Atributos do cartão"></img>

- Exibir relacionamentos conforme necessário com **Conectores** entre as propriedades do cartão

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-connectors.png" alt="Conectores"></img>

- Incorporar **Ícones de cartão** quando útil, disponível e/ou apropriado

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-cardicons.png" alt="Ícones de cartão"></img>

- Use **Ícones de rodapé** e **Ícone de rodapé** para capturar qualquer outro aspecto essencial da propriedade

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-footerfootericons.png" alt="Ícones de rodapé"></img>

**Aviso:** devido a uma limitação atual com o Lucidchart, os ícones de rodapé em diagramas criados a partir de um modelo são desbloqueados do cartão. Você precisará reencaixar os ícones arrastando-os para o centro do rodapé.

Consulte a [página Componentes padrão](https://staging.architect.salesforce.com/docs/architect/pt-br/reference-diagrams/guide/kit-of-parts) para obter mais detalhes e práticas recomendadas.

**Tem informações ou perguntas sobre o Salesforce Diagrams?** Por favor, informe-nos seus pensamentos [aqui](https://docs.google.com/forms/d/e/1FAIpQLSe5RmVA2ZtpfGlR2u436FA4QN6QmJGdAWxtZ_AcRLMAH_US9Q/viewform?usp=sf_link).
