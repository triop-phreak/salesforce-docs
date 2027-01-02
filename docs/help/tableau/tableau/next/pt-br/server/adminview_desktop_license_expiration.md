---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a72bd964087e29c032ac42e8495ad38e8fe704839d3ccdfa283e17d5613c19b
title: Tableau Desktop Vencimento da licença
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/adminview_desktop_license_expiration.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/adminview_desktop_license_expiration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 648151458fb7ed2dca5b6c9657e1fd6a8fea4b6fa937caa01d6370f839560b7b
description: Monitor Tableau license expiration dates and statuses using this Tableau Server admin view.
---
[Pular para o conteúdo principal](#main-content)

# Tableau Desktop Vencimento da licença

**Observação:** esta exibição só está disponível para administradores de servidor.Para acessar exibições de servidor em implantações de vários sites, clique no menu do site e selecione **Gerenciar todos os sites**.Para obter informações sobre como navegar em exibições administrativas, consulte [Exibições administrativas](https://help.tableau.com/v0.0/server/pt-br/adminview.htm) .

A exibição Vencimento da licença do Tableau Desktop apresenta informações aos administradores do servidor sobre quais licenças do Tableau Desktop na sua organização venceram ou precisam de renovação de manutenção.Isso pode ajudar você a gerenciar as licenças de modo eficiente.Essa exibição pode ajudá-lo a responder às seguintes perguntas:

- Quais chaves de licença expiraram?
- Quais licenças infinitas estão com manutenção expirada?
- Quais licenças infinitas estão com renovação de manutenção próxima?

Para renovar uma licença ou obter informações adicionais de renovação, consulte [Como renovar suas licenças do Tableau](https://www.tableau.com/pt-br/support/renew).

**Observação:** para obter dados sobre licenças, cada cópia do Tableau Desktop precisa ser configurada para enviar dados para Tableau Server.Essa configuração pode ser feita no momento da instalação, usando scripts ou software de terceiros para instalar e configurar o Tableau.Para obter mais informações, consulte [Configurar a geração de relatórios de licença do Tableau Desktop](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_reporting_admin.htm).  
  
Para exibir os dados de licença, a geração de relatórios de licença do Tableau Desktop deve estar habilitada no Tableau Server.Consulte [Habilitar e configurar a geração de relatórios de licença do Tableau Desktop](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_reporting_admin.htm#enable).

Filtros:

- **Chaves de produto**—Digite uma string para filtrar o painel para apenas as licenças que incluam a string.Por exemplo, para ver apenas as licenças que começam com TDTD, digite TDTD e pressione enter para filtrar a exibição.Clique no "x" depois da string para redefinir o filtro.
- **Departamento**—Use esse filtro para controlar de quais departamentos o painel exibe as licenças.O filtro é preenchido com base nos valores de Departamento usados durante o registro de cópias do Tableau Desktop.
- **Duração de tempo**—Use esse filtro para controlar a duração pela qual o painel exibe as informações.

A exibição inclui as seguintes tabelas, que são afetadas pelos filtros definidos por você na parte superior da exibição:

- Quais chaves estão com a manutenção vencida — Esta tabela mostra as chaves de produto para as quais a manutenção venceu, com uma linha vertical que indica o ponto no qual a janela de seis meses para renovação de manutenção se fecha.Se a manutenção de uma chave estiver vencida há mais de seis meses, você precisará comprar uma nova chave para se qualificar para suporte ou upgrades.
- **Quais chaves de licença expiraram** — Mostra as chaves do produto que expiraram.
- Qual é o cronograma de manutenção das minhas chaves — Mostra as chaves e seu status de manutenção.