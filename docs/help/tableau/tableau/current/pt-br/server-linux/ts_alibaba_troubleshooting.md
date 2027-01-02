---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15bcb28d367b968dff264bc3ef27c501b424e540871b144b48a35bde57e2798c
title: Solucionar problemas do Tableau Server na Alibaba Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ts_alibaba_troubleshooting.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ts_alibaba_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 873d1b386f141e13af03194dc8a0bd8a852e882611e22ee7161af405ba988266
description: As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado
---
[Pular para o conteúdo principal](#main-content)

# Solucionar problemas do Tableau Server na Alibaba Cloud

## Este é um conteúdo arquivado

As implantações em nuvens públicas continuam a ter suporte, mas o conteúdo para implantações de nuvens públicas de terceiros não é mais atualizado.

Para obter o conteúdo de implantação mais recente do Tableau Server, consulte a seção [Implantar](https://help.tableau.com/current/server-linux/pt-br/install.htm) da ajuda do Tableau Server.

Para os clientes que têm acesso, recomendamos Tableau Cloud. Para obter mais detalhes, consulte:

- [Guia de migração manual do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm)
- [Avaliação do Tableau Cloud para administrador](https://help.tableau.com/current/server-linux/pt-br/install.htm)
- [Tableau Cloud: Introdução ao administrador](https://www.tableau.com/pt-br/learn/get-started/online-admin)

## Introdução

Se você estiver tendo problemas com o Tableau Server na sua instância do Elastic Compute Service (ECS) da Alibaba Cloud do Microsoft Azure ou para acessar o Tableau Server depois da instalação, leia essas dicas de solução de problemas.

- **Não é possível acessar o servidor em um navegador remoto**
    
    Um ou mais dos seguintes problemas podem impedir que você acesse o servidor em um navegador remoto:
    
    - Faça logon na instância e verifique se o servidor está em execução.
    - No console do Elastic Compute Service (ECS) da Alibaba Cloud, certifique-se de que configurou um endpoint para permitir tráfego HTTP para a instância.
- **Você recebe a seguinte mensagem de erro: o Tableau Server não está licenciado**
    
    Esse erro poderá ocorrer se você tiver desligado instâncias sem primeiro desativar a licença. Entre em contato com o [Suporte do Tableau](http://www.tableau.com/pt-br/support/request).
- **O Tableau Server não usa todos os núcleos da CPU**
    
    Um ou mais dos sintomas a seguir podem ocorrer ao trabalhar com a licença com base em núcleos do Tableau Server:
    
    - Ao instalar o Tableau Server, o instalador pode mostrar menos núcleos do que o esperado para o computador que o executa.
    - Na página Licenças do Tableau Server, o número de núcleos listados em Licenças em uso é menor do que o esperado.
    - Ao executar `tsm licenses list`, o Tableau Server pode informar um número menor de núcleos em uso do que o esperado.
    
    Para obter mais informações, consulte [Alguns núcleos não são reconhecidos pelo Tableau Server](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=pt-br).