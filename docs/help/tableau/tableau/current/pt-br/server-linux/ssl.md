---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c26b25c8168bfb5ebfe95066e8c6182c9af897a8951d240d0cde494c97c1f840
title: SSL (Secure Sockets Layer)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ssl.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6afb5686b14a303b0f2ee7d4747c77384d92aeccb2c9959228a2b62330d8dee4
description: Overview of using SSL to encrypt communication with Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# SSL (Secure Sockets Layer)

Nestas páginas, usamos o termo “SSL” para nos referir amplamente à tecnologia de segurança que estabelece um link criptografado entre servidores Web e clientes.Isso inclui TLS (Transport Layer Security), o sucessor do SSL e a tecnologia usada pelo Tableau Server.Para usar SSL, você precisará instalar um certificado SSL no Tableau Server.

**Importante:** a partir da versão 2025.2 (Tableau Desktop), 2025.3 (Tableau Server) e de junho de 2025 (Tableau Cloud), o Tableau usa o OpenSSL 3.4.x e a segurança de nível 2.A segurança de nível 2 requer chaves de 2048 bits ou mais.Todas as chaves de segurança de nível 1 existentes não funcionarão mais e você precisará gerar e implantar um novo par de chaves.Se você estiver gerando chaves com pelo menos 2048 bits, conforme recomendado, nenhuma ação será necessária.Para obter mais informações, consulte [Gerar uma chave](https://help.tableau.com/current/server-linux/pt-br/ssl_cert_create.htm#generate-key).

Você pode configurar o Tableau Server para usar SSL das seguintes maneiras:

- Use SSL para tráfego HTTP externo de clientes (Tableau Desktop, navegadores da Web, APIs e tabcmd.exe) para Tableau Server.
- Use SSL mútuo (de mão dupla) entre clientes (Tableau Desktop, navegadores da Web, APIs e tabcmd.exe) e o Tableau Server.Se você estiver usando o SSL mútuo, cada cliente também precisará de um certificado.
- Use SSL para o tráfego de HTTP entre componentes de servidor internos e o repositório.Isso pode ser configurado como obrigatório para todas as conexões, opcional para conexões de usuário ou desativado para todas as conexões (não recomendado).
- Use SSL para a comunicação entre componentes e serviços internos do servidor.Este recurso foi adicionado na versão 2026.3.0.

**Observação:** o Tableau Server usa o SSL para autenticação de usuário.O SSL não é usado para identificar permissões e autorização para conteúdo (fontes de dados e pastas de trabalho) hospedado no Tableau Server.

## Outros artigos nesta seção