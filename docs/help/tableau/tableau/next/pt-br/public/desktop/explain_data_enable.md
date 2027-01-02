---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a80b7e27ae1657ca9e549a4dedfe07dafc917bd5769ca4ca6352af082158cbfe
title: Desabilitar ou habilitar Explique os dados para um site
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/public/desktop/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/pt-br/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9a146604619947727e280f72ac86318f68d40191f94dc285832617cb3ab603d
description: Disable or enable Explain Data availability for a Tableau site.
products:
  - Tableau Server
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Desabilitar ou habilitar Explique os dados para um site

Explique os dados está habilitado para sites por padrão, mas os administradores do Tableau podem desabilitá-lo.

1. Vá para as configurações Gerais do site.
2. (Tableau Server somente) Na seção Criação na Web, selecione Permitir que os usuários editem pastas de trabalho em seu navegador.
3. Na seção Disponibilidade do Explique os dados, escolha entre estas opções:
    
    - Ativar permite que Creators e Explorers com as permissões apropriadas executem Explique os dados no modo de edição. Permite que todos os usuários com as permissões apropriadas executem Explique os dados quando estiver habilitado para o modo de visualização.
    - Desativar impede que todos os usuários executem Explique os dados ou acessem as configurações de Explique os dados nas pastas de trabalho.
4. No Tableau Cloud e Tableau Server 2023.3 ou posterior, para usar o Explique os dados:
    
    - Na seção Disponibilidade do Guia de Dados, selecione Mostrar. Para obter mais informações sobre o Guia de Dados, consulte [Explorar Painéis com Guia de dados](https://help.tableau.com/v0.0/public/desktop/pt-br/data_guide.htm).