---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51b697ea24330a4c4644f168dd8c31216de171497705a9758b01cbfc019b580a
title: Utilisation d’actions pour accéder à des données liées
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/reader/desktop/reader_hyperlinks.md
canonical_url: https://help.tableau.com/current/reader/desktop/fr-fr/reader_hyperlinks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 912d610dfd3b0d9c48c9b03284d3dc6917380ddca84a5fb82f461c489ccfb398
description: Certaines vues peuvent contenir des actions, lesquelles associent des informations qui se trouvent dans une vue avec d’autres vues ou les lient à des informations externes
---
[Passer au contenu principal](#main-content)

# Utilisation d’actions pour accéder à des données liées

Certaines vues peuvent contenir des _actions_, lesquelles associent des informations qui se trouvent dans une vue avec d’autres vues ou les lient à des informations externes. Ces actions ajoutent un contexte aux données et permettent de connecter les résultats d’analyse à des pages Web, des fichiers ou autres feuilles de calcul. Par exemple, une vue montrant les ventes de maisons dans un quartier spécifique peut contenir des liens vers des données de recensement pour ce quartier, vers une image satellite de la maison ou vers une autre feuille de calcul affichant des maisons similaires dans la zone.

Vous pouvez voir trois types d’actions dans Reader :

- Actions de filtre - Une action de filtrage utilise une sélection de données d’une vue pour filtrer les données affichées dans une autre vue.
- Actions de sélection - Une action de sélection utilise une sélection de données d’une vue pour sélectionner les données associées dans une vue.
- Actions URL. Une action URL pointe vers une page Web, un fichier ou une autre ressource Web.

Il est possible de configurer une action pour qu’elle s’exécute tout simplement lorsque vous passez le pointeur de la souris sur un repère, que vous sélectionnez un repère ou que vous sélectionnez une option dans un menu contextuel suite à un clic droit.

Remarque : Les hyperliens ne sont pas toujours visibles pour chaque repère et feuille de calcul. Les hyperliens étant mappés à des champs spécifiques dans la source de données, ils sont disponibles uniquement pour les feuilles de calcul utilisant ces champs mappés ou pour les repères qui contiennent les paramètres nécessaires.

Par exemple, la vue ci-dessous affiche un lien URL depuis une vue Carte dans Reader vers une image satellite d’un emplacement spécifique.

![](/tableau/current/fr-fr/reader/desktop/fr-fr/Img/links3_522x470.png)