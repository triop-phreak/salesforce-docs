---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fb159722fb18e74fd8aa0084386a9287fbfce3ccaa73d3e736e66947bbd9396
title: Como a autenticação de SSL mútuo funciona
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ssl_mutual_about.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ssl_mutual_about.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 005afedae369adda578833d640bd3f8d5faec817a9d3670bb113bfe3ea99c714
description: Understand how mutual SSL authentication works with Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Como a autenticação de SSL mútuo funciona

A autenticação do SSL mútuo (ou bidirecional) fornece uma combinação de fluxo de dados criptografados, autenticação mútua de servidor e cliente e a conveniência do acesso direto. Para usar o SSL mútuo com o Tableau Server, você precisa de:

- SSL externo configurado no Tableau Server.
- Um certificado SSL emitido pela CA confiável para o Tableau Server. O arquivo é uma concatenação de arquivos de certificação CA. Uma "CA" é uma _autoridade de certificação_ que emite certificados aos computadores clientes que se conectarão ao Tableau Server. A ação de upload do arquivo de certificado CA estabelece uma confiança, que permite ao Tableau Server autenticar os certificados individuais que são apresentados pelos computadores clientes.
- Um certificado em cada cliente que vai se conectar ao Tableau Server.
- Um Tableau Server configurado para usar SSL mútuo.

O Tableau Server e o cliente verificam se há um certificado válido, e o Tableau Server autentica o usuário, com base no nome de usuário no certificado do cliente.

A imagem a seguir mostra mais detalhes da sequência de eventos que ocorre com SSL mútuo.

![Um diagrama que mostra o processo de comunicação entre um usuário do Tableau Server e o Tableau Server.](/tableau/current/pt-br/server-linux/pt-br/Img/ssl_mutual02.png)

1. O usuário navega para o Tableau Server.
2. O Tableau Server envia seu certificado de SSL para o computador do cliente.
3. O computador do cliente verifica o certificado do Tableau Server.
4. O computador do cliente envia seu certificado para o Tableau Server.
5. Tableau Server verifica o certificado do cliente.
6. O Tableau Server faz referência ao nome de usuário no certificado do cliente para autenticar tal usuário.