---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 257760ff813e18acfb4fdf575fe3c7963ee999fc859f7680ee09e32faf62cb93
title: Licenciamento de tempo de inatividade zero
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/license_zero_downtime.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/license_zero_downtime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32bf5fe7c4435b87e76ae97f03eec2839161477186009c1173e2410fcdcaabf5
description: Apply most Tableau Server licensing changes without restarting using zero downtime licensing.
---
[Pular para o conteúdo principal](#main-content)

# Licenciamento de tempo de inatividade zero

Com o licenciamento de tempo de inatividade zero, que foi introduzido na Tableau Server versão 2021.1, você pode aplicar a maioria das alterações de licenciamento Tableau Server sem precisar reiniciar quando as datas finais da licença, capacidade ou recursos instalados forem alterados.

## Quando você deve reiniciar o Tableau Server?

Quando você aplica uma atualização de licença que não requer uma reinicialização, o Tableau Server exibe a seguinte mensagem: Os detalhes de licenciamento atualizados estão sendo aplicados no Server. No entanto, existem algumas situações ao aplicar uma atualização de licença que exigem que você reinicie o Tableau Server. Por exemplo, se você estiver ativando ou desativando uma chave de produto que reduza os recursos ou mude as conexões de fonte de dados permitidas, precisará reiniciar o Tableau Serverdepois de fazer as alterações. Quando uma reinicialização for necessária, o Tableau Server exibirá a seguinte mensagem: Reiniciar o Server para aplicar detalhes atualizados de licenciamento. A tabela a seguir lista as vezes em que as alterações de licença exigem que você reinicie Tableau Server.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Mudança de licença</th><th>Reinício necessário?</th></tr><tr><td>Prorrogação do prazo de licença</td><td>Não</td></tr><tr><td>Adição ou redução da capacidade de licença do usuário</td><td>Não</td></tr><tr><td>Adição da capacidade de licença do núcleo</td><td>Não</td></tr><tr><td>Redução da capacidade de licença do núcleo</td><td>Sim</td></tr><tr><td>Adicionando uma licença do <span class="mc-variable Variables.DM_sku variable">Data Management</span> ou <span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td>Não</td></tr><tr><td>Removendo uma licença do <span class="mc-variable Variables.DM_sku variable">Data Management</span> ou <span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td>Sim</td></tr><tr><td>Alteração de fontes de dados permitidas</td><td>Sim</td></tr><tr><td>Chave do produto expirada</td><td>Sim</td></tr></tbody></table>