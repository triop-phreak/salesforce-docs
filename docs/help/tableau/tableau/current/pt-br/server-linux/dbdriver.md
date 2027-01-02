---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b14f9904f75b619b164df012ba70e39aac2167ecad07f95927dc23644d9886c
title: Drivers de banco de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/dbdriver.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ef2fe57fa1bc0755df3aac87ebbaeb10792f606ce240b3085bf7ee5cdca743f
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[Pular para o conteúdo principal](#main-content)

# Drivers de banco de dados

Os conectores do Tableau exigem um driver para se comunicar com o banco de dados. Antes de poder se conectar à fonte de dados com o Tableau Server, você deve instalar os drivers para as fontes de dados às quais deseja se conectar. É possível encontrar informações sobre fontes de dados suportadas no Tableau Server no Linux na [Página de especificações técnicas do Tableau Server](https://www.tableau.com/pt-br/products/techspecs#server). É possível encontrar links para os drivers e instruções de instalação para todos os conectores suportados na [Página de download de drivers](https://www.tableau.com/pt-br/support/drivers).

**Importante:** instale o driver PostgreSQL se quiser usar as [exibições administrativas](https://help.tableau.com/current/server-linux/pt-br/adminview.htm) integradas. Você pode encontrar isso na [página de Download do driver](https://www.tableau.com/pt-br/support/drivers).

## Instalação de drivers em um servidor com vários nós

É necessário instalar os drivers para as fontes de dados no nó inicial de um cluster do Tableau Server. Caso instale o Tableau Server em vários nós, é necessário instalar os drivers em todos os nós que executem qualquer um dos seguintes processos:

- Servidor de aplicativos (Vizportal)
- Processador em segundo plano
- Servidor de dados
- VizQL Server

## Parar o servidor antes de atualizar os drivers

Ao atualizar um driver, recomendamos que você pare o Tableau Server antes de instalar a nova versão do driver e desinstalar o antigo. Isso pode não ser necessário para todos os drivers, mas a pausa do Servidor garante que todas as conexões usem o driver atualizado sem conflitos.