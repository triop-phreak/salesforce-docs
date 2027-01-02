---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4be547b5c0279086245cf49eab21fff0877cda3625aa2e38e419b5a24dd8e52
title: Idioma e localidade do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/lang_intro.md
canonical_url: https://help.tableau.com/current/server/pt-br/lang_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a80245574d96cfac2f9c074553c2cc9f0a962f8af63284a5291026c2a802a315
description: Understand how language and locale settings are determined for Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Idioma e localidade do Tableau Server

O Tableau Server foi traduzido para vários idiomas.As configurações de idioma e localidade do servidor afetam os usuários.A definição de Idioma controla itens de UI (interface de usuário), como menus e mensagens.A definição de Localidade controla itens nas exibições, como formatação de número e moeda.

Os administradores podem configurar o idioma e a localidade com base em todo o servidor (consulte [](https://help.tableau.com/current/server/pt-br/maintenance_set.htm)[Configurações do servidor (geral e personalização)](https://help.tableau.com/current/server/pt-br/maintenance_set.htm) e os usuários individuais podem definir suas próprias configurações ([consulte Suas configurações de conta](https://help.tableau.com/current/pro/desktop/pt-br/useracct.htm)).Se um usuário configurar seu próprio idioma e localidade, suas configurações substituirão as do servidor.

## Idiomas compatíveis

O Tableau Server foi traduzido para vários idiomas.Consulte a seção "Internacionalização" da página [Especificação técnica do Tableau Server](https://www.tableau.com/pt-br/products/techspecs#server) para obter mais informações.

## Configurações padrão

O idioma padrão para Tableau Server é determinado durante a instalação.Se o computador host for configurado em um idioma que o Tableau Server suporta, o Tableau Server será instalado nesse idioma como padrão.Se o computador for configurado em um idioma que não é suportado, o Tableau Server será instalado em inglês como idioma padrão.

## Como o idioma e a localidade são determinados

Outra influência em que idioma e localidade são exibidos quando um usuário clica em uma exibição é o navegador da Web do usuário.Se um usuário do servidor não tiver especificado uma definição de Idioma na página Conta de usuário e o navegador da Web for definido para um idioma com suporte do Tableau Server, o idioma do navegador será usado, mesmo se o próprio Tableau Server estiver definido para um idioma diferente.

Vejamos um exemplo: Suponhamos que o Tableau Server tenha uma configuração que abranja todo o sistema definindo Inglês como o Idioma para todos os usuários.O usuário do servidor, Claude, não tem um idioma especificado na sua página Conta de usuário do Tableau Server.O navegador de Claude usa alemão (Alemanha) para seu idioma/localidade.

Quando o Claude entra no Tableau Server, a UI do servidor aparecerá em alemão. Quando ele clica em uma exibição, esta usa a localidade Alemanha para números e moeda.Se Claude tivesse definido Idioma e Localidade da sua conta de usuário para francês (França), a UI e a exibição teriam sido exibidas em francês.A definição da conta de usuário dele substitui as definições do navegador da Web e ambas têm preferência sobre a configuração de todo o sistema do Tableau Server.

Outra definição que precisa ser lembrada é a de Localidade no Tableau Desktop (Arquivo \> Localidade da pasta de trabalho).Essa definição determina a localidade dos dados na exibição, como qual moeda é listada ou como os números são formatados.Por padrão, Localidade no Tableau Desktop é definida como Automática.No entanto, um autor pode substituir isso selecionando uma localidade específica.Usando o exemplo acima, se o autor da Exibição A definisse Localidade para grego (Grécia), determinados aspectos dos dados na Exibição A seriam exibidos usando a localidade grego (Grécia).

O Tableau Server usa essas configurações, nesta ordem de precedência, para determinar o idioma e a localidade:

1. Localidade da pasta de trabalho (definida no Tableau Desktop)
2. Configurações de idioma/localidade da Conta de usuário do Tableau Server
3. Idioma/localidade do navegador da Web
4. Configurações de idioma/localidade da página Manutenção do Tableau Server
5. Configurações de idioma/localidade do computador host