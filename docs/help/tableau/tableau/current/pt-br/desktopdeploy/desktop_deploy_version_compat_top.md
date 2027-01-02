---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d57b28f4cd8f4b9ff05cb6a985ec342db9f1dd993b12a4ad97d39c6ed2a911b
title: Compatibilidade com a versão do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/desktopdeploy/desktop_deploy_version_compat_top.md
canonical_url: https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_version_compat_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22dd9092ad65451d9cb188cc5570e190c06dc38dd61032693e8797fa6fabafa0
description: Understand Tableau version number formats and how to find your product version.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Compatibilidade com a versão do Tableau

Este artigo descreve os diferentes formatos de número de versão e como encontrar seu número de versão. Consulte [Encontrar e resolver problemas de compatibilidade](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_compatibility.htm) para obter mais informações.

## Formato do número da versão

Uma _atualização de versão_ é quando o Tableau oferece novos recursos e atualiza a aparência do produto. Uma _atualização de manutenção_ garante que o produto inclua segurança e correções de bugs.

A partir de 2022.3, os números de versão para o Tableau Desktop, Tableau Server e Tableau Prep Builder seguem a mesma sequência.

Nas versões anteriores, os números das versões não seguiam a mesma sequência. Por exemplo:

|   | Exemplo de atualização de versão | Exemplo de primeira versão da manutenção |
| --- | --- | --- |
| Prep Builder | 2022.1.1 | 2022.1.2 |
| Desktop e Server | 2022.1 | 2022.1.1 |

As versões de lançamento frequentemente incluem uma gama de novos recursos e atualizações. Se você tenter e publicar sua pasta de trabalho ou fluxo atualizado em uma versão anterior do Tableau Server, em que não esses recursos não existem, a pasta de trabalho ou fluxo se torna incompatível.

Não há problemas de compatibilidade em versões de _manutenção_ (ou ponto), por exemplo, entre a versão 2022.2.1 do Tableau Desktop e a 2022.2.2 do Tableau Desktop ou a versão 2022.1.4 Tableau Desktop e a versão 2022.1.7 do Tableau Server.

Há uma exceção. Às vezes, o Tableau introduz suporte a novos conectores na versão de manutenção. Isso pode gerar problemas de compatibilidade entre o Tableau Desktop e o Tableau Server se o Tableau Desktop foi atualizado, mas o Tableau Server não.

## Encontrar a versão

Você pode encontrar a versão principal e secundária instalada do seu produto Tableau verificando o número da versão na interface do usuário.

### Tableau Prep Builder

Para encontrar a versão de lançamento do seu produto, abra o Tableau Prep Builder e, no menu superior, siga um destes procedimentos:

- **Windows**: no menu superior, clique em Ajuda > Sobre o Tableau Prep Builder ou Sobre o Tableau Prep.
- **Mac**: no menu superior, clique em Tableau Prep Builder > Sobre o Tableau Prep Builder ou Tableau Prep > Sobre o Tableau Prep.

### Tableau Prep Conductor

O Tableau Prep Conductor foi introduzido como parte do Data Management no Tableau Server versão 2019.1. Para agendar fluxos para serem executados no Tableau Server, você deve usar o Tableau Server versão 2019.1 ou posteriores e ter o Tableau Prep Conductor habilitado.

### Tableau Desktop

Para identificar qual versão do produto você está usando, com o Tableau Desktop aberto:

**Windows**

Selecione Ajuda > Sobre o Tableau no menu superior.

**Mac**

Selecione Tableau > Sobre o Tableau no menu superior.

### Tableau Server

Para encontrar sua versão, abra o Tableau Server no navegador da Web. Na barra de menu superior, clique no ícone de informações ![Um ponto de interrogação dentro de um círculo.](/tableau/current/pt-br/desktopdeploy/pt-br/Img/prep_info_icon_server.png) no canto superior direito e selecione Sobre o Tableau Server. Uma caixa de diálogo é aberta informando qual versão do Tableau Server você está usando

### Tableau Cloud

Para encontrar sua versão do Tableau Cloud, abra o Tableau Cloud no navegador da Web. Na barra de menu superior, clique no ícone de informações no canto superior direito e selecione Sobre o Tableau Cloud. Uma caixa de diálogo é aberta informando qual versão do Tableau Cloud você está usando.

O Tableau Prep Conductor foi introduzido como parte do Data Management no Tableau Cloud versão 2019.3. Para agendar fluxos a serem executados no Tableau Cloud, você deve usar o Tableau Cloud versão 2019.3 ou posterior e ter o Tableau Prep Conductor habilitado.

## Outros artigos nesta seção