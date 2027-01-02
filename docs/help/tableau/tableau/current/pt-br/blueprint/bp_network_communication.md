---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cae480a88b931c493b446d67f70fae58eb826847170a054946a9ec3690688488
title: Comunicação de rede
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_network_communication.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_network_communication.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 21cbfb42b0f282d0f0640c93aec33701bb12680795f4f728791045bf9da5ec81
description: Blueprint guidance on Tableau Server network interfaces and configuring SSL to secure communication.
---
[Pular para o conteúdo principal](#main-content)

# Comunicação de rede

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Existem três interfaces de rede principais no Tableau Server:

- Cliente para o Tableau Server: o cliente pode ser um navegador da Web, o Tableau Mobile, o Tableau Desktop, o Tableau Prep Builder ou o TSM ([Windows](https://help.tableau.com/current/server/pt-br/tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/tsm.htm)) e utilitários tabcmd ([Windows](https://help.tableau.com/current/server/pt-br/tabcmd.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/tabcmd.htm)).
- Tableau Server para seu(s) banco(s) de dados: para atualizar extrações de dados ou manipular conexões de banco de dados ativas, o Tableau Server precisa se comunicar com seus bancos de dados.
- Comunicação de componente do servidor: Isso se aplica somente a implantações distribuídas.

Você deve configurar o SSL para garantir que o acesso ao Tableau Server seja seguro e que as informações confidenciais transmitidas entre o servidor e os clientes do Tableau estejam protegidas na sua rede. Para mais informações, visite Segurança de rede ([Windows](https://help.tableau.com/current/server/pt-br/security_net.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/security_net.htm)) e Portas ([Windows](https://help.tableau.com/current/server/pt-br/ports.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/ports.htm)). Para revisar exemplos de configuração SSL para a arquitetura de referência padrão do setor, consulte a Parte 6 do Guia de implantação corporativa do Tableau Server, [Parte 6 - Configuração pós-instalação](https://help.tableau.com/current/guides/enterprise-deployment/pt-br/edg_part6.htm).

### Servidores locais seguros

Para impedir que usuários com permissões de publicação/exploração se conectem a recursos do Tableau Server aos quais não deveriam ter acesso, siga as etapas a seguir para configurar e proteger seus servidores locais.

1. Crie uma conta de usuário do PostgreSQL.
2. Dê o seguinte nome a ela: tbladminviews
3. Selecione os privilégios mínimos para exibições administrativas.
4. Altere os modelos de pasta de trabalho das exibições administrativas a fim de usar tbladminviews em vez de tblwgadmin.
5. Adicione a política de IP de conexão para negar endereços IP privados (não roteáveis):
    
    1. Altere a regra padrão de IP de conexão para Permitir.
        
        tsm configuration set -k ConnectionIPDefaultRule=ALLOW
    2. Negue endereços IP privados (não roteáveis)
        
        tsm configuration set -k ConnectionIPDenyRanges=127.0.0.1,192.168.0.0-192.168.255.255,172.16.0.0-172.31.255.255,10.0.0.0-10.255.255.255

## Tableau Cloud

Todas as comunicações com o Tableau Cloud são criptografadas usando SSL para transmissão segura de dados. Os clientes incluem os seguintes: um navegador da Web, Tableau Desktop, Tableau Prep Builder, Tableau Bridge, Tableau Mobile e o [utilitário tabcmd](https://help.tableau.com/current/online/pt-br/tabcmd_cmd.htm). O Tableau Cloud aceita TLS 1.2 e superior. Diversas técnicas de criptografia garantem a segurança do navegador à camada do servidor e ao repositório e vice-versa. Além disso, o Tableau tem muitos mecanismos de segurança internos para ajudar a evitar os ataques de falsificação, sequestro e injeção SQL, além de testar ativamente e responder a novas ameaças com atualizações mensais.