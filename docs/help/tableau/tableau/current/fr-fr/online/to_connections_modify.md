---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 336859a520a1ddde2183ef36b78096ac2794720ca2d1eee6639b0c6bd7d7f124
title: Modifier les connexions dans Tableau Cloud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_connections_modify.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_connections_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68ebaf041d1b41aa5889092d4a5dd6b9b6b9484ceac0ef4412d7e8e34e1f07e9
description: Edit published data source connection information on Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Modifier les connexions dans Tableau Cloud

Les administrateurs et les propriétaires de sources de données peuvent gérer les informations de connexion à une source de données publiée. Les informations de connexion décrivent la source de données, son propriétaire et le mode d’accès aux données. Vous pouvez intégrer les informations d’identification de la base de données à la connexion pour permettre aux utilisateurs d’accéder aux données directement ou pour autoriser les actualisations programmées d’extraits. Sinon, vous pouvez définir la connexion à laquelle les utilisateurs sont invités à se connecter. Vous pouvez également modifier le nom du serveur pour les données basées de cloud.

Le propriétaire de la source de données et un administrateur de site peut gérer ces informations directement sur le site. Par exemple, vous pouvez mettre à jour des balises ou modifier le propriétaire de la source de données sans devoir republier la source de données.

1. Sur le site sur lequel se trouve la source de données que vous souhaitez modifier, ouvrez la page Explorer, puis filtrez pour afficher Toutes les sources de données.
    
    ![Explorer les filtres des sources de données](/tableau/current/fr-fr/online/fr-fr/Img/connections1.png)
    
    S’il y a un grand nombre de sources de données, utilisez des filtres pour réduire la liste.
    
    ![Options de filtres](/tableau/current/fr-fr/online/fr-fr/Img/connection_filter.png)
2. Cochez la case en regard de la source de données que vous souhaitez mettre à jour, puis dans le menu Actions, sélectionnez Modifier la connexion.
    
    **Remarque :** pour modifier le type de connexion des actualisations d’extraits pour les programmations en ligne de manière à utiliser Tableau Cloud au lieu de Bridge, consultez [Modifier le type de connexion d’une actualisation de manière à utiliser Tableau Cloud](https://help.tableau.com/current/online/fr-fr/to_sync_signout_unlink.htm#use_cloud).
3. Mettez à jour les informations de connexion et cliquez sur Enregistrer.
    
    Pour des connexions qui prennent en charge l’utilisation des informations d’identification enregistrées pour actualiser les données, consultez [Actualiser les données à l’aide d’informations d’identification enregistrées](https://help.tableau.com/current/online/fr-fr/to_fresh_data_saved_credentials.htm).
    
    **Remarque** : le bouton Tester la connexion ne prend pas en charge les connexions Bridge. Au lieu de tester votre connexion avec ce bouton, envisagez d’exécuter une actualisation manuelle pour tester la connexion à la place. Pour plus d’informations sur l’exécution d’une actualisation manuelle, consultez [Démarrer manuellement une tâche d’actualisation](https://help.tableau.com/current/online/fr-fr/to_refresh_extract_manual.htm).
4. Actualisez la page Connexions de données (appuyez sur la touche F5) pour que les modifications soient prises en compte.