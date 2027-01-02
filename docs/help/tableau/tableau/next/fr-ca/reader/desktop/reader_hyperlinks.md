---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e68d14eb330fbe10f835b82aa90f73770c26c5930d4f124b3d8c882f9605dacf
title: Utilisation d’actions pour accéder à des données liées
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/reader/desktop/reader_hyperlinks.md
canonical_url: https://help.tableau.com/v0.0/reader/desktop/fr-ca/reader_hyperlinks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f259de8c608a5e3ba5b8eeddee789941f0fe9591dbe7367d3373728bc635d29c
description: Certaines vues peuvent contenir des actions, lesquelles associent des informations qui se trouvent dans une vue avec d’autres vues ou les lient à des informations externes
---
[Passer au contenu principal](#main-content)

# Utilisation d’actions pour accéder à des données liées

Certaines vues peuvent contenir des _actions_, lesquelles associent des informations qui se trouvent dans une vue avec d’autres vues ou les lient à des informations externes. Ces actions ajoutent un contexte aux données et permettent de connecter les résultats d’analyse à des pages Web, des fichiers ou autres feuilles de calcul. Par exemple, une vue montrant les ventes de maisons dans un quartier spécifique peut contenir des liens vers des données de recensement pour ce quartier, vers une image satellite de la maison ou vers une autre feuille de calcul affichant des maisons similaires dans la zone.

Vous pouvez voir trois types d’actions dans Reader :

- Actions de filtre - Une action de filtrage utilise une sélection de données d’une vue pour filtrer les données affichées dans une autre vue.
- Actions de mise en surbrillance - Une action de mise en surbrillance utilise une sélection de données d’une vue pour sélectionner les données associées dans une vue.
- Actions URL. Une action URL pointe vers une page Web, un fichier ou une autre ressource Web.

Il est possible de configurer une action pour qu’elle s’exécute tout simplement lorsque vous passez le pointeur de la souris sur un repère, que vous sélectionnez un repère ou que vous sélectionnez une option dans un menu contextuel suite à un clic droit.

Remarque : Les hyperliens ne sont pas toujours visibles pour chaque repère et feuille de calcul. Les hyperliens étant mappés à des champs spécifiques dans la source de données, ils sont disponibles uniquement pour les feuilles de calcul utilisant ces champs mappés ou pour les repères qui contiennent les paramètres nécessaires.

Par exemple, la vue ci-dessous affiche un lien URL depuis une vue de carte dans Reader vers une image satellite d’un emplacement spécifique.

![](/tableau/next/fr-ca/reader/desktop/fr-ca/Img/links3_522x470.png)