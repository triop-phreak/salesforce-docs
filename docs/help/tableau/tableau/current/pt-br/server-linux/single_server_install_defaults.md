---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9d1664c67d5091bfd05f58b035b2e621cdb107c77dbf7e4eb93348547ae55c8
title: Padrões de instalação do nó inicial
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/single_server_install_defaults.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/single_server_install_defaults.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6255dd90d188439df57a4caa41cfbc7c700cb6715de83ad31d69ca524329d5fa
description: Understand the default process configuration for the initial Tableau Server node.
---
[Pular para o conteúdo principal](#main-content)

# Padrões de instalação do nó inicial

Por padrão, o instalador do Tableau Server configura o número de instâncias de processo que o Tableau Server executa com base no hardware detectado pelo instalador. A configuração padrão se aplica a instalações em servidor único e ao servidor inicial de uma instalação multinodal.

Você pode calcular a configuração padrão com base nas regras a seguir para cada processo, em que o "número de núcleos" refere-se ao número de processadores físicos:

| Nome do processo | Número de processos |
| --- | --- |
| VizQL Server | Igual ao número de núcleos dividido por quatro, até o máximo de quatro instâncias de processo. |
| Processador em segundo plano | Definido como dois, a não ser que o número de núcleos seja inferior a oito. |
| Servidor de cache | Definido como dois, a não ser que o número de núcleos seja inferior a oito. |
| Servidor de dados | Definido como dois, a não ser que o número de núcleos seja inferior a oito. |

Para todos os outros tipos de processos, o número de instâncias de processo é definido como um, independentemente do hardware.

Esta é uma configuração padrão de exemplo para um computador com 16 núcleos:

| Nome do processo | Número de processos |
| --- | --- |
| VizQL Server | 4 |
| Servidor de aplicativos | 1 |
| Processador em segundo plano | 2 |
| Servidor de cache | 2 |
| Servidor de dados | 2 |
| Armazenamento de arquivo | 1 |
| Processador de Dados | 1 |