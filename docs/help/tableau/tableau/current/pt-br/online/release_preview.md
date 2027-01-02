---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3bb9c2070706a9b87965dbe028b1682f69919601ce7c5ca39cbcdcf04ad02d5
title: Sobre a visualização de versão do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/release_preview.md
canonical_url: https://help.tableau.com/current/online/pt-br/release_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 318acb11b35f01bbc0cd7caf73be2fb93d9ae14cb893e9410f218e8239704131
description: Create release preview sites to assess Tableau Cloud major releases before production.
---
[Pular para o conteúdo principal](#main-content)

# Sobre a visualização de versão do Tableau

A partir de abril de 2025, os [administradores de nuvem](https://help.tableau.com/current/online/pt-br/cloud_manager_admin.htm) podem criar sites de visualização de versão para avaliar as alterações funcionais em Tableau Cloud principais versões antes de serem aplicadas aos ambientes de produção. Este tópico descreve cenários em que a criação de um site de visualização de versão é benéfica, como para testes de integração, conformidade e prontidão para lançamento. Ele também fornece instruções detalhadas sobre como criar um site de visualização de versão usando Tableau Cloud Manager (TCM).

**Observação:** o lançamento está disponível exclusivamente para clientes do Tableau+. Para obter mais informações, consulte [Sobre o Tableau+ Bundle](https://help.tableau.com/current/online/pt-br/to_tab_plus_features.htm).

## Introdução

Um site de visualização de versão permite que administradores e usuários autorizados avaliem novos recursos e alterações funcionais antes das atualizações de produção no Tableau Cloud. Esses sites são hospedados em ambientes de visualização dedicados de versão limitada e são atualizados separadamente dos sites de Tableau Cloud padrão. Cada site de visualização que você cria conta em relação aos 50 sites concedidos a você como parte de sua edição Tableau+.

Considere criar um site de visualização de versão para estes cenários:

- **Teste de integração:** teste suas configurações e integrações exclusivas com a próxima versão. Isso ajuda você a se preparar para alterações e fazer os ajustes necessários antes que elas sejam aplicadas aos locais de produção.
- **Conformidade:** certifique-se de que as práticas e procedimentos de análise da sua organização estejam em conformidade com normas normativas e políticas internas, como GxP e SOX.
- **Prontidão para liberação:** entenda o que há de novo e como ele funciona para desenvolver planos de comunicação, treinamento e adoção para seus usuários finais.

## Comunicação das versões

Os administradores de nuvem e site de sites de visualização de versão receberão notificações no produto no site de visualização no site de visualização duas semanas antes do lançamento e após a conclusão da atualização. As notificações incluem o cronograma de versão provisória e um link para Tableau Cloud documentação da Ajuda.

A implantação da versão nos sites de visualização de versão é separada do processo de versão Tableau padrão. Os sites de visualização de versão serão atualizados com as versões principais pelo menos duas semanas antes dos sites de Tableau Cloud padrão. Para obter mais informações sobre a comunicação de manutenção e o cronograma de lançamento do Tableau Cloud, consulte [Manutenção do sistema do Tableau Cloud](https://help.tableau.com/current/online/pt-br/to_maintenance_schedule.htm).

## Criar um site de visualização de versão

Semelhante a outros sites em seu locatário, os administradores de nuvem podem criar um site de visualização de versão por meio do Tableau Cloud Manager (TCM). Para criar um site de visualização de versão, siga estas etapas:

1. Entre no Tableau Cloud Manager como um administrador de nuvem.
2. Na página Sites, selecione Novo site.
3. Na caixa de diálogo Novo site, vá para Local do site e selecione um local com o prefixo "Release Preview" no menu suspenso. Por exemplo, `Release Preview - US West - Oregon`.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/release_preview_site_location.png)
4. Preencha os campos restantes na caixa de diálogo e selecione Criar.

Para obter mais informações sobre como gerenciar sites no TCM, consulte [Adicionar, renomear, excluir ou ativar sites](https://help.tableau.com/current/online/pt-br/cloud_manager_sites.htm).

## Explorar as mudanças de recursos com o Tableau Release Navigator

Você pode usar o painel do Tableau Release Navigator para explorar as alterações implantadas nos sites de visualização de versão. Os recursos incluídos ficam visíveis no painel até que as alterações sejam aplicadas aos ambientes de produção.

![](/tableau/current/pt-br/online/pt-br/Img/release_preview_navigator.png)

Para ver os recursos incluídos nos sites de visualização de versão, siga estas etapas:

1. Vá para [Notas de versão do Tableau Cloud](https://help.tableau.com/current/online/pt-br/whatsnew_online.htm) e role a página para baixo até o painel do Tableau Release Navigator. Lembre-se de que a tabela inserida pode ter uma aparência diferente dependendo do nível de ampliação/redução do seu navegador. Para obter uma melhor experiência de visualização, você pode ver o painel completo no [Tableau Public](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/ReleaseNavigator-V21/FeaturesInVersionDash).
2. Encontre \[Release Preview\] no início da descrição de cada item para ver os recursos disponíveis em seu site de visualização. As atualizações de visualização de versão estão na parte superior do painel.
3. Para acessar a documentação específica do recurso, selecione ou passe o mouse sobre o recurso. Uma dica de ferramenta será exibida com um link para o tópico da Ajuda Tableau Cloud.
    
    **Observação:** os links de visualização de versão usam uma URL temporária, como `https://help.tableau.com/**release-preview**/online/en-us/<feature_name>`. Estes tópicos descrevem os recursos futuros e estão sujeitos a alterações. Consulte a versão atual da Ajuda do Tableau para obter detalhes finais sobre os recursos após as atualizações de produção. Por exemplo: `https://help.tableau.com/**current**/online/en-us/<feature_name>`.