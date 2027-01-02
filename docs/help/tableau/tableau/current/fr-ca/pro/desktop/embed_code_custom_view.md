---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da14a989251d848650348af2b5ed22fb92bcc396e2086a0193c4c56dad7c7c3c
title: Intégrer du code pour les vues personnalisées
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/embed_code_custom_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/embed_code_custom_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f378647a6d2ea1063c48420aa46c31608156c5daebbc0ed97803e54aa8335c90
description: Le code incorporé pour Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Intégrer du code pour les vues personnalisées

> [!TIP]
> 
> Le code incorporé pour Tableau Server 2022.3 et versions ultérieures et Tableau Cloud a été modifié pour utiliser l’API d’intégration v3. Pour obtenir des informations à jour sur l’incorporation de vues personnalisées, consultez [Incorporer des vues personnalisées](https://help.tableau.com/current/api/embedding_api/fr-ca/docs/embedding_api_custom_views.html) dans l’[aide de l’API d’incorporation](https://help.tableau.com/current/api/embedding_api/fr-ca/index.html). Les informations de cette rubrique concernent les versions antérieures de l’incorporation (utilisant l’API Tableau JavaScript v1 et v2).

Incorporer des vues personnalisées à l’aide de versions antérieures de l’incorporation

Lorsque vous intégrez une vue personnalisée d’un classeur ou d’une feuille, la vue par défaut est déterminée par ces facteurs :

- Si l’URL de code intégré fait explicitement référence à une vue personnalisée, celle-ci s’affiche par défaut.
- Si l’URL de code intégré ne fait pas référence à une vue personnalisée, celle-ci s’affiche par défaut.
- Si aucune vue personnalisée par défaut n’a été définie, la vue d’origine s’affiche par défaut.

**Remarque :** Pour vous assurer que la vue d’origine s’affiche par défaut dans une vue intégrée, vérifiez que l’URL de code intégré du paramètre name ne fait pas explicitement référence à une vue personnalisée, puis incluez le paramètre `filter` suivant dans le code intégré : `<param name='filter' value=':original_view=yes'/>`.

Dans l’exemple suivant, le code intégré affiche toujours la vue d’origine de la feuille Profit Analysis du classeur du même nom, car la valeur définie du paramètre `filter` est `:original_yes` et le paramètre `name` ne fait pas référence à une vue personnalisée spécifique dans l’URL de la feuille.

<script type='text/javascript' src='http://mysite.myserver.com/javascripts/api/viz\_v1.js'></script>
  <div class='tableauPlaceholder' style='width: 1496px; height: 749px;'>
  <object class='tableauViz' width='1496' height='749' style='display:none;'>
  <param name='host\_url' value='http://mysite.myserver.com' />
  <param name='site\_root' value='' />
  <param name='name' value='ProfitAnalysis/ProfitAnalysis' />
  <param name='tabs' value='yes' />
  <param name='toolbar' value='yes' />
  <param name='filter' value=':original\_view=yes' /></object></div>

Dans cet exemple, la définition du paramètre `name` fait spécifiquement référence à l’URL d’une vue personnalisée nommée Furniture (dans la feuille Profit Analysis du classeur du même nom).

<script type='text/javascript' src='http://mysite.myserver.com/javascripts/api/viz\_v1.js'></script>
  <div class='tableauPlaceholder' style='width: 1496px; height: 749px;'>
  <object class='tableauViz' width='1496' height='749' style='display:none;'>
  <param name='host\_url' value='http://mysite.myserver.com' />
  <param name='site\_root' value='' />
  <param name='name' value='ProfitAnalysis/ProfitAnalysis/Furniture' />
  <param name='tabs' value='yes' />
  <param name='toolbar' value='yes' /></object></div>

Dans cet exemple, le paramètre `name` ne fait référence à aucune vue personnalisée spécifique dans l’URL de la feuille, et le paramètre `original_view` n’a pas été spécifié. Le code intégré ici affiche la vue personnalisée définie comme valeur par défaut dans la feuille Profit Analysis du classeur du même nom. Cependant, si la vue d’origine est toujours définie comme valeur par défaut (et que donc aucune autre vue personnalisée n’a été définie comme valeur par défaut), la vue d’origine s’affiche en tant que vue par défaut.

<script type='text/javascript' src='http://mysite.myserver.com/javascripts/api/viz\_v1.js'></script>
  <div class='tableauPlaceholder' style='width: 1496px; height: 749px;'>
  <object class='tableauViz' width='1496' height='749' style='display:none;'>
  <param name='host\_url' value='http://mysite.myserver.com' />
  <param name='site\_root' value='' />
  <param name='name' value='ProfitAnalysis/ProfitAnalysis' />
  <param name='tabs' value='yes' />
  <param name='toolbar' value='yes' /></object></div>