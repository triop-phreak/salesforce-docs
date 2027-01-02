---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fdafe590c4b623011ba5292d75f18471c11abf817412edac76c1d98356c4faa
title: Otimização do desempenho do Tableau Server na AWS
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ts_aws_performance_optimization.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ts_aws_performance_optimization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cfb8d50b89c495e18a0661a5e801bf7d2d9d988b85f12ecf5e587a63541ae35a
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Otimização do desempenho do Tableau Server na AWS

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server-linux/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Otimizar o desempenho do Tableau Server, quando ele está instalado na instância do Amazon EC2 na nuvem da AWS, adiciona outra dimensão ao ajuste da sua solução Tableau Server. Esta seção aborda o ajuste do Tableau Server para a nuvem. Para obter informações sobre o ajuste de desempenho, consulte [Visão geral do desempenho do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/perf.htm). Para obter informações sobre as ferramentas que podem ser usadas para ajudar a otimizar o desempenho, consulte [Recursos de desempenho](https://help.tableau.com/current/server-linux/pt-br/perf_resources.htm).

É importante ter em mente que cada implementação do Tableau Server na AWS é diferente, porque a carga de trabalho de cada pessoa é única. Os funcionários da sua empresa são diferentes, utilizam dados diferentes, fazem perguntas diferentes e têm necessidades de negócios diferentes que os de outra empresa. Por este motivo, recomendamos testar as suas cargas de trabalho no Tableau Server em tipos de instância do Amazon EC2 diferentes, antes de colocá-las em produção. As demandas da sua carga de trabalho provavelmente serão influenciadas pelos seguintes fatores:

- Uso pesado, leve ou moderado da Extração de Dados do Tableau
- A proporção de pessoas que visualizam em relação àquelas que interagem com as exibições e painéis
- As atualizações de extração de dados do Tableau que ocorrem durante ou após o horário comercial
- O número de indivíduos simultâneos durante um determinado período
- A complexidade da exibição e do painel
- O tamanho da comunidade que utiliza a Criação na Web do Tableau

## Práticas recomendadas de desempenho

As práticas recomendadas a seguir podem ser úteis para consulta durante a implementação do Tableau na AWS:

- Sempre execute, no mínimo, 8 núcleos por instância do Amazon EC2
    
    Mesmo com um número relativamente baixo de usuários, as instâncias do EC2 com menos de 16 vCPUs (o equivalente a 8 núcleos) não apresentam um desempenho bom e consistente. Por exemplo, uma instância r4.4xlarge, com 16 vCPUs, pode lidar com mais usuários em um tempo de resposta e taxa de erro menores, do que duas instâncias r4.2xlarge, que têm 8vCPUs cada. Esse padrão é consistente à medida que você faz o escalonamento, com quatro instâncias de 16vCPU e duas instâncias de 32vCPU superando bastante o desempenho de oito instâncias de 8vCPU.
- A carga de trabalho é um fator determinante dos resultados
    
    A robustez da sua carga de trabalho tem um papel fundamental na determinação do desempenho dela em diferentes tipos de instância do EC2. Por exemplo, ao usar um conjunto diferente de painéis, você perceberá diferenças óbvias no desempenho das mesmas instâncias de máquina virtual subjacentes. Não é muito útil tentar comparar o desempenho usando qualquer outra carga de trabalho que não seja a sua.
- Quando mais CPU, melhor
    
    A CPU é o obstáculo principal para o desempenho do Tableau Server. Em geral, quando há mais necessidade de trabalho com o Tableau, recomendamos que usar CPUs maiores e melhores.
- Certifique-se de que a sua instância do Amazon EC2 tenha RAM suficiente
    
    Quando executamos as mesmas cargas de trabalho em instâncias com menos CPU e mais RAM, temos mais transações por segundo (TPS), tempo de resposta mais curto e menor taxa de erro. As instâncias do EC2 com pouca RAM podem anular o benefício de uma CPU de ponta. Na produção, execute com, no mínimo, 30 GB de RAM, mas o ideal é 8 GB de RAM por núcleo. Embora seja importante escolher uma instância com muita CPU, a execução do Tableau Server em instâncias com pouca RAM levará a um desempenho baixo — independentemente de quanta CPU tiver.
- Você pode querer usar volumes baseados em SSD, mas pode não precisar de Provisioned IOPS
    
    O Tableau Server tem vários processos e componentes, incluindo um banco de dados de capacidade industrial (PostgreSQL) que armazena os metadados do sistema. O Tableau Server precisa de um nível razoável de rendimento de disco para um bom desempenho, por isso aconselhamos o uso somente dos volumes baseados em SSD do Elastic Block Store (EBS). Os discos magnéticos não têm o rendimento necessário para lidar de forma eficaz com as solicitações do banco de dados. No nosso teste, executamos os volumes General Purpose SSD (gp2) e os de Provisioned IOPS do EBS, com dois discos de EBS usados para a maioria dos testes. A maior parte dos volumes de EBS tem 1.500 Provisioned IOPS. Após executar os testes novamente com General Purpose SSDs, nossos resultados foram quase idênticos, com cargas de trabalho moderadamente exigentes. Embora haja casos em que certamente o Provisioned IOPS fará uma diferença óbvia no desempenho das cargas de trabalho do seu Tableau Server no AWS, você não deve pressupor que precisa de Provisioned IOPS como padrão. A melhor maneira de descobrir é testar você mesmo as cargas de trabalho do seu Tableau Server.