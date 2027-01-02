---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 537acbb36b0744a5a7bd543f78e5070f849e218c1cae18ec1794ff5c2c19f7ea
title: Créer des cartes affichant les trajets entre les origines et les destinations dans Tableau
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/maps_howto_origin_destination.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/maps_howto_origin_destination.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2382555388a5ab725269540c9b2d1bcf8d009e6b6ae4f36a95be038ff907abe6
description: Create spider (origin-destination) maps that show paths between hubs and points.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Créer des cartes affichant les trajets entre les origines et les destinations dans Tableau

Dans Tableau Desktop, vous pouvez créer des cartes qui affichent les trajets entre les origines et les destinations. Ces types de cartes sont appelés des cartes en toiles d’araignée, ou cartes origine-destination.

Les cartes en toile d’araignée sont utiles lorsque vous travaillez avec des hubs qui se connectent à de nombreux points avoisinants. Elles sont très adaptées pour montrer le trajet entre un emplacement d’origine et un ou plusieurs emplacements de destination.

Il existe plusieurs façons de créer des cartes en toile d’araignée dans Tableau. Cette rubrique montre comment créer une carte en toile d’araignée à l’aide de deux exemples. Suivez les exemples dans cette rubrique pour découvrir comment configurer votre source de données et créer la vue adaptée à deux différentes cartes en toile d’araignée.

Pour d’autres exemples qui pourraient être plus adaptés à vos données, consultez les classeurs suivants sur Tableau Public :

