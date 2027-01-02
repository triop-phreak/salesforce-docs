---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61dc8ad331e116f2270906836b825f2c2b80f3d80d981389fdb4ec7be4ae4826
title: Contenu obsolète
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server-linux/adminview-stale-content.md
canonical_url: https://help.tableau.com/current/server-linux/fr-fr/adminview-stale-content.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5267a4f26394fefeb235bce725bb461d04020ae3b0d0be32fc74b430f73e57a
description: Use the Stale Content view to identify and archive or delete content unused within a set time period.
---
[Passer au contenu principal](#main-content)

# Contenu obsolète

La vue Contenu obsolète permet d’identifier le contenu qui n’a pas été utilisé ou consulté au cours de la période spécifiée (affichée sous le titre Seuil d’accès obsolète). Vous pouvez définir cette période en jours. La valeur minimale pour la période est de 1 et le maximum est de 120 jours.

Cette vue fournit également des informations sur l’espace disque utilisé par le contenu obsolète et actif.

> [!IMPORTANT]
> 
> Dans les versions précédentes de Tableau Server, les vues administratives étaient toutes affichées dans le même classeur, dans des onglets séparés. Les deux nouvelles vues administratives sont, quant à elles, affichées en tant que classeurs séparés et ne font pas partie du classeur de la vue administrative existante. Vous pouvez accéder aux nouvelles vues administratives depuis la page d’état du serveur ou du site :  
> ![Page d’état du site sur Tableau Cloud avec une liste d’options d’état du site, y compris un tableau de bord de backgrounder, des statistiques sur le contenu inutilisé et l’utilisation des licences basées sur la connexion.](/tableau/current/fr-fr/server-linux/fr-fr/Img/new-admin-views-nav.png)

## Résumé et filtres

![Un graphique à barres révèle que le contenu obsolète occupe 47 % de l’espace total du serveur.](/tableau/current/fr-fr/server-linux/fr-fr/Img/admin-view-stale-content.png)

**A** \- En haut de la vue, vous verrez une déclaration qui résume la quantité d’espace utilisée par le contenu obsolète par rapport à l’espace total utilisé. L’espace total utilisé est défini comme la somme totale de l’espace disque utilisé par le contenu actif et obsolète.

**B** - Ce résumé est suivi d’un graphique offrant une répartition supplémentaire des types de contenu obsolète et le contenu qui est considéré comme actif - soit le contenu qui a été consulté dans la période en dessous du seuil d’obsolescence. Vous pouvez cliquer sur le graphique à barres et l’appliquer pour filtrer les données affichées dans la vue.

**C** \- Vous pouvez voir et appliquer des options de filtre supplémentaires en cliquant sur l’icône du filtre. Ce volet Filtre comprend :

• Seuil d’obsolescence

• Site

• Projet

• Propriétaires de contenu

• Taille

• Type de contenu

![Le volet Filtres vous permet de trier le contenu selon des critères tels que le seuil d’obsolescence, le site, le projet, le propriétaire du contenu, la taille et le type de contenu.](/tableau/current/fr-fr/server-linux/fr-fr/Img/admin-view-stale-content-filters.png)

Ces filtres sont appliqués à l’ensemble de la vue.

## Description

La vue Contenu obsolète comporte trois sections décrites ci-dessous qui fournit des détails :

1. **La section en haut à gauche** vous montre l’espace total utilisé pour le contenu sélectionné. L’axe x affiche le nombre de jours qui se sont écoulés depuis la dernière ouverture du contenu, et l’axe y vous indique la taille. Le graphique montre également le seuil d’obsolescence.
    
    Définissez votre seuil d’obsolescence souhaité, puis utilisez cette vue pour identifier le contenu qui est le plus obsolète. Cliquez sur **Classeurs obsolètes** ou **Sources de données obsolètes** dans la barre en haut pour filtrer sur le contenu qui vous intéresse. Sélectionnez les repères à droite du Seuil de contenu obsolète pour voir plus de détails sur le contenu. Les détails sont affichés dans la section inférieure gauche.
    
    ![Un graphique en courbes affiche l’espace cumulé occupé par tout le contenu obsolète.](/tableau/current/fr-fr/server-linux/fr-fr/Img/admin-view-stale-content-top-left-section.png)
2. **La section en haut à droite** montre la quantité d’espace utilisée par chaque contenu sélectionné. Par exemple, si vous sélectionnez des classeurs obsolètes, l’espace utilisé par chaque classeur obsolète est affiché. Vous pouvez utiliser cette section pour savoir quel contenu est le plus obsolète ou prend le plus d’espace.
    
    Cette section vous aide à identifier le contenu qui n’a pas été utilisé depuis longtemps. Cliquez sur **Classeurs obsolètes** ou **Sources de données obsolètes** dans la barre du haut. Sélectionnez le plus ancien ensemble de contenu inutilisé (repères plus à droite) pour voir davantage de détails. Les détails sont affichés dans la section inférieure gauche. Il peut s’agir du prochain ensemble de contenu que vous pouvez envisager d’archiver ou de supprimer car personne n’a utilisé ces contenus, quelle que soit leur taille.
    
    ![Un nuage de points représente visuellement la corrélation entre les jours écoulés depuis le dernier accès et l’espace utilisé par chaque objet.](/tableau/current/fr-fr/server-linux/fr-fr/Img/admin-view-stale-content-top-right-section.png)
3. **La section en bas** affiche des informations détaillées sur le contenu sélectionné comme indiqué ci-dessous :
    
    ![Une table triable avec sept colonnes : Type de contenu, Nom, Site, Projet, Propriétaire, Date de création et Date de dernière utilisation.](/tableau/current/fr-fr/server-linux/fr-fr/Img/admin-view-stale-content-bottom-section.png)

## Archiver ou supprimer un contenu obsolète

Depuis la version 2020.3, la vue administrative Contenu obsolète inclut une fonctionnalité qui vous permet de sélectionner un contenu et de lui ajouter une balise d’obsolescence. Vous pouvez sélectionner le contenu dans la section en bas ou la section en haut à droite. Lorsque vous effectuez une sélection, vous voyez le nombre d’objets et le type de contenu sélectionnés, comme illustré dans la capture d’écran ci-dessous. Cliquez sur le bouton Ajouter une balise à des objets pour ajouter une balise au contenu sélectionné.

**Remarque :** vous pouvez ajouter une balise à 1 000 objets au maximum à la fois.

Dans la capture d’écran ci-dessous, une balise d’obsolescence a été ajoutée au contenu qui n’a pas été ouvert au cours des 160 derniers jours ou plus.

![Un tableau de bord mettant en évidence 179 classeurs et 29 sources de données qui pourraient être étiquetés comme contenu obsolète.](/tableau/current/fr-fr/server-linux/fr-fr/Img/admin-view-stale-content-select-content-to-tag.png)

Pour trouver tout le contenu associé à une balise, dans l’interface Web de Tableau Server, accédez à Explorer. Sélectionnez le filtre **Contenu obsolète** pour voir tout le contenu associé à une balise d’obsolescence. Vous pouvez maintenant sélectionner le contenu et le déplacer vers un projet que vous utilisez pour l’archivage ou supprimer le contenu.

![Nombre de classeurs marqués comme contenu obsolète.](/tableau/current/fr-fr/server-linux/fr-fr/Img/content-stale-content-tag.png)

Si vous avez installé Advanced Management sur Tableau Server, vous pouvez utiliser Tableau Content Migration Tool pour gérer l’archivage du contenu obsolète selon une programmation régulière. Par exemple, vous pouvez établir un plan qui s’exécute selon un calendrier régulier pour récupérer automatiquement le contenu marqué comme contenu obsolète et le déplacer vers un projet Archive. À terme, le contenu de ce projet peut être purgé du système. Pour plus d’informations, voir [Plans de migration : Classeurs](https://help.tableau.com/current/server-linux/fr-fr/cmt-plan_workbooks.htm).