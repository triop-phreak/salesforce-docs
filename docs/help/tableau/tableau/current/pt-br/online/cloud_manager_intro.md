---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e64d17609e9d8e40875264668d9adf8814184929262b7da541ee58eafdb6be0
title: Usar o Tableau Cloud Manager
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/cloud_manager_intro.md
canonical_url: https://help.tableau.com/current/online/pt-br/cloud_manager_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e7aab47b1f6c50e3ca3bb847ba19646bd27a64732d15f997c20bb992372e579
description: Use Tableau Cloud Manager as a centralized management interface for overseeing Tableau Cloud sites.
---
[Pular para o conteúdo principal](#main-content)

# Usar o Tableau Cloud Manager

O Tableau Cloud Manager (TCM) fornece aos administradores uma interface de gerenciamento centralizada para supervisionar os sites do Tableau Cloud da organização. Com o TCM, os administradores de nuvem podem criar e editar sites, gerenciar usuários e monitorar o consumo de licenças em vários sites, tudo em um único local. Quaisquer alterações feitas no TCM são aplicadas no nível superior, ou inquilino, e depois compartilhadas entre todos os sites associados, garantindo administração e governança simplificadas.

Para obter informações sobre os recursos da API REST do Tableau Cloud Manager, consulte [API REST do Tableau Cloud Manager](https://help.tableau.com/current/api/cloud-manager/pt-br/index.html).

Os administradores de nuvem são os únicos usuários com acesso ao Tableau Cloud Manager, uma função atribuída explicitamente no TCM. Embora a maioria dos administradores de nuvem normalmente acesse um único locatário do TCM, a estrutura da sua organização pode permitir acesso a vários locatários.

Agora que discutimos os recursos do TCM, vamos explorar os conceitos que ele gerencia no Tableau Cloud.

## Noções básicas sobre administração de locatários e sites no Tableau Cloud

Antes de entrar no Tableau Cloud Manager (TCM), é importante aprender os conceitos de locatário e site para entender a estrutura administrativa do Tableau Cloud.

**Locatário:** um locatário no Tableau Cloud é a camada administrativa de nível superior que abrange a implantação do Tableau Cloud na sua organização. Pense em um locatário como o contêiner que contém todos os seus sites, usuários e licenças. Os administradores de nuvem operam nesse nível por meio do TCM, garantindo controle centralizado sobre o Tableau Cloud. Dentro dessa estrutura, o TCM atua como um local centralizado para configurar alterações em vários sites, como adição ou exclusão de usuários e gerenciamento de licenças.

**Site:** um site, em comparação, está sob o inquilino e pode ser pensado como um espaço de trabalho ou um ambiente dedicado para uma equipe, departamento ou projeto específico. Cada site tem seu próprio conjunto de conteúdo, usuários e permissões, gerenciados pelos administradores do site. Embora os administradores de sites tenham controle sobre seus sites individuais, incluindo o gerenciamento de pastas de trabalho, fontes de dados e acesso de usuários, eles operam dentro das restrições definidas no nível do locatário. Os sites fornecem uma área focada para colaboração e análise sem expor as funções administrativas do locatário.

![](/tableau/current/pt-br/online/pt-br/Img/tcm_tenant_sites.png)

Em resumo, o locatário é a camada administrativa que contém todos os sites, e um site é um ambiente contido onde as equipes podem trabalhar de forma independente. Essa estrutura permite o controle centralizado no nível do locatário e o gerenciamento flexível no nível do local, permitindo que as organizações dimensionem o uso do Tableau Cloud de maneira eficiente e segura.

## Outros artigos nesta seção