---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9785c045de9872598d7ed3574369ebe26319125834b05ed323b88d3de8fd5c9
title: Sobre o Tableau Server e a extensão pgvector no PostgreSQL
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_repository_pgvector.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_repository_pgvector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7100dbb5db25fd94da3fe05f357077f1bd7c9a90d2a618dd7fdb2475de7080bc
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Sobre o Tableau Server e a extensão pgvector no PostgreSQL

A partir da versão 2026.3.0, o Tableau Server instala serviços que exigem uma extensão de código aberto do PostgreSQL chamada extensão pgvector.Esta extensão deve ser instalada no nível do sistema operacional do computador que executa o PostgreSQL e, se presente, é habilitada no PostgreSQL pelo Tableau Administration Service durante a instalação ou atualização.Este tópico descreve quais etapas, se houver, você precisa realizar ao instalar ou fazer upgrade do Tableau Server.

## Diretrizes gerais para instalar ou fazer upgrade do Tableau Server

Na maioria dos cenários de instalação ou atualização, não são necessárias etapas ou ações adicionais.O único momento em será necessário realizar ações especiais é:

- Novas instalações ou atualizações com repositórios externos que usam o Azure ou uma instalação autônoma do PostgreSQL para o repositório externo:
    
    - Uso do Azure para o repositório externo
        
        Se estiver usando o Azure, é necessário garantir que a extensão pgvector esteja disponível no nível do sistema operacional e acessível à lista de permissões do servidor PostgreSQL antes de instalar o Tableau Server.Para obter mais informações, consulte a documentação no [repositório de código aberto do pgvector no GitHub](https://github.com/pgvector/pgvector) e a documentação do Azure para obter mais detalhes.
        
        ou
    - Uso de uma instância autônoma do PostgreSQL para o repositório externo
        
        Se estiver usando um repositório externo autônomo, as etapas dependem do tipo e da versão do PostgreSQL que você tem.Consulte a documentação da sua versão específica do PostgreSQL e a documentação no [repositório de código aberto do pgvector no GitHub](https://github.com/pgvector/pgvector).

Todos os outros cenários de instalação e atualização não precisam de etapas adicionais.Siga as etapas normais para sua empresa:

- [Instalação e configuração do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/install_config_top.htm),
- [Instalar o Tableau Server com o repositório PostgreSQL externo](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_new_install.htm)
- [Visão geral da atualização do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/upgrade.htm)
- [Fazer upgrade do Tableau Server com repositório externo para uma nova versão principal do PostgreSQL](https://help.tableau.com/current/server-linux/pt-br/server_external_repo_upgrade_postgres.htm)

## Compatibilidade entre produtos

A tabela abaixo lista a versão do PostgreSQL compatível com o Tableau Server.Use esta tabela para determinar a versão do PostgreSQL para instalar o Repositório Externo.

**Observação:** a versão de compatibilidade máxima para qualquer versão do Tableau Server é a versão principal mínima ou qualquer atualização secundária dela.Por exemplo, se a versão mínima compatível do PostgreSQL for 17.7, a versão máxima compatível será 17.x, onde <x> é igual ou superior a 7.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Versões do Tableau Server</th><th>Versões mínimas compatíveis com PostgreSQL</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15,10</td></tr><tr><td>2024.2.14 - 2024.2.16<p>2025.1.7 - 2025.1.9</p></td><td>15,13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15,14</td></tr><tr><td>2025.3.6</td><td>15,16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17,7</td></tr></tbody></table>

## Quem pode fazer isso

Os administradores do Tableau Server podem fazer upgrade e configurar o Tableau Server.