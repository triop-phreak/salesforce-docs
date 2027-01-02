---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8730a5ecfa8fe3c784813dda3beda2dd219d48902c90ca86f76392f4d3ec203f
title: Comment fonctionne Explique-moi les données
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/explain_data_explained.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/explain_data_explained.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28fba39950d0f835df360168e9ac8b2c848ac5310ea81489a0bb4637a535a37f
description: Understand how Explain Data analyzes marks and evaluates statistical explanations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Comment fonctionne Explique-moi les données

Utilisez la fonctionnalité Explique-moi les données comme point de départ incrémentiel d’une exploration plus approfondie de vos données. Elle génère des explications possibles qui vous aident à voir les différentes valeurs constituant les repères analysés dans une vue ou s’y rapportant. Elle peut vous renseigner sur les caractéristiques des points de données dans la source de données et sur la façon dont les données peuvent être reliées (corrélations) à l’aide de la modélisation statistique. Ces explications vous fournissent un autre outil pour inspecter vos données et trouver des indices intéressants sur vos prochaines explorations.

**Remarque** : Explique-moi les données est un outil qui permet de découvrir et de décrire les relations entre vos données. Il ne peut pas vous indiquer ce qui est à l’origine des relations, ni comment interpréter les données. **C’est vous qui êtes l’expert de vos données.** Votre connaissance du domaine et votre intuition sont essentielles pour déterminer les caractéristiques qu’il serait intéressant d’approfondir en utilisant différentes vues.

Pour des informations connexes sur le fonctionnement de l’outil Explique-moi les données et sur la façon de l’utiliser pour compléter votre analyse, consultez ces présentations de la conférence Tableau :

