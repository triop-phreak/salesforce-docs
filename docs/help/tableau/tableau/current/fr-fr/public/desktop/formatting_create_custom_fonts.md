---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad7362e04c0dbebb458aa284b25a2440373ddeb1e339ca97f815b0f3ac49ed03
title: Utiliser des polices personnalisées
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/formatting_create_custom_fonts.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/formatting_create_custom_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dabd9a0f59d803c28dcc19eb04a4dca55ea6a851c37728b1bb2882cef50c2758
description: Use and publish custom fonts in Tableau visualizations and published workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Utiliser des polices personnalisées

Tableau fournit une variété de polices que vous pouvez utiliser dans vos visualisations, y compris les polices de typeface par défaut : Tableau. Vous souhaiterez toutefois peut-être utiliser une autre police que celle fournie, par exemple utiliser une police propre à la marque de votre entreprise.

Pour utiliser une police personnalisée dans Tableau, la première étape consiste à l’installer sur les ordinateurs qui exécutent Tableau. Ceci inclut Tableau Desktop et, si vous publiez sur Tableau Server, tout ordinateur exécutant Tableau Server.

> [!IMPORTANT]
> 
>  : si une police spécifiée dans Tableau Desktop n’est pas installée également sur tous les nœuds de Tableau Server, Tableau Server utilise une police par défaut.

Pour être sûr que Tableau Server puisse restituer la police correctement, assurez-vous qu’elle est « web safe » dans tous les navigateurs. Ces polices communément installées sont appelées polices « web safe », comme expliqué [ici](https://www.cssfontstack.com/).

**Remarque :** si vous téléchargez un classeur depuis Tableau Server, les polices personnalisées ne sont pas téléchargées avec le classeur.

Pour plus d’informations sur l’installation de polices, consultez les liens suivants :

- [Comment installer ou supprimer une police dans Windows](https://support.microsoft.com/fr-fr/kb/314960) (base de connaissances Microsoft)
- [Opérations de base sur un Mac :Font Book](https://support.apple.com/fr-fr/HT201749) (support Apple)

Une fois installée, la police apparaît automatiquement dans le volet de mise en forme dans Tableau Desktop où vous pouvez l’utiliser pour modifier les polices au niveau des classeur ou des feuilles de calcul. Voir [Mettre en forme au niveau du classeur](https://help.tableau.com/current/public/desktop/fr-fr/formatting_workbook.htm), [Mettre en forme au niveau de la feuille de calcul](https://help.tableau.com/current/public/desktop/fr-fr/formatting_worksheet.htm) et [Mettre en forme le texte et les nombres](https://help.tableau.com/current/public/desktop/fr-fr/formatting_specific.htm) pour plus de détails.

## Utiliser des polices personnalisées

La publication correcte d’un classeur avec une police personnalisée dépend de la façon dont l’auteur et le classeur publié interagissent.

<table style="width: 100%;"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/public/desktop/fr-fr/Img/Font_Flow_2.png" alt="Un diagramme illustrant les connexions entre un serveur, un ordinateur de bureau, un connecteur et Tableau."></p></td><td><h4>Publication d’un flux de travail de polices personnalisées</h4><ol style="list-style-type: upper-alpha;"><li value="1"><p>Le classeur est créé dans <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p><p><span class="uicontrol">ou</span></p></li><li value="2"><p>Le classeur est créé à l’aide de la création Web.</p></li></ol><p><span class="uicontrol">alors</span></p><ol style="list-style-type: upper-alpha;" start="3"><li value="3"><p>Le classeur est publié sur Tableau Server.</p><p><span class="uicontrol">ou</span></p></li><li value="4"><p>Le classeur est publié sur Tableau Cloud.</p></li></ol></td></tr></tbody></table>

<table class="table--plain"><tbody><tr><td><h4>Si</h4></td><td><h4>Alors</h4></td></tr><tr><td><p><span class="uicontrol">A</span>- Le classeur est créé dans <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p></td><td><p>Vous pouvez utiliser n’importe quelle police installée sur votre ordinateur dans le classeur.</p></td></tr><tr><td><p><span class="uicontrol">B</span>- Le classeur est créé à l’aide de la création Web.</p></td><td><p>Seules les polices installées sur Tableau Server ou Tableau Cloud sont fonctionnelles lors de la mise en forme de votre texte.</p></td></tr><tr><td><p><span class="uicontrol">C</span>- Le classeur est publié sur Tableau Server.</p></td><td><p>Toute police personnalisée doit être installée sur tous les nœuds du serveur.</p><p>Si la police n’est pas installée sur Tableau Server, la police désinstallée sera remplacée par une police de substitution lors de la publication.</p></td></tr><tr><td><p><span class="uicontrol">D</span>- Le classeur est publié sur Tableau Cloud.</p></td><td><p>Seules les polices prises en charge par Tableau Cloud apparaîtront.</p><p>Toutes les polices non prises en charge dans le classeur seront remplacées par une police de substitution lors de la publication. Pour obtenir la liste des polices prises en charge, voir <a href="https://help.salesforce.com/s/articleView?id=001472975&amp;type=1" target="_blank">Base de connaissances&nbsp;: Les polices ne s’affichent pas comme prévu</a>.</p></td></tr></tbody></table>

### Résoudre les problèmes des polices personnalisées dans les classeurs publiés

Une fois publié, tout observateur du classeur publié devra avoir installé les polices personnalisées sur son ordinateur. C’est pourquoi il est préférable de limiter les polices soit aux polices Tableau, soit aux polices « web safe ».

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><thead><tr class="Head-Header1"><th class="HeadE-Column1-Header1"><h3 is="heading-item" :level="3" id="problème">Problème</h3></th><th class="HeadD-Column1-Header1"><h3 is="heading-item" :level="3" id="solution-possible">Solution possible</h3></th></tr></thead><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><p>Certaines polices sont précises dans la vue, mais d’autres ne le sont pas.</p></td><td class="BodyD-Column1-Body1">Lorsqu’une vue contient plusieurs repères, le serveur effectue le rendu des repères côté serveur et les affiche sous forme d’image statique. Il peut ainsi arriver que certaines polices de caractères de la vue apparaissent incohérentes avec le reste de la vue. Pour résoudre ce problème, réduisez le nombre de repères par vue.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>L’espacement sur la police de caractères est différent selon les observateurs.</p></td><td class="BodyD-Column1-Body2">Si la police personnalisée est installée sur l’ordinateur de l’observateur, celui-ci verra la police affichée avec précision. Cependant, chaque navigateur utilise une méthode un peu différente pour le rendu des polices, de sorte qu’il faut s’attendre à de légères différences de polices entre les navigateurs.</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><p>Une police différente apparaît pour les observateurs.</p></td><td class="BodyA-Column1-Body1">Si la police personnalisée n’est pas installée sur l’ordinateur de l’observateur, toutes les polices désinstallées du classeur seront remplacées par une police de substitution sélectionnée par le navigateur.</td></tr></tbody></table>