---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3003f54197cfdeec1389e91274bc4b43f48b72f9e34e6d1238eb9ed3457365e
title: Fiche récapitulative
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/inspectdata_summary.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/inspectdata_summary.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6352af5159de9be132094f4a79389674d9f142d9b59aaaa365a2b429d18c389c
description: Use the Summary Card to see quick statistics about a selection or data source.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Fiche récapitulative

La fiche Résumé, disponible sur le menu de la barre d’outils Afficher/Masquer les fiches ![L’option Afficher/Masquer les fiches.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/worksheet_windows.png), fournit un moyen très rapide d’afficher des informations relatives à une sélection ou la totalité de la source de données.

Lors de la sélection de données dans la vue, la fiche Résumé se met à jour pour n’afficher que les renseignements concernant les données de la sélection.

![Un nuage de points et son résumé sont affichés et cinq repères sont sélectionnés. Une deuxième version de ce nuage de points montre un résumé pour ces 5 repères uniquement.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/viewmarks_11.png)

Par défaut, la fiche Résumé affiche les valeurs Somme, Moyenne, Minimum, Maximum et Médiane des données dans la vue. Les valeurs de la fiche Résumé sont mises à jour et affichent les valeurs correspondant à la sélection actuelle de points de données. (La moyenne calculée correspond à la somme de toutes les valeurs concernées, divisée par le nombre total de valeurs. La valeur médiane est calculée en triant les valeurs de la plus faible à la plus élevée, puis en sélectionnant celle du milieu.) La valeur Compteur en haut de la fiche indique le nombre de repères présents dans la vue ou la sélection.

Pour afficher des statistiques supplémentaires, utilisez le menu déroulant de la fiche Résumé :

- **Écart-type**
    
    Mesure de la dispersion des données autour de leur moyenne, dans les mêmes unités que les données elles-mêmes. L’écart-type de l’échantillon est une estimation non biaisée de l’écart-type de la population, à laquelle une légère correction est appliquée. Cet écart-type inclut la correction.
- **Premier quartile**
    
    Une mesure d’emplacement communément employée avec les autres quartiles afin de fournir une mesure solide de propagation. Solide signifie ici moins sensible aux valeurs très éloignées, contrairement à l’écart-type. Le premier quartile est le 25ème centile, généralement la ligne inférieure dans un tracé.
- **Troisième quartile**
    
    Une mesure d’emplacement communément employée avec les autres quartiles afin de fournir une mesure solide de propagation. Solide signifie ici moins sensible aux valeurs très éloignées, contrairement à l’écart-type. Le troisième quartile est le 75ème centile, généralement la ligne supérieure dans un tracé.
- **Asymétrie**
    
    Mesure de la tendance de vos données à comporter des valeurs extrêmes d’un côté. L’asymétrie positive place les valeurs extrêmes à droite, alors que l’asymétrie négative les place à gauche.
- **Excès de kurtosis**
    
    Mesure de la tendance de vos données à comporter davantage de valeurs extrêmes ou éloignées qu’une distribution normale. Une distribution normale présentant un aplatissement de 3, cette valeur a une valeur d’aplatissement de moins 3.