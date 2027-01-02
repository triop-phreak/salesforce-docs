---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e129250ca556ff201676ccea773892679ab5f9ecd7d3cd84c3f987f3f4dde4df
title: Démarrer manuellement une tâche d’actualisation
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_refresh_extract_manual.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_refresh_extract_manual.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eecc705bdaa63e3a19f73abbdd0a7d295c1e92b657e0494e86eb49dbbe208310
description: Manually start an extract refresh task on Tableau Cloud or Bridge.
---
[Passer au contenu principal](#main-content)

# Démarrer manuellement une tâche d’actualisation

Vous pouvez actualiser des extraits de données hébergés avec la plupart des fournisseurs de données sur le cloud directement sur Tableau Cloud. Vous pouvez exécuter une actualisation à partir du client Tableau Bridge pour les sources de données que vous avez configurées ici.

Si une source de données est associée à des actualisations programmées, l’exécution d’une actualisation manuelle n’a pas d’incidence sur la programmation.

## Exécuter une actualisation sur Tableau Cloud

1. Connectez-vous au site de Tableau Cloud sur lequel la source de données est publiée.
2. Dans le volet Sources de données, sélectionnez l’icône Plus d’actions (…) à côté de la source de données à actualiser, puis sélectionnez Actualiser les extraits maintenant dans le menu.
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/data_source_refresh_manual_221x707.png)
3. Sous Actualiser les extraits maintenant, cliquez sur Actualisation incrémentielle ou Actualisation complète.
    
    ![](/tableau/current/fr-fr/online/fr-fr/Img/data_source_refresh_now_617x132.png)

Actualisation incrémentielle

Cette option récupère et ajoute uniquement les nouvelles données à l’extrait, ce qui réduit le temps de téléchargement.

Actualisation complète

Cette option reconstruit l’intégralité de l’extrait de données à partir de zéro, ce qui peut prendre plus de temps et demander beaucoup de ressources à la base de données.

**Remarque :** pour les sources de données associées à des actualisations programmées, les administrateurs peuvent lancer une actualisation depuis le menu Actions de la page Tâches > Actualisations d’extraits.

## Exécuter une actualisation sur le client Tableau Bridge

Ouvrez Tableau Bridge depuis la barre d’état système Windows et sélectionnez l’icône Exécuter maintenant (![](/tableau/current/fr-fr/online/fr-fr/Img/to_sync_runnow_icon.png)) pour la source de données.