---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f62758d0be7656d12bc2d99b99f2e358a55249b0cb8d53b1b7c8001fbc718af1
title: Implantação do Tableau Desktop e do Tableau Prep Builder
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_client_software.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_client_software.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 207f2184ef7a54c8dadb97918b8f44f8616897752f0b01c5278433d842427790
description: Blueprint guidance on deploying Tableau Desktop and Prep Builder to Creator-licensed users.
---
[Pular para o conteúdo principal](#main-content)

# Implantação do Tableau Desktop e do Tableau Prep Builder

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

Os administradores distribuirão e instalarão o [Tableau Desktop e o Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_automate.htm) para usuários com licença Creator.Se você optar por criar um arquivo de instalação em pacote, poderá personalizar a instalação de modo que o usuário final não receba nenhum aviso durante o processo de instalação.Quando você instala o Tableau Desktop ou o Tableau Prep Builder em um computador Windows ou Mac, os drivers padrão de conectividade a bancos de dados são instalados.Para uma lista completa dos drivers padrão, consulte [Antes da instalação](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_intro.htm).Se você preferir que alguns ou todos esses drivers não sejam instalados, é possível personalizar a lista no painel Personalizar no programa de instalação do Tableau Desktop.Se forem necessários [drivers adicionais](http://tableau.com/pt-br/support/drivers) além do padrão, eles deverão ser instalados em cada computador.

O suporte a desktop virtual oferece a capacidade de otimizar suas instalações do Tableau para desktops virtuais não persistentes ou para computadores que são reformatados regularmente.Quando o suporte a desktop virtual é ativado, as chaves de produto de licença do Tableau são desativadas automaticamente após um tempo predeterminado caso o Tableau Desktop ou o Tableau Prep Builder não consigam se conectar a um serviço hospedado pela Tableau que confirme a validade da licença.Isso significa que não é preciso realizar uma atualização ou desativação ao usar as chaves de produto de licença do Tableau ou o gerenciamento de licenças baseado em logon.Para desktops que usam chaves de produto de licença do Tableau, o requisito é conectar-se periodicamente à Internet.O requisito para desktop virtual de gerenciamento de licenças baseado em logon é se comunicar com o Tableau Server.Para obter mais informações, consulte [Configurar suporte a desktop virtual](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_license_deactivate.htm).

PRÁTICA RECOMENDADA SUGERIDA:

O uso do gerenciamento de licenças baseado em logon é altamente recomendado para diminuir o máximo de erros de ativação, melhorar a experiência do desktop virtual e evitar a necessidade de gerenciar chaves de produto.  

Ao usar o gerenciamento de licenças baseado em logon, é possível visualizar o uso do Tableau Desktop no Tableau Server com uma exibição administrativa padrão.Ao usar chaves de produto, é possível definir e configurar a geração de relatórios de licenças do Tableau Desktop seguindo as instruções em [Configurar a geração de relatórios de licenças do Tableau Desktop](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_reporting_admin.htm) e continuar a configuração do servidor conforme descrito na seção Rastreamento de licença.