- [Puget Sound Radio Tower Bandwidth](https://public.tableau.com/shared/Z4WHPB222? :display_count=yes)
- [Recruitment Strategies in the English Premier League](https://public.tableau.com/views/EPLRecruitmentStrategies_10_0/EPLTransferMovement? :embed=y& :display_count=yes)
- [2014 U.S. Flight Departure Delays](https://public.tableau.com/views/OnTimeFlights2014_92/Departures? :embed=y& :display_count=yes)

Remarque : dans les exemples ci-après, la source de données comporte des points ayant chacun un ID de trajet unique et figurant chacun sur une ligne différente. Si vos données d’origine et de destination figurent sur la même ligne, vous pouvez utiliser la fonction MAKELINE pour générer un repère de ligne entre deux points spatiaux. Consultez [Créer une visualisation à l’aide de MAKEPOINT](https://help.tableau.com/current/public/desktop/fr-ca/functions_functions_spatial.htm#Create2).

## Exemple 1 :Trafic des stations de métro dans Paris, France

Découvrir comment en créer une

### Configurer votre source de données

Pour créer ce type de carte en toile d’araignée dans Tableau, votre source de données doit inclure l’information suivante :

- ID de trajet pour chaque trajet unique. Consultez [Colonne Groupe de lignes (ID de trajet)](#LineGroup) ci-dessous pour plus d’information.
- Nombres pour définir l’ordre de traçage de chaque point de données (emplacement). Consultez [Colonne Ordre des points](#Order) ci-dessous pour plus d’information.
- Coordonnées de latitude et de longitude pour chaque position géographique. Voir l’exemple de table ci-dessous.
- Une colonne contenant vos noms de lieux (recommandé, mais pas obligatoire).

Le tableau suivant est un snippet de la source de données Transports, qui est incluse dans l’[Exemple de classeur 1 Créer des cartes en toile d’araignée dans Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsinTableauExample/Feuille1) sur Tableau Public. Il contient les données de trafic du métro pour toutes les lignes de métro de Paris, France. Les trois premières stations de métro pour deux lignes de métro sont incluses dans cet exemple, qui contient les colonnes requises **Groupe de lignes (ID de trajet)**, **Ordre des points**, **Latitude** et **Longitude**. Il contient également les colonnes supplémentaires **Ligne**, **Station** et **Trafic** pour améliorer la clarté et l’organisation, mais ces dernières ne sont pas nécessaires pour créer la vue de carte.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Ligne</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Groupe de lignes (ID de trajet)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Ordre des points</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Station</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Longitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Trafic</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">La Défense (Grande Arche)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.891934</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.237883</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">14&nbsp;275&nbsp;382</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Esplanade de la Défense</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.887843</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.250442</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">9&nbsp;843&nbsp;051</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pont de Neuilly</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.884509</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.259892</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">6&nbsp;902&nbsp;931</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Boulogne-Jean-Jaurès</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.842222</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.238836</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">3&nbsp;847&nbsp;782</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Porte d’Auteuil</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48.848074</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2.258648</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">687&nbsp;237</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Michel-Ange-Auteuil</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">48.847740</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">2.264297</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2&nbsp;222&nbsp;709</td></tr></tbody></table>

**Colonne Groupe de lignes (ID de trajet)**

Pour chaque trajet, une clé ou chaîne unique est ajoutée à chaque emplacement de ce trajet.

Dans cet exemple, la colonne Groupe de lignes (ID de trajet) est utilisée pour identifier chaque trajet unique. Vous allez utiliser cette colonne pour créer une carte origine-destination.

Par exemple, le tableau ci-dessus affiche deux lignes de métro (1 et boucle 10), et chacune de ces lignes de métro ont un ID de trajet unique figurant dans la colonne **Groupe de lignes (ID de trajet)**. Pour la ligne de métro 1, le groupe de lignes est 1. Pour la ligne de métro Boucle 10, le groupe de lignes est 10. Chaque emplacement de la ligne 1 contient le groupe de lignes 1, et chaque emplacement de la ligne Boucle 10 contient le groupe de lignes 10.

Colonne Ordre des points

Cette colonne définit l’ordre des points et la direction dans laquelle la ligne est tracée partir du premier point de données jusqu’au dernier point de données sur votre carte, qui, dans cet exemple, correspond au début et à la fin de la ligne de métro. Ce champ est très important si vous avez plus de deux emplacements dans un trajet parce qu’il trace vos trajets dans l’ordre souhaité (cette opération est un peu comme relier des points).

L’exemple de tableau ci-dessus comporte trois stations de la ligne 1. Elles sont répertoriées dans l’ordre allant de La Défense (Grande Arche) à Pont de Neuilly en utilisant les nombres **1** à **3** dans la colonne **Ordre des points**. Il en va de même pour la ligne Boucle 10.

### Blocs de création de cartes de base :

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Étagère Colonnes&nbsp;:</b></td><td><i>Longitude</i> (mesure continue, rôle géographique longitude attribué)</td></tr><tr><td><b>Étagère Lignes&nbsp;:</b></td><td><i>Latitude</i> (mesure continue, rôle géographique latitude attribué)</td></tr><tr><td><b>Détails&nbsp;:</b></td><td><i>Champ ID de trajet</i> (dimension discrète)</td></tr><tr><td><b>Chemin d’accès&nbsp;:</b></td><td><i>Champ Ordre</i> (dimension continue)</td></tr><tr><td><b>Type de repère&nbsp;:</b></td><td><i>Ligne</i></td></tr></tbody></table>

### Créer la vue de carte

Pour suivre cet exemple, téléchargez l’[Exemple de classeur 1 Créer des cartes en toile d’araignée dans Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsinTableauExample/Feuille1) depuis Tableau Public et ouvrez-le dans Tableau Desktop.

1. Dans l’**Exemple de classeur Créer des cartes en toile d’araignée dans Tableau**, cliquez sur l’icône Nouvelle feuille de calcul.
2. Dans la nouvelle feuille de calcul, dans Mesures, faites glisser Longitude vers l’étagère Colonnes, et Latitude vers l’étagère Lignes.
3. Dans le volet Données, faites glisser Groupe de lignes (ID de trajet) vers Détails sur la fiche Repères.
4. Sur la fiche Repères, cliquez sur le menu déroulant Type de repère et sélectionnez Ligne.
    
    La vue de carte est mise à jour avec une ligne qui connecte tous les points. Le bouton Trajet devrait apparaître sur la fiche Repères.
    
    ![Un graphique linéaire sur une carte.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spidermap7.png)
5. Dans le volet Données, faites glisser Ordre des points vers Trajet sur la fiche Repères.
    
    L’ordre des points est agrégé sous forme de somme.
6. Sur la fiche Repères, faites un clic droit sur le champ SUM(Point Order) et sélectionnez Dimension.
    
    La vue de carte est mise à jour avec une ligne pour chaque ligne de métro.
    
    ![Une carte montrant un réseau de lignes bleues.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spidermap8.png)
7. Dans le volet Données, faites glisser Groupe de lignes (ID de trajet) vers Couleur sur la fiche Repères.
    
    Chaque ligne a maintenant sa propre couleur associée, et une légende des couleurs est ajoutée à la vue.
8. Dans le volet Données, faites glisser Longitude vers l’étagère Colonnes, et placez-la à droite du premier champ Longitude.
    
    L’étagère Colonnes contient maintenant deux champs Longitude. La vue est mise à jour avec deux cartes identiques. La fiche Repères est mise à jour avec deux onglets : un pour la carte à gauche et un pour la carte à droite. Vous pouvez personnaliser chacun de ces onglets de manière à modifier les détails visuels de chaque vue de carte. Un onglet Tout permet de contrôler les détails visuels des deux cartes à la fois.
    
    ![La liste déroulante de la fiche Repères avec le type de repère de ligne choisi.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spidermap9.png)
9. Sur la fiche Repères, cliquez sur l’onglet inférieur **AVG(Longitude)(2)**.
10. Sur la fiche Repères, sous l’onglet inférieur AVG (Longitude), cliquez sur le menu déroulant Type de repère et sélectionnez Automatique.
    
    La vue de carte sur la droite est mise à jour et devient une carte à points.
    
    ![Une carte à deux axes avec une carte en toile d’araignée à côté d’une carte à points.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spidermap11.png)
11. Sur l’étagère Colonnes, faites un clic droit sur le second champ AVG (Longitude) (sur la droite) et sélectionnez Axe double.
    
    ![Une carte à deux axes avec une carte en toile d’araignée à côté d’une carte à points.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spidermap10.png)
    
    Les vues de carte sont désormais disposées l’une au-dessus de l’autre.
12. Dans le volet Données, faites glisser Trafic vers Taille, sur la fiche Repères AVG (Longitude) en bas.
    
    La taille des points de données est mise à jour de manière à afficher le volume de trafic par station.
13. Sur la fiche Repères, cliquez sur Taille, et déplacez le curseur vers la droite.
14. Sur la fiche Repères, cliquez sur Couleur, puis, sous Effets, cliquez sur la liste déroulante **Bordure** et sélectionnez une couleur.
    
    La vue est maintenant complète. Vous pouvez facilement identifier les stations de chaque ligne de métro qui affichent le plus de trafic.
    
    ![Une carte en toile d’araignée avec une ligne reliant différents hubs.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spidermap12.png)

#### Filtrer la quantité d’informations dans la vue

Pour filtrer la quantité de lignes affichées dans la vue :

- Dans le volet Données, faites glisser Groupe de lignes vers l’étagère Filtres.
    
    Vous pouvez également faire un clic droit sur le champ Groupe de lignes et sélectionner Afficher un filtre pour afficher une fiche filtre dans la vue.  
    ![Groupe de lignes dans une carte en toile d’araignée.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/maps_build9.png)

## Exemple 2 : Données de vélos en libre service à Seattle, Washington

Découvrir comment en créer une

### Configurer votre source de données

Comme dans le premier exemple, pour ce type de carte en toile d’araignée, votre source de données devrait contenir les informations suivantes :

- ID de trajet pour chaque trajet unique. Consultez [Colonne ID de trajet](#Path) ci-dessous pour plus d’information.
- Coordonnées de latitude et de longitude pour chaque position géographique. Voir l’exemple de table ci-dessous.

- Deux lignes dans votre source de données pour chaque trajet. Vous devriez avoir une ligne pour vos données d’emplacement d’origine, et une ligne pour vos données d’emplacement de destination, répétée pour chaque trajet. Cette étape cruciale permet à Tableau de tracer vos trajets correctement. Consultez [Lignes Origine-Destination](#Origin) ci-dessous pour plus d’information.

- Une colonne contenant vos noms de lieux (recommandé, mais pas obligatoire).

Cet exemple est un aperçu de la source de données Vélos en libre service à Seattle, qui est incluse dans l’[Exemple de classeur 2 Créer des cartes en toile d’araignée dans Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsExampleWorkbook/SpiderMapSimpleFilterExample). Il contient une colonne pour **Origine-Destination**, **Station**, **ID de trajet**, **Latitude** et **Longitude**. Seules les trois dernières colonnes de cette source de données sont requises pour créer une carte en toile d’araignée, mais les colonnes Origine-Destination et Nom d’emplacement fournissent davantage de clarté et d’organisation.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Origine-Destination</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Station</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ID de chemin</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitude</b></td></tr><tr style="background-color:#b2b2ff" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#b2b2ff" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destination</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#ffdb99" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#ffdb99" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destination</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61576</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.34843</td></tr><tr style="background-color:#b2d8b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#b2d8b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destination</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61613</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.34108</td></tr><tr style="background-color:#b2b2b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-05</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr style="background-color:#b2b2b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Destination</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-05</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-01_BT-05</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">47.61303</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-122.34410</td></tr></tbody></table>

Lignes Origine-Destination

Pour chaque trajet unique que vous souhaitez créer, il vous faut une ligne pour votre emplacement d’origine et une ligne pour votre emplacement de destination dans votre source de données. Cela signifie que votre emplacement d’origine sera associé à chaque emplacement de destination.

Par exemple, lorsque vous affichez le trajet entre un emplacement d’origine de vélos en libre service et plusieurs emplacements de destination dans une ville, vous avez besoin d’une ligne pour l’emplacement d’origine et d’une ligne pour l’emplacement de destination pour _chaque trajet_.

Dans l’exemple ci-dessus, la station d’origine BT-01 est associée à plusieurs emplacements de destination (BT-01, BT-03, BT-04, BT-05) pour indiquer que des vélos ont été sortis de l’emplacement BT-01 et retournés soit au même emplacement, soit à un emplacement différent. Chaque paire origine-destination est codée en couleurs pour indiquer qu’elle constitue un seul trajet. Une colonne Origine-Destination illustre plus en détail ce concept, mais cette colonne n’est pas obligatoire.

Colonne ID de trajet

La colonne ID de trajet sert à identifier chaque trajet unique origine-destination. Vous allez utiliser cette colonne pour créer une carte origine-destination.

Pour chaque emplacement d’origine et de destination, une clé ou chaîne unique les identifie comme formant une paire.

Dans l’exemple ci-dessous, pour le premier trajet origine-destination, l’ID de trajet est BT-01\_BT-01. Pour le second trajet origine-destination, l’ID de trajet est BT-01\_BT-03. Chaque ID de trajet est répertorié deux fois, une fois pour l’emplacement d’origine, et une fois pour l’emplacement de destination. À nouveau, chaque paire est codée en couleurs pour indiquer qu’elle constitue un seul trajet.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Origine-Destination</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Nom d’emplacement</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ID de chemin</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitude</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitude</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#b2b2ff" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destination</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#b2b2ff" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#ffdb99" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47.61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122.35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Destination</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-03</td><td style="background-color:#ffdb99" class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">47.61576</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-122.34843</td></tr></tbody></table>

**Remarque :** votre ID de trajet peut être tout ce que vous voulez. Par contre, si vous souhaitez créer des champs calculés complexes pour filtrer les emplacements ultérieurement, il est utile que vos ID de trajet soient cohérents sur tous les trajets. Il est ainsi conseillé de créer des ID de trajet combinant les noms de vos emplacements d’origine et de destination, séparés par un délimiteur. Par exemple, l’ID de trajet pour l’emplacement d’origine BT-01 et l’emplacement de destination BT-03 est BT-01\_BT-03. Pour un exemple des raisons pouvant vous inciter à procéder ainsi, consultez la section [Option 2 : Créer un filtre dynamique :](#Filterodmaps).

### Blocs de création de cartes de base :

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Étagère Colonnes&nbsp;:</b></td><td><i>Longitude</i> (dimension continue, rôle géographique longitude attribué)</td></tr><tr><td><b>Étagère Lignes&nbsp;:</b></td><td><i>Latitude</i> (dimension continue, rôle géographique latitude attribué)</td></tr><tr><td><b>Détails&nbsp;:</b></td><td><i>Champ ID de trajet</i> (dimension discrète)</td></tr><tr><td><b>Type de repère&nbsp;:</b></td><td><i>Ligne</i></td></tr></tbody></table>

### Créer la vue de carte

Après avoir configuré votre source de données, vous pouvez vous y connecter dans Tableau Desktop et créer une carte en toile d’araignée. Pour suivre cet exemple, téléchargez l’[Exemple de classeur 2 Créer des cartes en toile d’araignée dans Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsExampleWorkbook/SpiderMapSimpleFilterExample) depuis Tableau Public.

1. Dans le volet Données, faites glisser Longitude vers l’étagère Colonnes, et Latitude vers l’étagère Lignes.
2. Sur l’étagère Colonnes, faites un clic droit sur le champ Longitude et sélectionnez Dimension. Procédez de même pour le champ Latitude sur l’étagère Lignes.
    
    De cette manière, vous avez l’assurance que Tableau n’agrègera pas vos emplacements d’origine et de destination.

Vous devriez voir tous les emplacements de la source de données comme points de données sur votre carte. Dans cet exemple, il existe un point de données pour chaque emplacement de vélos en libre service dans la source de données

![Une carte à points simple des emplacements à Seattle.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spidermap2.png)

5. Sur la fiche Repères, cliquez sur le menu déroulant Type de repère et sélectionnez Ligne. La vue se met à jour de manière à afficher une ligne connectant chaque point de données, et la fiche Repères se met à jour avec un bouton Trajet.
    
    ![Une carte avec de nombreuses lignes reliant des points sur le littoral.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spidermap5.png)
6. Dans le volet Données, faites glisser ID de trajet vers Détails sur la fiche Repères.

Si vous n’avez que quelques paires origine-destination, votre vue peut se présenter ainsi :

![Une carte en toile d’araignée avec des lignes s’étendant à partir d’un nœud central.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spidermap3.png)

Par contre, si vous avez de nombreuses paires origine-destination, votre vue se présentera plutôt ainsi :

![Une carte avec de nombreuses lignes reliant des points sur le littoral.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spidermap4.png)

Ce problème est très courant et peut être résolu en appliquant un filtre à une large portion de vos trajets dans la vue. Passez à la section suivante pour apprendre plusieurs manières de procéder.

#### Filtrer la quantité d’informations dans la vue

Si votre source de données contient un grand nombre de paires origine-destination, vous pouvez filtrer la vue de manière à en exclure la plupart.

**Option 1 : Créer un filtre simple :**

1. Dans le volet Données, faites glisser ID de trajet vers l’étagère Filtres.
2. Dans la boîte de dialogue Filtre qui s’affiche, effectuez la procédure suivante :

- Sous l’onglet **Général**, sélectionnez Aucun.
- Cliquez sur l’onglet Caractère générique.
- Sous l’onglet Caractère générique, pour Valeur correspondante, entrez BT-01, puis cliquez sur Commence par.
- Cliquez sur OK.
    
    Cette opération filtre la vue de manière à n’afficher que les trajets commençant par BT-01.

**Option 2 : Créer un filtre dynamique :**

Vous pouvez créer un champ calculé et le combiner avec un paramètre afin de pouvoir basculer entre les trajets que vous souhaitez voir dans la vue. Suivez les étapes suivantes pour savoir comment procéder.

Étape 1 : Créer le paramètre

1. Dans le volet Données, cliquez sur le menu déroulant du volet Données et sélectionnez Créer un paramètre.
2. Dans la boîte de dialogue Créer un paramètre, suivez la procédure ci-dessous :

- Nommez le paramètre **StationSelected**.
- Comme Type de données, sélectionnez Chaîne de caractères.
- Pour Valeurs autorisées, cliquez sur Liste, sélectionnez Ajouter à partir du champ, puis sélectionnez le champ **Noms de lieux communs**.
- Cliquez sur **OK**.

Étape 2 : Créer le champ calculé

1. Sélectionnez Analyse > Créer un champ calculé.
2. Dans l’éditeur de calcul, nommez le champ calculé, **Select by Origin-Destination**, puis entrez la formule suivante :
    
    `IF      LEFT([Path ID], FIND([Path ID], "_") -1) = [StationSelected] THEN "Origin"      ELSEIF      RIGHT([Path ID], LEN([Path ID]) - FIND([Path ID], "_")) = [StationSelected] THEN "Destination"      ELSE      "Unselected stations"   END`
    
    Dans le [tableau ci-dessus](#table), chaque ID de trajet (par exemple BT-01\_BT-03) contient un tiret bas (**\_**) comme délimiteur pour séparer le nom de l’emplacement d’origine (BT-01) et le nom de l’emplacement de destination (BT-03). Ce délimiteur est utilisé dans les formules pour indiquer à Tableau quels emplacements (sélectionnés dans le paramètre que vous avez créé à l’étape 1 de cette procédure) sont des emplacements d’origine, et lesquels sont des emplacements de destination. Le paramètre que vous avez créé ci-dessus est également utilisé dans la formule (StationSelected).
3. Assurez-vous que le calcul est valide, puis cliquez sur OK.

Étape 3 : Ajouter le champ calculé à l’étagère Filtres

1. Dans le volet Données, faites glisser le champ calculé vers l’étagère Filtres.
2. Dans la boîte de dialogue Filtre, sélectionnez Origine, puis cliquez sur **OK**.

Étape 4 : Afficher la commande de paramètre

Dans le volet Données, cliquez avec le bouton droit de la souris sur le paramètre que vous avez créé et sélectionnez Afficher la commande de paramètre.

Vous pouvez désormais sélectionner une origine depuis la commande de paramètre dans la vue, et les repères sur votre vue de carte seront mis à jour.

![Une carte origine-destination avec des lignes bleues qui s’étendent à partir d’un point sur un littoral.](/tableau/current/fr-ca/public/desktop/fr-ca/Img/spidermap1.png)

## Voir également :

Publication de la communauté Tableau : [Cartes Origine-Destination (ou cartes de flux)](https://community.tableau.com/people/sarah.battersby.0/blog/2018/01/12/origin-destination-maps-or-flow-maps)

[Créer des cartes affichant un trajet dans la durée dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_howto_flow.htm)

[Concepts de cartographie dans Tableau](https://help.tableau.com/current/public/desktop/fr-ca/maps_build.htm)

[Créer des paramètres](https://help.tableau.com/current/public/desktop/fr-ca/parameters_create.htm)

[Filtrer des données dans vos vues](https://help.tableau.com/current/public/desktop/fr-ca/filtering.htm)