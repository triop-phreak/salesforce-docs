---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5524bbb9339fa15f8e2410565ab470b4326c673d8b58ab65ee544ebfa96428ab
title: Exécution des actions
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/actions_running.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/actions_running.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea71eccf4e65ae68f7be1e7e6f68bef8e63fa575f4c3d66cddd5c389feff565f
description: Choose how users trigger actions in Tableau using Hover, Select, or Menu interaction methods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Exécution des actions

Selon la manière dont l’action est créée, vous pouvez exécuter cette dernière par l’une des trois méthodes suivantes :

- Survoler - Positionnez le curseur sur un repère de la vue pour exécuter l’action. Cette option fonctionne bien pour les actions de mise en surbrillance et de filtre dans un tableau de bord.
- Sélection - Cliquez sur un repère de la vue pour exécuter l’action. Cette option fonctionne bien pour tous les types d’actions.
- Menu - Dans Tableau Desktop, cliquez avec le bouton droit de la souris (Contrôle+clic sur Mac) sur un repère sélectionné dans la vue, puis choisissez une option dans le menu contextuel. Sur Tableau Server ou Tableau Cloud, faites un clic gauche (cliquez, sur un Mac) sur un repère sélectionné dans la vue pour voir le menu contextuel. Cette option fonctionne bien pour les actions de filtre et d’URL.

<table class="TableStyle-Basic-NoBorder" style="text-align: left;border-top: none;border-bottom: none;border-left: none;border-right: none;mc-table-style: url('Resources/TableStyles/Basic-NoBorder.css');" cellspacing="0"><colgroup><col title="1" style="width: 26;" class="Column-Column1"><col title="2" style="width: 26;" class="Column-Column1"><col title="3" style="width: 49;" class="Column-Column1"></colgroup><tbody style="vertical-align: top;"><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><span class="uicontrol">Survoler</span></td><td class="BodyE-Column1-Body1"><span class="uicontrol">Sélectionner</span></td><td class="BodyD-Column1-Body1"><span class="uicontrol">Menu</span></td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/actions2.png" style="text-align: center;" alt="Un nuage de points avec deux groupements de points."></td><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/actions4.png" style="text-align: center;" alt="Un nuage de points avec deux groupements de points et un curseur sélectionnant un repère."></td><td class="BodyA-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/fr-ca/Img/actions1.png" style="text-align: center;" alt="Infobulle avec le nom du produit, le mode d’expédition, le profit et la qualité."></td></tr></tbody></table>

Les liens ne sont pas toujours visibles pour chaque repère et feuille de calcul. Les liens étant mappés sur des champs spécifiques dans la source de données, ils sont disponibles uniquement pour les feuilles de calcul utilisant ces champs mappés. Par exemple, si vous ajoutez un hyperlien utilisant à la fois la latitude et la longitude comme paramètres dans le lien, ce dernier est disponible pour les seules feuilles de calcul utilisant la latitude et la longitude dans la vue. De plus, le lien est disponible uniquement pour les repères et les en-têtes contenant des valeurs pertinentes.