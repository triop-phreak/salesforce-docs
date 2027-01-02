---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 946fc2d90477d406401313ffb651359dcd51ed4b18c7b4ca7d2580736bccffe0
title: Tableau de bord du gestionnaire de processus en arrière-plan
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/adminview-backgrounder-dashboard.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/adminview-backgrounder-dashboard.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93b236a527ab4760061ab157e755904d43c05525b90ed70504d17b81f07043cc
description: Use the Backgrounder Dashboard to monitor background job counts, status, and queue delays.
---
[Passer au contenu principal](#main-content)

# Tableau de bord du gestionnaire de processus en arrière-plan

La vue de **tableau de bord du gestionnaire de processus en arrière-plan** fournit une vue d’ensemble des travaux en arrière-plan. En utilisant cette vue, vous pouvez trouver plus d’information sur :

- La durée nécessaire à l’exécution des travaux.
- Les moments auxquels le gestionnaire de processus en arrière-plan est occupé ou surchargé.
- Les travaux qui ont été menés à bien, qui ont échoué ou qui ont été annulés.

Remarque : cette vue n’inclut pas les travaux d’exécution de flux.

> [!IMPORTANT]
> 
> Dans les versions précédentes de Tableau Server, les vues administratives étaient toutes affichées dans le même classeur, dans des onglets séparés. Les deux nouvelles vues administratives sont, quant à elles, affichées en tant que classeurs séparés et ne font pas partie du classeur de la vue administrative existante. Vous pouvez accéder aux nouvelles vues administratives depuis la page d’état du serveur ou du site :  
> ![Page État du site sur Tableau Cloud avec une liste d’options d’état du site, notamment un tableau de bord du gestionnaire de processus en arrière-plan, des statistiques sur le contenu inutilisé, et l’utilisation des licences basées sur la connexion.](/tableau/current/fr-ca/server-linux/fr-ca/Img/new-admin-views-nav.png)

## Résumé et filtres

![Un tableau de bord comprend un graphique en courbes de série chronologique de la durée de chaque tâche du gestionnaire de processus en arrière-plan au cours des 31 derniers jours, complété par un deuxième graphique affichant un histogramme des durées totales d’exécution des tâches.](/tableau/current/fr-ca/server-linux/fr-ca/Img/admin-view-backgrounder-dashboard.png)

**A** \- En haut, vous trouvez un graphique Résumé qui indique le nombre de travaux qui ont réussi, ont échoué ou ont été annulés. Vous pouvez cliquer sur les sections du graphique à barres pour filtrer l’information par état du travail. Ce filtre est appliqué à l’ensemble de la vue et l’information affichée ne comprend que les travaux avec l’état du travail que vous avez choisi.

**B**\- Vous trouverez d’autres options de filtre en cliquant sur l’icône de filtre. Un volet Filtre s’affiche et vous permet de filtrer par **Type de tâche**, **Travail exécuté à**, **Site**, **Projet**, **Propriétaire du contenu**, **Programmation** et **ID de gestionnaire de processus en arrière-plan**. L’ID de gestionnaire de processus en arrière-plan est unique à un processus du gestionnaire de processus en arrière-plan. Vous pouvez l’utiliser pour voir l’information relative au travail effectué par chaque processus du gestionnaire de processus en arrière-plan. Lorsque vous sélectionnez un ou plusieurs de ces filtres, ils sont appliqués à l’ensemble de la vue.

![Une boîte de dialogue Filtres du tableau de bord.](/tableau/current/fr-ca/server-linux/fr-ca/Img/admin-view-backgrounder-dashboard-filters.png)

## Description

Le tableau de bord du gestionnaire de processus en arrière-plan comporte quatre sections affichant chacune des renseignements différents sur les travaux. Chacune de ces sections comporte d’autres filtres dans le menu déroulant et vous pouvez les appliquer à cette section spécifique.

1. **La section en haut à gauche** fournit des renseignements sur les travaux dont l’état est sélectionné ou avec les filtres que vous avez sélectionnés à l’aide du volet Filtre. Si aucune sélection n’est effectuée, tous les travaux sont inclus.
    
    L’information affichée varie également en fonction de la sélection que vous effectuez à l’aide de la liste déroulante :
    
    1. **Temps d’exécution total :** indique le temps d’exécution total pour tous les travaux avec l’état du travail sélectionné, et tous les autres filtres que vous avez sélectionnés.
        
        Par exemple, si vous avez sélectionné État du travail : Échec et Type de travail : Abonnements, le graphique affiche tous les travaux d’abonnement qui ont échoué.
    2. **Nombre de travaux :** affiche le nombre de travaux qui ont été supprimés pour l’état du travail d’emploi sélectionné et tous les autres filtres sélectionnés.
    3. **Délai maximum :** indique la durée pendant laquelle les travaux ont été en file d’attente avant d’être exécutés.
    
    ![Un graphique en courbes qui affiche le délai maximal des tâches au fil du temps.](/tableau/current/fr-ca/server-linux/fr-ca/Img/admin-view-backgrounder-dashboard-top-left-section.png)
2. **La section en haut à droite** vous indique à quel point le gestionnaire de processus en arrière-plan a été occupé ou surchargé à un jour et une heure donnés. L’information affichée dépend toutefois des sélections de filtres que vous avez effectuées pour l’état du travail et d’autres options dans le volet Filtre.
    
    ![Une carte de densité qui représente visuellement le temps nécessaire à l’exécution de chaque tâche tout au long de la semaine.](/tableau/current/fr-ca/server-linux/fr-ca/Img/admin-view-backgrounder-dashboard-top-right-section.png)
    
    Si vous cliquez sur l’icône d’information en haut à droite de cette section, une légende des couleurs s’affiche.
    
    - Les variations de la couleur bleue sont corrélées au nombre de travaux en cours d’exécution au cours de cette période. Plus le bleu est foncé, plus il y a de travaux en cours d’exécution.
    - Les variations de la couleur orange sont corrélées aux temps de file d’attente. Plus la couleur orange est foncée, plus le temps de file d’attente est long.
    - À l’aide de ces deux mesures, vous pouvez identifier lorsque le gestionnaire de processus en arrière-plan est occupé (bleu foncé) ou est surchargé (orange foncé).
    
    ![Une palette de couleurs à deux variables qui illustre la corrélation entre les durées en file d’attente et les tâches en arrière-plan en cours d’exécution.](/tableau/current/fr-ca/server-linux/fr-ca/Img/admin-view-backgrounder-dashboard-info-map.png)
3. **La section en bas à gauche** vous donne des renseignements sur le temps d’exécution des travaux dont l’état est sélectionné ou avec tout autre filtre que vous avez sélectionné à l’aide du volet Filtre. Si aucune sélection n’est effectuée, tous les travaux sont inclus. Sélectionnez les repères dans les sections supérieures pour remplir cette section avec les détails du contenu sélectionné.
    
    ![Graphique à barres avec la durée totale d’exécution de chaque tâche par titre.](/tableau/current/fr-ca/server-linux/fr-ca/Img/admin-view-backgrounder-dashboard-bottom-left-section.png)
    
    Les sélections déroulantes fournissent des options supplémentaires et l’information affichée change en conséquence :
    
    - Lorsque **Titre** est sélectionné, l’information de temps d’exécution pour chaque travail individuel est affichée.
    - Lorsque **Projet** est sélectionné, le temps d’exécution total de chaque projet est affiché.
    - Lorsque **Créateur du travail** est sélectionné, le temps d’exécution total pour les travaux créés par un utilisateur spécifique est affiché.
    - Lorsque **Site** est sélectionné, le temps d’exécution total pour les travaux sur ce site spécifique est affiché.
    - Lorsque **Programmation** est sélectionné, le temps d’exécution total pour les travaux utilisant cette programmation spécifique est affiché.
4. **La section en bas à droite** indique la durée qui a été nécessaire à l’exécution de chaque travail.
    
    ![Une boîte à moustaches montrant la distribution de la durée des tâches par tâche.](/tableau/current/fr-ca/server-linux/fr-ca/Img/admin-view-backgrounder-dashboard-botton-right-section.png)