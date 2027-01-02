---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 34e5911e6f59667d357221dc60460a65f119962554e3f28e21a070b722c27735
title: Desativar ou ativar atualizações de produto
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/auto_update.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/auto_update.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec5cc09f4f6d268523ae9e9f37b294c47a9a8f3c44384909c8fa2bcd8ae635b2
description: Turn Tableau Desktop product updates off or on, or control maintenance updates as an administrator.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Desativar ou ativar atualizações de produto

Para garantir que você sempre tenha os recursos mais recentes, resoluções de segurança e problema solucionados, o Tableau Desktop inclui um recurso de atualização de produto.Ao iniciar o Tableau Desktop, as atualizações do produto pedem a você que baixe uma versão de manutenção atualizada do Tableau Desktop, se houver.A atualização é baixada imediatamente e instalada quando você sai do Tableau.

O usuário também tem a opção de adiar ou ignorar a atualização.Se fizer isso, sempre poderá buscar atualizações do produto a qualquer momento ao selecionar Ajuda > Verificar atualizações de produto.

Para obter mais informações sobre como ativar ou desativar as atualizações de produtos, consulte o artigo [Controlar as atualizações de produtos](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_product_updates_admin.htm) no Guia de implantação do Tableau Desktop e do Tableau Prep.

Observe o seguinte:

- Os instaladores de atualização do produto são baixados na pasta Downloads/TableauAutoUpdate.Caso a pasta de Downloads não exista, os instaladores serão baixados na pasta TEMP/TableauAutoUpdate.
- Não é possível baixar e instalar atualizações no seu computador se a Manutenção do produto estiver vencida.Para obter mais informações, consulte a [Renovação de licenças com o Tableau.](https://www.tableau.com/pt-br/support/product-renewal-faqs)
- Você não será avisado sobre as atualizações do produto.Há diversos motivos para isso.Para obter detalhes, consulte a seção **Solução de problemas de atualizações de manutenção** do artigo [Solução de problemas de instalação do Tableau Desktop](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_troubleshoot.htm) no Guia de implantação do Tableau Desktop e do Tableau Prep.

## Desativar atualizações de produtos

As atualizações de produto estão ativadas como padrão.Você pode desativar as atualizações do produto no menu Ajuda, ou no Windows, ao executar o instalador.

### Usar o menu Ajuda

Selecione Ajuda \> Configurações e desempenho > Habilitar atualizações de produto automáticas e desmarque a caixa de seleção.

### Executar o instalador (Windows somente)

Para desativar as atualizações de produto no Windows, execute o instalador do Tableau Desktop, em seguida clique em Personalizar.Na caixa de diálogo Instalação personalizada,

1. Desmarque a caixa de seleção Verificar atualizações de produto do Tableau.
2. Clique em Instalar.

Para ativar novamente as atualizações de produto, execute o instalador, clique em Personalizar e marque a caixa de seleção.

## Os administradores controlam as atualizações do produto

Como administrador, você pode ativar e desativar as atualizações de produto para os seus usuários.Você também pode determinar a versão de atualização do Tableau Desktop para os usuários.Em vez de os usuários atualizarem a versão que escolheram (ou escolherem não atualizar), é possível certificar-se de que eles atualizem a versão que você escolher.Para obter mais informações, consulte o artigo [Controlar as atualizações de produtos](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_product_updates_admin.htm) no Guia de implantação do Tableau Desktop e do Tableau Prep.