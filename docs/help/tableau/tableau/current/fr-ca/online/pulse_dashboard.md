---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 063165b055f04bd0718edd1e4c39a10caeb9e75c378b45b90ad46e88f5666ead
title: Utiliser les métriques et les tableaux de bord Tableau Pulse
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/online/pulse_dashboard.md
canonical_url: https://help.tableau.com/current/online/fr-ca/pulse_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68484fc957375278aa2884278c479277c32150a7cd08e0bdcd72648284f6096c
description: Add Tableau Pulse metrics to dashboards and see recommended metrics to create from a dashboard.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Utiliser les métriques et les tableaux de bord Tableau Pulse

Intégrez les métriques Tableau Pulse dans les tableaux de bord avec l’objet de tableau de bord Pulse, et créez des métriques recommandées basées sur les données utilisées dans un tableau de bord.

## Ajouter des métriques à un tableau de bord

Pour afficher les métriques à côté d’autres contenus dans un tableau de bord, ajoutez l’objet Métrique Pulse. Les métriques pouvant être ajoutées à un tableau de bord sont connectées aux mêmes sources de données publiées que celles utilisées par le classeur. Pour plus d’informations sur les objets de tableau de bord, consultez [Ajouter des objets de tableau de bord et définir leurs options](https://help.tableau.com/current/pro/desktop/fr-ca/dashboards_create.htm#add-dashboard-objects-and-set-their-options).

1. Sur un tableau de bord, dans la section Objets, faites glisser l’objet Métrique Pulse vers le tableau de bord.
2. Sélectionnez une définition de métrique de manière à afficher la liste des métriques basées sur cette définition. Si aucune définition de métrique n’est affichée, créez-en une dans Tableau Pulse.
3. Sélectionnez une métrique.
4. Pour l’affichage des métriques, choisissez si vous souhaitez afficher la fiche complète ou une fiche compacte.
5. Pour agencer la métrique comme les fiches figurant sur la page d’accueil de Tableau Pulse, activez l’option Utiliser le style Tableau Pulse. Le style Tableau Pulse ajoute des angles arrondis et une bordure surélevée. Sans cette option de style, les métriques d’un tableau de bord ressemblent à d’autres objets de tableau de bord sans bordure.
6. Pour faire en sorte que la métrique soit filtrée lorsque les utilisateurs sélectionnent des filtres de tableau de bord, activez Répondre pour filtrer la sélection. Pour comprendre quels filtres s’appliquent aux métriques Pulse, consultez la section [Comment les filtres du tableau de bord affectent les métriques Pulse](#filters).
7. Pour lier la fiche Métrique à la page Exploration des connaissances de Tableau Pulse, activez l’option Lien vers Tableau Pulse. Ce lien s’ouvrira dans un nouvel onglet.
8. Sélectionnez Ajouter au tableau de bord.

Après avoir ajouté un objet Métrique Pulse, vous pouvez modifier la métrique ou ajuster les paramètres en sélectionnant Configurer dans le menu contextuel de l’objet.

![Menu contextuel de l’objet de tableau de bord](/tableau/current/fr-ca/online/fr-ca/Img/pulse_dashboard_object_configure.png)

### Comment les filtres du tableau de bord affectent les métriques Pulse

Pour qu’une métrique Pulse réponde à un filtre de tableau de bord, le filtre doit remplir certaines conditions.

- Le filtre provient de la même source de données que celle à laquelle la définition de la métrique est connectée.
- Le filtre est un filtre de métrique ajustable sur la définition de la métrique.
- Le filtre est une dimension. Les filtres de temps et de métrique d’un tableau de bord ne filtrent pas les métriques Pulse.
- Le filtre est appliqué via un filtre exposé (voir [Afficher les filtres interactifs dans la vue](https://help.tableau.com/current/pro/desktop/fr-ca/filtering.htm#ShowFilter)) ou en sélectionnant Conserver uniquement ou Exclure sur un repère ou un en-tête (voir [Choisir de conserver ou d’exclure des points de données dans votre vue](https://help.tableau.com/current/pro/desktop/fr-ca/filtering.htm#SelectData)). Les actions de filtre qui envoient des informations entre les feuilles (voir [Actions de filtre](https://help.tableau.com/current/pro/desktop/fr-ca/actions_filter.htm)) ne filtrent pas les métriques Pulse.

S’il y a plusieurs filtres pour la même dimension dans un tableau de bord, les métriques Pulse répondent à la combinaison de filtres selon ces règles.

- Si les deux filtres incluent des valeurs ou si les deux filtres excluent des valeurs, l’ensemble combiné des valeurs sélectionnées s’applique à la métrique. Ainsi, si le filtre 1 inclut les valeurs A et B, et le filtre 2 inclut les valeurs B et C, alors les filtres pour A, B et C s’appliquent à la métrique.
- Si le filtre 1 inclut un ensemble de valeurs et que le filtre 2 exclut le même ensemble de valeurs, les filtres s’annulent et aucun filtre n’est appliqué à la métrique.
- Si le filtre 1 inclut des valeurs, que le filtre 2 exclut des valeurs et que ces valeurs ne sont pas identiques, alors les valeurs qui ne s’annulent pas s’appliquent à la métrique. Ainsi, si le filtre 1 inclut A, B et C, et que le filtre 2 exclut A et B, alors la seule valeur incluse est C.
- Si toutes les valeurs sont sélectionnées pour le filtre 1, soit pour les inclure, soit pour les exclure, alors cela est traité de la même manière que s’il n’y avait aucun filtre. Ainsi, seul le filtre 2, pour lequel des sélections ont été effectuées, s’applique à la métrique.

## Consulter les métriques recommandées pour un tableau de bord

Pour commencer à créer une définition de métrique, vous pouvez en créer une à partir de la liste des métriques recommandées pour les tableaux de bord.

1. Lorsque vous visualisez le tableau de bord à partir duquel vous souhaitez créer une définition de métrique, sélectionnez le bouton Guide des données dans la barre d’outils.
2. Sur le tableau de bord, sélectionnez la visualisation contenant les données que vous souhaitez utiliser.
    
    Le guide des données indique les métriques recommandées pour cette visualisation. Selon la manière dont les données de la visualisation répondent aux exigences d’une métrique, vous ne verrez peut-être pas les métriques recommandées. Si le guide des données ne peut pas recommander une métrique complète, il affichera peut-être des métriques ou des dimensions recommandées ou la source de données principale à laquelle vous connecter.  
      
    ![Volet Guide des données présentant les métriques recommandées](/tableau/current/fr-ca/online/fr-ca/Img/pulse_data_guide_bootstrapping.png)
3. Sélectionnez une recommandation pour la configurer dans Tableau Pulse.
4. La recommandation est préremplie dans l’éditeur de définition de Tableau Pulse. Pour terminer la configuration de votre définition, consultez [Configurer la définition de base](https://help.tableau.com/current/online/fr-ca/pulse_create_metrics.htm#create).