- [De l’analyste au statisticien : Explique-moi les données en pratique (1 heure)](https://www.tableau.com/fr-fr/events/tc/2019/analyst-statistician-explain-data-practice)
- [Tirer le meilleur parti de la fonctionnalité Explique-moi les données (45 minutes)](https://www.tableau.com/fr-fr/events/tc/2019/leveraging-explain-data)

## Ce qu’est (et ce que n’est pas) la fonctionnalité Explique-moi les données

Explique-moi les données est :

- Un outil et un workflow qui tirent parti de votre expertise.
- Un outil qui met en évidence les relations dans vos données et vous oriente dans vos recherches suivantes.
- Un outil et un workflow qui contribuent à accélérer l’analyse des données et à la rendre plus accessible à un plus grand nombre d’utilisateurs.

Explique-moi les données n’est pas :

- Un outil de test statistique.
- Un outil servant à prouver ou réfuter des hypothèses.
- Un outil qui vous apporte une réponse ou vous explique la causalité dans vos données.

Lors de l’exécution d’Explique-moi les données sur les repères, gardez les points suivants à l’esprit :

- **Utilisez des données granulaires qui peuvent être agrégées**. Cette fonction est conçue explicitement pour l’analyse de données agrégées. Cela signifie que vos données doivent être granulaires, mais les repères que vous sélectionnez pour Explique-moi les données doivent être agrégés ou résumés à un niveau de détail supérieur. La fonctionnalité Explique-moi les données ne peut pas être exécutée sur des repères désagrégés (à savoir les données au niveau de la ligne) au niveau de détail le plus granulaire. Pour en savoir plus sur l’agrégation, consultez [Agrégation de données dans Tableau](https://help.tableau.com/current/pro/desktop/fr-fr/calculations_aggregation.htm).
- **Tenez compte de la forme, de la taille et de la cardinalité de vos données**. La fonctionnalité Explique-moi les données peut être utilisée avec des ensembles de données plus petits, mais exige tout de même que les données soient suffisamment étendues et contiennent assez de repères (granularité) pour permettre la création d’un modèle.
- **Ne présumez pas la causalité**. La corrélation n’est pas la causalité. Les explications sont fondées sur des modèles de données, mais ne sont pas des explications causales.
    
    Une corrélation signifie qu’il existe une relation entre certaines variables de données, disons A et B. Vous ne pouvez pas conclure, simplement en voyant cette relation dans les données, que A cause B, ou B cause A, ou s’il se passe en fait quelque chose de plus compliqué. Les modèles de données sont exactement les mêmes dans chacun de ces cas et un algorithme ne peut pas faire la différence entre chaque cas. Ce n’est pas parce que deux variables semblent changer ensemble que l’une fait nécessairement changer l’autre. Un troisième facteur peut être à l’origine de ces deux changements, ou il peut s’agir d’une coïncidence et il peut ne pas y avoir de relation de cause à effet.
    
    Cependant, il arrive que vous ayez des connaissances extérieures qui ne se trouvent pas dans les données et qui vous aident à identifier ce qui se passe. Un type courant de connaissance externe est par exemple une situation où les données ont été recueillies dans le cadre d’une expérience. Si vous savez que B a été choisi en tirant à pile ou face, toute différence constante dans A (qui n’est pas seulement un bruit aléatoire) doit être causée par B. Pour une description plus longue et plus approfondie de ces concepts, voir l’article [Causal inference in economics and marketing](https://www.pnas.org/content/pnas/113/27/7310.full.pdf) de Hal Varian.

## Mode d’analyse et d’évaluation des explications

Explique-moi les données exécute une analyse statistique sur un tableau de bord ou une feuille pour rechercher des repères correspondant à des valeurs atypiques, ou plus spécifiquement une analyse sur un repère que vous sélectionnez. L’analyse prend également en compte les points de données éventuellement liés de la source de données qui ne sont pas représentés dans la vue actuelle.

La fonctionnalité Explique-moi les données prédit d’abord la valeur d’un repère en utilisant uniquement les données présentes dans la visualisation. Ensuite, les données qui se trouvent dans la source de données (mais pas dans la vue actuelle) sont prises en compte et ajoutées au modèle. Le modèle détermine la plage des valeurs de repère prévues, qui se situe à l’intérieur d’un écart-type de la valeur prévue.

### Qu’est-ce qu’une plage attendue ?

La valeur attendue d’un repère est la valeur médiane sur la plage de valeurs attendue dans les données sous-jacentes de votre visualisation. La plage attendue est la plage de valeurs comprises entre le 15e et le 85e centile que le modèle statistique prédit pour le repère analysé. Tableau détermine la plage attendue à chaque fois qu’il exécute une analyse statistique sur un repère sélectionné.

Les explications possibles sont évaluées à l’aide d’une modélisation statistique. Pour chaque explication, Tableau compare la valeur attendue à la valeur réelle.

| Valeur | Description |
| --- | --- |
| Plus élevée que prévu / Plus basse que prévu | Si un résumé de la valeur attendue indique que le repère est _inférieur_ ou _supérieur à la valeur attendue_, cela signifie que la valeur agrégée du repère se situe en dehors de la plage des valeurs qu’un modèle statistique prévoit pour le repère. Si un résumé de la valeur attendue indique que le repère est _légèrement inférieur_ ou _légèrement supérieur_ à la valeur prévue, ou encore qu’il se situe _dans la plage de variation naturelle_, cela signifie que la valeur agrégée du repère se situe dans la plage des valeurs prédites, mais qu’elle est inférieure ou supérieure à la médiane. |
| Valeur attendue | Si un repère a une valeur attendue, cela signifie que sa valeur se situe dans la plage de valeurs attendue qu’un modèle statistique prédit pour le repère. |
| Variation aléatoire | Lorsque le repère analysé contient un faible nombre d’enregistrements, il se peut qu’il n’y ait pas suffisamment de données disponibles dans Explique-moi les données pour constituer une explication statistiquement significative. Si la valeur du repère se trouve hors de la plage attendue, Explique-moi les données ne peut pas déterminer si cette valeur inattendue est due à une variation aléatoire ou à une différence significative dans les enregistrements sous-jacents. |
| Pas d’explication | Lorsque la valeur du repère analysé se situe hors de la plage attendue et qu’elle ne correspond pas à un modèle statistique utilisé pour Explique-moi les données, aucune explication n’est générée. |

### Modèles utilisés pour l’analyse

Explique-moi les données crée des modèles de données dans une vue afin de prédire la valeur d’un repère puis détermine si un repère est supérieur ou inférieur aux valeurs attendues, compte tenu du modèle. Ensuite, elle prend en compte des informations supplémentaires, tel l’ajout de colonnes supplémentaires de la source de données à la vue, ou le marquage des valeurs atypiques au niveau des enregistrements, comme explications potentielles. Pour chaque explication potentielle, Explique-moi les données adapte un nouveau modèle et évalue dans quelle mesure le repère est inattendu au regard des nouvelles informations. Les explications sont évaluées en tenant compte de la complexité (la quantité d’informations ajoutées à partir de la source de données) par rapport au degré de variabilité qui doit être expliqué. De meilleures explications sont plus simples que les variations qu’elles expliquent.

<table class="table--stripes" style="margin-left: 0; margin-right: auto;"><colgroup><col style="width: 25%;"><col style="width: 75%;"></colgroup><thead><tr><th>Type d’explication</th><th>Évaluation</th></tr></thead><tbody><tr><td><p><b>Valeurs extrêmes</b></p></td><td><p>Les valeurs extrêmes sont des repères agrégés qui sont des valeurs atypiques, basées sur un modèle de repères visualisés. Le repère sélectionné est considéré comme contenant une valeur extrême si la valeur de l’enregistrement se trouve dans les queues des valeurs attendues pour les données.</p><p>Une valeur extrême est déterminée en comparant le repère agrégé avec et sans la valeur extrême. Si le repère devient moins surprenant suite à la suppression de cette valeur, il reçoit un score plus élevé.</p><p>Lorsqu’un repère contient des valeurs extrêmes, cela ne signifie pas automatiquement qu’il s’agit de valeurs atypiques ou que vous devriez les exclure de la vue. Ce choix dépend de votre analyse. L’explication consiste simplement à souligner une valeur extrême intéressante dans le repère. Par exemple, elle pourrait révéler une valeur erronée dans un enregistrement où une banane coûte 10 dollars au lieu de 10 cents. Ou encore, elle pourrait révéler qu’un vendeur en particulier a eu un excellent trimestre.</p></td></tr><tr><td><p><b>Nombre d’enregistrements</b></p></td><td><p>L’explication du nombre d’enregistrements modélise la somme agrégée en termes de total agrégé&nbsp;; la valeur moyenne des enregistrements la modélise en termes de moyenne agrégée. Mieux le modèle explique la somme, plus le score est élevé.</p><p>Cette explication décrit si la somme est intéressante parce que le total est élevé ou faible, ou parce que la moyenne est élevée ou faible.</p></td></tr><tr><td><p><b>Valeur moyenne du repère</b></p></td><td><p>Ce type d’explication est utilisé pour les repères agrégés qui sont des sommes. Il explique si le repère est cohérent avec d’autres repères car en termes de total agrégé ou de moyenne, en notant la relation SUM(X) = COUNT(X) * AVG(X).</p><p>Cette explication décrit si la somme est intéressante parce que le total est élevé ou faible, ou parce que la moyenne est élevée ou faible.</p></td></tr><tr><td><p><b>Dimensions ayant un impact</b></p></td><td><p>Cette explication modélise la mesure cible du repère analysé en termes de répartition entre les catégories de la dimension non visualisée. L’analyse équilibre la complexité du modèle avec la qualité de l’explication du repère.</p><p>Une <i>dimension non visualisée</i> est une dimension qui existe dans la source de données, mais qui n’est pas utilisée dans la vue actuellement. Ce type d’explication est utilisé pour les sommes, les totaux et les moyennes.</p><p>Le modèle pour les dimensions non visualisées est créé en divisant les repères selon les valeurs catégoriques de la colonne explicative, puis en construisant un modèle avec la valeur qui inclut tous les points de données dans la visualisation source. Pour chaque ligne, le modèle tente de récupérer chacun des composants individuels qui ont fait chaque repère. L’analyse indique si le modèle prédit mieux le repère lorsque les composantes correspondant à la dimension non visualisée sont modélisées puis additionnées, par opposition à l’utilisation d’un modèle où les valeurs de la dimension non visualisée ne sont pas connues.</p><p>Les explications sur les dimensions agrégées explorent comment les valeurs des repères peuvent être expliquées sans appliquer aucune condition. Ensuite, le modèle applique une condition aux valeurs de chaque colonne qui est l’explication potentielle. Appliquer une condition à la distribution de la colonne explicative devrait nous permettre de faire une meilleure prédiction.</p></td></tr><tr><td><p><b>Mesures ayant un impact</b></p></td><td><p>Cette explication modélise le repère en termes de cette mesure non visualisée, agrégée à sa moyenne à travers les dimensions visualisées. Une <i>mesure non visualisée</i> est une mesure qui existe dans la source de données, mais qui n’est pas utilisée dans la vue actuellement.</p><p>L’explication des mesures contributives peut révéler une relation linéaire ou quadratique entre la mesure non visualisée et la mesure cible.</p></td></tr></tbody></table>