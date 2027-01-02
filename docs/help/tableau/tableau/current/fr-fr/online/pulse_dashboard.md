---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0aaf32f304ad9963cf241d0fb5fb8707a368a0366ab61efcea3d8ac0502a713
title: Utiliser les métriques et les tableaux de bord Tableau Pulse
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/pulse_dashboard.md
canonical_url: https://help.tableau.com/current/online/fr-fr/pulse_dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: afc4ed0172f51332a09fab2a1dad09041be7339cd353655d900ec7d7f7220580
description: Add Tableau Pulse metrics to dashboards and see recommended metrics to create from a dashboard.
products:
  - Tableau Cloud
---
[Passer au contenu principal](#main-content)

# Utiliser les métriques et les tableaux de bord Tableau Pulse

Intégrez les métriques Tableau Pulse dans des tableaux de bord avec l’objet de tableau de bord Pulse et créez des métriques recommandées s’appuyant sur les données utilisées dans un tableau de bord.

## Ajouter des métriques à un tableau de bord

Pour afficher des métriques aux côtés d’autres contenus dans un tableau de bord, ajoutez l’objet Métrique Pulse. Les métriques pouvant être ajoutées à un tableau de bord sont celles qui se connectent aux mêmes sources de données publiées que celles utilisées par le classeur. Pour plus d’informations sur les objets de tableau de bord, consultez [Ajouter des objets de tableau de bord et définir leurs options](https://help.tableau.com/current/pro/desktop/fr-fr/dashboards_create.htm#add-dashboard-objects-and-set-their-options).

1. Sur un tableau de bord, depuis la section Objets, faites glisser l’objet Métrique Pulse vers le tableau de bord.
2. Sélectionnez une définition de métrique pour voir la liste des métriques basées sur cette définition. Si aucune définition de métrique n’est affichée, créez-en une dans Tableau Pulse.
3. Sélectionnez une métrique.
4. Pour l’affichage de la métrique, choisissez d’afficher la fiche complète ou une fiche compacte.
5. Pour appliquer un style à la métrique sur le modèle des fiches de la page d’accueil de Tableau Pulse, activez Utiliser le style Tableau Pulse. Le style Tableau Pulse ajoute des coins arrondis et une bordure en relief. Sans cette option de style, les métriques d’un tableau de bord ressemblent à d’autres objets de tableau de bord sans bordure.
6. Pour que la métrique soit filtrée lorsque les utilisateurs sélectionnent des filtres de tableau de bord, activez Répondre à la sélection de filtre. Pour comprendre quels filtres s’appliquent aux métriques Pulse, consultez [Comment les filtres de tableau de bord affectent les métriques Pulse](#filters).
7. Pour lier la fiche Métrique à la page d’exploration des insights Tableau Pulse, activez Lien vers Tableau Pulse. Ce lien s’ouvrira dans un nouvel onglet.
8. Sélectionnez Ajouter au tableau de bord.

Après avoir ajouté un objet Métrique Pulse, vous pouvez modifier la métrique ou ajuster les paramètres en sélectionnant Configurer depuis le menu contextuel de l’objet.

![Menu contextuel de l’objet de tableau de bord](/tableau/current/fr-fr/online/fr-fr/Img/pulse_dashboard_object_configure.png)

### Comment les filtres de tableau de bord affectent les métriques Pulse

Pour qu’une métrique Pulse réponde à un filtre de tableau de bord, le filtre doit remplir certaines conditions.

- Le filtre provient de la même source de données que celle à laquelle la définition de métrique est connectée.
- Le filtre est un filtre de métrique ajustable sur la définition de la métrique.
- Le filtre est une dimension. Les filtres de temps et de mesure d’un tableau de bord ne filtrent pas les métriques Pulse.
- Le filtre est appliqué à travers un filtre exposé (voir [Afficher les filtres interactifs dans la vue](https://help.tableau.com/current/pro/desktop/fr-fr/filtering.htm#ShowFilter)) ou en sélectionnant Conserver uniquement ou Exclure sur un repère ou un en-tête (voir [Choisir de conserver ou d’exclure des points de données dans votre vue](https://help.tableau.com/current/pro/desktop/fr-fr/filtering.htm#SelectData)). Les actions de filtre qui envoient des informations entre les feuilles (voir [Actions de filtre](https://help.tableau.com/current/pro/desktop/fr-fr/actions_filter.htm)) ne filtrent pas les métriques Pulse.

S’il existe plusieurs filtres pour la même dimension dans un tableau de bord, les métriques Pulse répondent à la combinaison de filtres basés sur ces règles.

- Si l’ensemble de filtres inclut des valeurs ou exclut des valeurs, l’ensemble combiné des valeurs sélectionnées s’applique à la métrique. Ainsi, si le filtre 1 inclut les valeurs A et B et que le filtre 2 inclut les valeurs B et C, alors les filtres pour A, B et C s’appliquent à la métrique.
- Si le filtre 1 inclut un ensemble de valeurs et que le filtre 2 exclut le même ensemble de valeurs, les filtres s’annulent et aucun filtre n’est appliqué à la métrique.
- Si le filtre 1 inclut des valeurs et que le filtre 2 exclut des valeurs, et que les valeurs ne sont pas identiques, les valeurs qui ne s’annulent pas s’appliquent à la métrique. Ainsi, si le filtre 1 inclut A, B et C, et que le filtre 2 exclut A et B, la seule valeur incluse est C.
- Si toutes les valeurs du filtre 1 sont sélectionnées, soit pour inclure, soit pour exclure, le traitement est le même que pour « Aucun filtre ». Ainsi, seul le filtre 2, où des sélections ont été effectuées, s’applique à la métrique.

## Voir les métriques recommandées pour un tableau de bord

Pour prendre une longueur d’avance lors de la création d’une définition de métrique, vous pouvez en créer une à partir de la liste des métriques recommandées qui s’affichent pour les tableaux de bord.

1. Lorsque vous affichez le tableau de bord à partir duquel vous souhaitez créer une définition de métrique, sélectionnez le bouton Guide des données dans la barre d’outils.
2. Sur le tableau de bord, sélectionnez la visualisation contenant les données que vous voulez utiliser.
    
    Le Guide des données affiche les métriques recommandées pour cette visualisation. Selon la manière dont les données de la visualisation répondent aux exigences d’une métrique, il se peut que vous ne voyiez pas les métriques recommandées. S’il ne peut pas recommander une métrique complète, le Guide des données peut néanmoins afficher des mesures ou dimensions recommandées ou encore la source de données principale à laquelle vous pouvez vous connecter.  
      
    ![Volet Guide des données affichant les métriques recommandées](/tableau/current/fr-fr/online/fr-fr/Img/pulse_data_guide_bootstrapping.png)
3. Sélectionnez une recommandation pour la configurer dans Tableau Pulse.
4. La recommandation est pré-remplie dans l’éditeur de définition de Tableau Pulse. Pour terminer la configuration de votre définition, consultez [Configurer la définition principale](https://help.tableau.com/current/online/fr-fr/pulse_create_metrics.htm#create).