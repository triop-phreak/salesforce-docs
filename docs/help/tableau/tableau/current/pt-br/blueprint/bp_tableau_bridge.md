---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6590b70726cf89ae02b960be31eb561d442e5302e457fedbb3a7bef8643e105c
title: Implantação do Tableau Bridge
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_tableau_bridge.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_tableau_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72c0842f4fa54ea21c81e6623c092234d82a1fadb5bdbf69bd838d2fff8c1ae9
description: Blueprint guidance on deploying Tableau Bridge to connect Tableau Cloud to private data, with management models.
---
[Pular para o conteúdo principal](#main-content)

# Implantação do Tableau Bridge

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

Observação: este tópico se aplica somente ao Tableau Cloud.

A maioria das empresas tem uma arquitetura de dados híbrida, com dados em ambientes de nuvem pública (ou seja, AWS Redshift, Snowflake, Google BiqQuery, Azure Synapse etc.), ambientes locais (ou seja, servidores SQL, Oracle, arquivos) e ambientes de nuvem privada (VPCs). O Tableau Bridge torna seus dados privados disponíveis, atualizados e prontos para serem analisados no Tableau Cloud. O Tableau Bridge é um software cliente executado em uma máquina da sua rede, seja totalmente local ou em uma nuvem privada virtual.

O Tableau Bridge é um software independente, fornecido sem custo adicional, para ser usado com o Tableau Cloud. É um cliente fino que você instala atrás de um firewall para permitir a conectividade entre os dados locais e o Tableau Cloud. O cliente fino funciona com o Tableau Cloud para manter atualizadas as fontes de dados conectadas aos dados locais, que o Tableau Cloud não pode acessar diretamente, por meio de uma conexão criptografada de saída.

O Bridge foi desenvolvido para escalabilidade vertical e horizontal. Na maioria dos casos, você terá em sua organização a configuração e o gerenciamento de vários clientes, ou um agrupamento de clientes. Cada Bridge pode executar várias consultas em tempo real e várias atualizações de extração simultaneamente.

## Modelos de gerenciamento

Embora não haja restrições na configuração e gerenciamento do Bridge em sua organização, a implantação do Bridge provavelmente se enquadrará em um dos dois modelos de gerenciamento padrão. O modelo de gerenciamento que você usa depende do tipo de dados locais para os quais sua implantação do Bridge deve oferecer suporte.

Para a maioria dos casos, recomendamos que os clientes utilizem um modelo centralizado para gerenciar o Tableau Bridge.

- Um modelo centralizado significa que os clientes trabalham como um recurso agrupado, e o uso é distribuído com balanceamento de carga. Isso permite que os clientes escalonem o uso do Bridge facilmente.
- Se as fontes de dados do cliente abrangerem vários segmentos de rede com comunicação restrita, é melhor utilizar um modelo de gerenciamento misto, já que os Bridges precisarão ser implantados em cada segmento para se comunicar diretamente com o Tableau Cloud.

## Gerenciamento centralizado

Um modelo de gerenciamento centralizado oferece suporte ao agrupamento de clientes e é otimizado para manter os dados relacionais atualizados. Com os clientes configurados para o agrupamento, as consultas em tempo real e os trabalhos de atualização acontecem em paralelo nos clientes disponíveis.

Por exemplo, se você tiver 20 atualizações e cinco clientes em execução e disponíveis, pode esperar que cada cliente seja alocado para executar quatro tarefas de atualização cada.

Usar este modelo significa que:

- Como administrador de site, você configurou e desativou clientes do Bridge conforme necessário.
- Para proprietários de fontes de dados, isso significa que eles podem:
    - Ter fluxos de trabalho de publicação ininterruptos que detectem se o Bridge é necessário.
    - Editar ou atualizar as credenciais do banco de dados diretamente no Tableau Cloud.
- Agendar atualizações do Tableau Cloud diretamente usando as Agendas recomendadas.
- Para dados de arquivo, o Gerenciamento centralizado fornece acesso aos dados disponíveis em sua organização (como arquivos em um compartilhamento de rede). Se um arquivo estiver disponível apenas em uma máquina específica, consulte as seções a seguir.

## Gerenciamento misto

Um modelo de gerenciamento misto é necessário se o Bridge facilitar a conectividade para fontes de dados que se conectam aos dados disponíveis na rede e arquivos de dados disponíveis apenas em uma máquina individual. Com este modelo, além dos benefícios do modelo de gerenciamento centralizado, clientes “nomeados” ou designados devem ser gerenciados separadamente para suportar alguns dados de arquivo.

Usar este modelo significa que:

- Ao programar atualizações, as fontes de dados que se conectam aos dados do arquivo precisam ser atribuídas a um cliente específico. Ao agendar uma atualização, o cliente só fica visível para o proprietário da fonte de dados se o proprietário estiver conectado ao próprio cliente com a mesma conta do Tableau Cloud.
- Apenas uma atualização pode acontecer por vez para fontes de dados que se conectam aos dados do arquivo. Se você precisa que as atualizações ocorram simultaneamente, considere designar clientes “nomeados” adicionais para suportar uma taxa de transferência mais alta.
- Como administrador do site, se você desejar manter a propriedade do cliente, também deve possuir as fontes de dados atribuídas ao cliente especificado.

Principais considerações para a implantação do Tableau Bridge:

- Enquanto administrador do site, ao planejar sua implantação é importante saber a quais dados seus usuários estão se conectando, o tipo de conexão que estão usando e como esses tipos de conexão afetam como as fontes de dados podem ser gerenciadas. Para obter mais informações, consulte o tópico Conectividade com o Tableau Bridge.
- Conheça as diretrizes de hardware para ambientes virtuais que executam o Bridge. Para obter mais informações, consulte o tópico Hardware recomendado para o Tableau Bridge.
- Para aproveitar as atualizações de segurança e os recursos mais recentes, sempre instale a versão mais recente do cliente Bridge da página Versões do Tableau Bridge. Para obter mais informações, consulte o tópico Instalação do Bridge.
- Instalar e configurar o Bridge é simples. No entanto, existem algumas etapas adicionais que você deve realizar antes de prosseguir com sua implantação. Para obter mais informações, consulte o tópico Implantação do Bridge.
- Use a capacidade de simultaneidade para determinar o número de Tableau Bridges a serem implantados em sua organização. Como prática recomendada, sugerimos que você configure mais um Tableau Bridge para além do necessário, caso um Bridge ou máquina virtual fique inoperante inesperadamente. Para obter mais informações, consulte o tópico Capacidade de agrupamento.

Para obter mais informações, consulte:

- [Página inicial do Tableau Bridge](https://help.tableau.com/current/online/pt-br/data_fresh_sync_section.htm)
- [Introdução ao Tableau Bridge](https://help.tableau.com/current/online/pt-br/qs_refresh_local_data.htm)
- [Planejar a implantação do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_scale.htm)
- [Conectividade com o Tableau Bridge](https://help.tableau.com/current/online/pt-br/to_sync_local_data.htm)
- [Segurança do Tableau Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_security.htm)