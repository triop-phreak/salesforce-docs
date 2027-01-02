---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec0ab77f49d043c2038d6f6695004f423e50f34c89b26532fc9bc986558f41a1
title: Guia de migração manual do Tableau Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/guides/migration/emg_intro.md
canonical_url: https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 920b359177878d753d3465823d376f4a9354b027373085350ce9847ff829a010
description: Este guia explica como migrar manualmente sua implantação do Tableau Server para o Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Guia de migração manual do Tableau Cloud

Este guia explica como migrar manualmente sua implantação do Tableau Server para o Tableau Cloud.Resumindo, este guia é útil para administradores que executam um Tableau Server com menos de 100 usuários e que se sentem confortáveis com um processo de migração de autoatendimento totalmente manual.

Se você tiver muito mais usuários e seus requisitos de dados forem mais complexos, poderá se beneficiar trabalhando com [serviços profissionais ou um parceiro de migração experiente](https://www.tableau.com/pt-br/solutions/tableau-migration) para migrar para o Tableau Cloud.Mais abaixo, este tópico inclui orientações sobre como planejar sua migração.

Mas, primeiro, vamos garantir que você entenda por que migrar para o Tableau Cloud é provavelmente uma etapa inteligente para sua organização.

## Por que a migração pode fazer sentido

Se você estiver executando um único Tableau Server para um pequeno grupo de usuários, é quase impossível não economizar tempo e dinheiro migrando sua operação para o Tableau Cloud.A vantagem de mudar para o Tableau Cloud é a economia de tempo, que tende a ser escasso para a maioria de nós.E se você for um cientista ou analista de dados que se viu executando inesperadamente uma instalação do Tableau Server, migre e volte aos seus dados!

E as organizações maiores?Se sua organização exceder 100 usuários, sem dúvida você também vai se beneficiar da economia de custo e do tempo em escala.O Tableau Cloud foi criado para lidar com grandes organizações, mas este guia não.Se você deseja migrar para uma organização maior, confira [Migração do Tableau Cloud](https://www.tableau.com/pt-br/solutions/tableau-migration) onde você pode saber mais sobre como trabalhar com serviços profissionais ou um parceiro de migração experiente.

Para muitas organizações, o Tableau Cloud será mais rápido e confiável, com menos incômodo do que qualquer coisa que você esteja fazendo agora para manter o Tableau Server funcionando.Você nunca precisará enfrentar outra grande atualização de servidor, ou mesmo uma atualização de versão de manutenção, que, como você sabe, é apenas uma atualização disfarçada com outro nome.O Tableau Cloud está sempre executando a versão mais recente, com os recursos mais atualizados.Confiabilidade e desempenho são incorporados ao serviço.Após o processo de migração, seu tempo com o Tableau Cloud será gasto gerenciando usuários e dados.É isso.Você não estará solucionando erros de serviço ou combinando registros ou reiniciando várias vezes.

Trabalhe com seu gerente de conta para descobrir os custos de suporte a seus usuários.Ao avaliar o custo geral, lembre-se de que a métrica única de despesas de licenciamento por usuário não fornece uma comparação completa entre o SAAS e a hospedagem automática de um servidor.Essa comparação é especialmente simples se você não está incluindo o tempo gasto no gerenciamento do Tableau Server e o custo de capital para atualizar ou alugar o hardware.O custo anual de executar um único servidor na nuvem pode ser superior a US$ 10.000 por ano.E, claro, qualquer análise deve incluir custo de manutenção da equipe, atualizações periódicas e solução de problemas.

### Analise em mais detalhes

- Para obter uma avaliação rápida e relevante sobre a mudança para o Tableau Cloud, consulte a postagem do blog [Devo mover minhas análises para o Tableau Cloud?](https://www.tableau.com/pt-br/blog/should-i-move-my-analytics-cloud)
- Para obter mais informações sobre as vantagens de migrar do ambiente local ou auto-hospedado para o Tableau Cloud, consulte o artigo de pesquisa da GigaOm, [Resumo de decisão CxO: plataformas de Business Intelligence SaaS](https://portal.gigaom.com/report/cxo-decision-brief-saas-business-intelligence-platforms).
- Para obter um estudo de caso detalhando economia de custos e melhoria de desempenho no mundo real, consulte [A migração do Splunk para o Tableau Cloud elimina a sobrecarga administrativa do servidor e melhora o desempenho do painel](https://www.tableau.com/pt-br/solutions/customer/splunk-migrates-tableau-cloud-eliminates-server-admin-overhead).

## Quando a migração não faz sentido

A lista a seguir descreve cenários em que pode fazer sentido continuar gerenciando sua própria instância do Tableau Server em vez de migrar.Estamos empenhados em melhorar continuamente o Tableau Cloud e atualizaremos esta lista à medida que lançarmos novos recursos para preencher essas lacunas.No entanto, é importante verificar se o Tableau Cloud atende aos seus requisitos antes de decidir migrar.Certifique-se de validar seus requisitos antes de prosseguir com uma migração.

- **Regulamentação e residência de dados:** sua empresa opera em um espaço que deve estar em conformidade com um requisito regulatório (como FedRAMP, PCI etc.) ou uma residência de dados que o Tableau Cloud ainda não atende.[Revise nossa lista de conformidades atuais](https://compliance.salesforce.com/en/services/tableau-cloud) e volte sempre para saber quando novas certificações estiverem disponíveis.
- **Fontes de dados:** sua organização depende de uma solução de dados que não funciona com o Tableau Cloud, não é compatível com o Tableau Bridge ou está além do escopo de sua propriedade para extração de maneira compatível.Exemplos dessas fontes de dados incluem fontes de dados de cubo, conectores personalizados, arquivos empacotados do conector do Tableau (.taco), entre outros.O próximo tópico, [Planejamento da sua migração](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part1.htm) , aborda as diferentes fontes de dados com suporte e as opções disponíveis no Tableau Cloud.Você também pode baixar gratuitamente [Avaliação de preparação técnica para migração para o Tableau Cloud](https://exchange.tableau.com/products/921) para ver quais fontes de dados você está usando atualmente e se elas são compatíveis com o Tableau Cloud.
- **Capacidade do site:** se você tiver mais de 1 terabyte de dados, confira [Advanced Management para Tableau Cloud](https://help.tableau.com/current/online/pt-br/itm_intro.htm).Caso contrário, revise [Capacidade do site do Tableau Cloud](https://help.tableau.com/current/online/pt-br/to_site_capacity.htm) para otimizar qualquer consolidação necessária.[Avaliação de preparação técnica para migração para o Tableau Cloud](https://exchange.tableau.com/products/921) pode ajudar você a identificar ativos que exigirão consolidação.
- **Autenticação:** se você precisar de LDAP para um armazenamento de identidades externo, uma autenticação Kerberos ou uma autenticação delegada Kerberos.
- **Gerenciamento de dados:** os fluxos do Tableau Prep não são compatíveis com o Tableau Bridge.Se você precisar de atualizações de dados automatizadas com fluxos do Tableau Prep para dados atrás de uma rede privada, consulte [Como executar fluxos do Tableau Prep Conductor com dados locais no Tableau Cloud](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=pt-br).Os fluxos do Tableau Prep usando Python também não são compatíveis com o Tableau Bridge.

## Quem deve ler este guia?

Este guia foi escrito para a pessoa ou equipe de pessoas que realizará a migração para o Tableau Cloud.O guia foi desenvolvido para instalações do Tableau Server com 100 usuários ou menos.Este guia fornece um processo manual passo a passo para levar sua organização do Tableau Server para um site totalmente funcional no Tableau Cloud em uma ou duas semanas.

Depois de migrar e criar a principal funcionalidade administrativa (identidade/usuário, configuração do site, autenticação, conexão de dados etc.) no Tableau Cloud, a maior parte da migração de conteúdo pode ser compartilhada com os criadores da sua organização.Um "criador" é um usuário que possui uma licença baseada na função de criador.Dependendo de seus objetivos, você (o administrador) ou seus criadores podem migrar o conteúdo.Por esse motivo, criamos uma parte do conteúdo relacionado à migração que você pode indicar aos seus criadores.Os usuários que migram conteúdo precisam ter uma licença Creators e acesso ao [Tableau Desktop](https://www.tableau.com/pt-br/products/desktop).Se os criadores migrarem fluxos do Tableau Prep, eles também deverão ter o Tableau Prep Builder instalado.

## Pós-migração

Neste guia, faremos o possível para cobrir o máximo possível da plataforma Tableau Cloud, mas há alguns recursos que os administradores não podem configurar em nome de seus usuários finais.Os usuários precisarão fazer algumas atualizações em seu conteúdo após a conclusão da migração.Também existem alguns recursos que são melhores para recriar novamente no Tableau Cloud com o benefício de usar a funcionalidade nativa da nuvem.

### Diferenças de recursos no Tableau Cloud

Como mencionado anteriormente, executar o Tableau Cloud em vez de gerenciar seu próprio Tableau Server é muito menos trabalhoso do ponto de vista administrativo.Você pode encontrar uma lista resumida das diferenças de recursos no tópico de ajuda do Tableau Server, _Considerações técnicas para migração do Tableau Server para o Tableau Cloud_ ([Windows](https://help.tableau.com/current/server/pt-br/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/migrate_server_to_cloud_overview.htm)).Abaixo estão alguns dos itens mais comuns.

- No Tableau Cloud, como o administrador, você não tem acesso direto ao _Repositório do Tableau Server_ ([Windows](https://help.tableau.com/current/server/pt-br/server_process_repository.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/server_process_repository.htm)).Em vez disso, você pode usar [Informações administrativas](https://help.tableau.com/current/online/pt-br/adminview_insights_manage.htm) para entender o que está acontecendo no ambiente do Tableau, incluindo o estado atual de licenciamento e o desempenho.
- Acesso a visitantes não está disponível no Tableau Cloud.Em vez disso, use [Aplicativos conectados](https://help.tableau.com/current/online/pt-br/connected_apps.htm) para ampliar o acesso.
- Embora a capacidade completa de fontes personalizadas não seja compatível, um conjunto de fontes do Google está disponível para uso com conteúdo publicado.
- O Tableau Cloud usa um modelo de locatário e site para administração.Usando o [Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_intro.htm), você pode criar vários sites no seu locatário, da mesma forma que faz no Tableau Server.Por padrão, você pode criar até 3 sites do Tableau Cloud.Essa capacidade aumenta dependendo da edição do Tableau que você adquirir — até 10 sites com [Enterprise](https://help.tableau.com/current/online/pt-br/to_tab_enterprise_features.htm) e um máximo de 50 sites com [Tableau+](https://help.tableau.com/current/online/pt-br/to_tab_plus_features.htm).

Execute a [Avaliação de preparação técnica para migração para o Tableau Cloud](https://exchange.tableau.com/products/921) para entender se há algum caso de uso que precise ser adaptado antes de migrar para o Tableau Cloud.

### Tarefas que precisam ser concluídas pelos usuários finais

Existem alguns recursos que os administradores não podem configurar em nome de seus usuários finais ou que requerem reconfiguração manual.Disponibilizamos uma lista completa separadamente como uma [Lista de verificação de migração do usuário final](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part7.htm) para que você possa compartilhá-la diretamente com seus usuários, mas essas tarefas incluem:

- Webhooks
- Incorporação de atualizações de soluções
- Atualização dos scripts da API REST
- Configuração da extensão de análise

## Compatibilidade de versão

 Como regra geral, nossa documentação é baseada em versões recentes do Tableau Server, mas como o processo abordado neste guia não é uma migração programática ou automatizada, não prevemos problemas com a migração de versões anteriores do Tableau Server para o Tableau Cloud.Estritamente falando, o processo neste guia é mais "porta" do que "migração" quando se trata de configurações administrativas.

## Licenciamento

O Tableau Cloud usa o licenciamento de assinatura com base na função.O Tableau Server oferece suporte ao licenciamento de assinatura com base na função e aos modelos de preços herdados.Se você estiver em um modelo de licenciamento diferente (anterior), entre em contato com a equipe de conta do Tableau para converter seu licenciamento em assinatura baseada em função.

## Suporte adicional

Depois de ler este material, você pode decidir que prefere não fazer uma migração manual sozinho e prefere deixar isso para um especialista.Em caso afirmativo, entre em contato com um de nossos [parceiros de migração experientes](https://www.tableau.com/pt-br/solutions/tableau-migration#partners) para saber como eles podem ajudá-lo a acelerar a migração para o Tableau Cloud.

## Fluxo de trabalho de migração

Este guia é organizado de acordo com um processo passo a passo para migrar para o Tableau Cloud:

1. [Planejamento da sua migração](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part1.htm)
2. [Criar e configurar um site do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part2.htm)
3. [Migrar conexões virtuais](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part2-5.htm)
4. [Migrar fontes de dados, pastas de trabalho e fluxos do Prep para o Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part3.htm)
5. [Recrie agendamentos de atualização para o Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part4.htm)
6. [Configurar permissão e acesso a conteúdo para usuários migrados](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part5.htm)
7. [Adicionar usuários remanescentes ao Tableau Nuvem](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part6.htm)
8. [Lista de verificação de migração do usuário final](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part7.htm)