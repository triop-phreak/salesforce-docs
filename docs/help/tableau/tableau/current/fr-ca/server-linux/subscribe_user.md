---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09ac1815c6803ddc266e0ac470e705f9dd1e1ff06ffb1fb01a89cdacef5cabbc
title: Créer un abonnement à une vue ou à un classeur
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/subscribe_user.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/subscribe_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bde303f0ccbf7e76faf69ea1a529e1cc5b8fdbeb557fd89b2e576298e4cc9483
description: Create a subscription to a view or workbook for yourself or other users on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Créer un abonnement à une vue ou à un classeur

En vous abonnant, vous recevez un instantané de vue ou de classeur sous forme d’image ou de PDF par courriel à intervalles réguliers, sans avoir à vous connecter à Tableau Server.

**Remarque :** les administrateurs déterminent si les abonnements sont activés pour un site.

Si Tableau Catalog est activé pour un site, les administrateurs peuvent également déterminer si les courriels d’abonnement incluent des avertissements pertinents sur la qualité des données en amont. Tableau Catalog est disponible dans le cadre de l’offre de Gestion des données. Pour plus d’informations, consultez [À propos de Tableau Catalog](https://help.tableau.com/current/server-linux/fr-ca/dm_catalog_overview.htm).

## Configurer un abonnement pour vous-même ou pour les autres

Lorsque vous ouvrez une vue dans Tableau Server, si vous voyez une icône d’abonnement (![Icône d’abonnement.](/tableau/current/fr-ca/server-linux/fr-ca/Img/subscribe_icon.png)) dans la barre d’outils, vous pouvez vous abonner à cette vue ou à tout le classeur. Vous pouvez abonner d’autres utilisateurs qui sont autorisés à voir le contenu si vous possédez un classeur, si vous êtes un chef de projet avec un rôle approprié sur le site, ou si vous êtes un administrateur.

1. Dans la section Explorer de votre site, sélectionnez Tous les classeurs ou Toutes les vues, ou ouvrez le projet contenant la vue à laquelle vous souhaitez vous abonner.
    
    ![Menu Type de contenu](/tableau/current/fr-ca/server-linux/fr-ca/Img/subscribe_content_1a.png)
2. Ouvrez une vue directement, ou après avoir ouvert le classeur qui la contient. Les filtres que vous appliquez à la vue ne sont pas pris en compte dans l’abonnement. Pour abonner des utilisateurs à une vue filtrée, enregistrez une vue personnalisée avec ces filtres, puis abonnez-les à cette vue. Pour plus d’informations sur la création des vues personnalisés, consultez [Utiliser des vues personnalisées](https://help.tableau.com/current/server-linux/fr-ca/customview.htm).
3. Dans la barre d’outils Vue, sélectionnez Surveiller > Abonnements.
    
    ![Chemin d’abonnement sur la barre d’outils de Tableau Cloud.](/tableau/current/fr-ca/server-linux/fr-ca/Img/subscribe_toolbar.png)
4. Ajoutez les utilisateurs ou les groupes Tableau dont vous souhaitez qu’ils reçoivent l’abonnement. Pour recevoir un abonnement, les utilisateurs doivent disposer des autorisations Afficher et Télécharger l’image/le PDF et leurs comptes doivent également avoir des adresses de courriel.
    
    Si vous êtes propriétaire du classeur, cliquez sur M’abonner.
    
    Remarques : 
    
    - Lorsque vous abonnez un groupe, chaque utilisateur est ajouté individuellement au moment de la création de l’abonnement. Si d’autres utilisateurs sont ajoutés ultérieurement au groupe, vous devez réabonner le groupe pour que les nouveaux utilisateurs reçoivent l’abonnement. De même, les abonnements ne sont pas automatiquement supprimés pour les utilisateurs supprimés du groupe, à moins que leurs autorisations pour la vue à laquelle ils sont abonnés ne soient supprimées.
    - Vous ne pouvez pas souscrire à un ensemble de groupes.
5. Choisissez si les courriels d’abonnement incluent la vue actuelle ou tout le classeur. Si la vue contient des données uniquement s’il y a des informations de priorité élevée, sélectionnez Ne pas envoyer si la vue est vide.
6. Choisissez le format de votre instantané : image PNG, pièce jointe PDF ou les deux. Notez que les métriques Pulse sont incluses dans les instantanés PNG, mais pas dans les fichiers PDF.
    
    - Si vous optez pour PDF, choisissez la taille et l’orientation du papier que vous souhaitez recevoir.
        
        ![Un menu au format PDF avec des listes déroulantes pour le format et l’orientation du papier.](/tableau/current/fr-ca/server-linux/fr-ca/Img/subscription_paper.png)
7. Pour clarifier les courriels d’abonnement, personnalisez la ligne d’objet, et ajoutez un message.
    
    **Remarque :** pour mettre à jour le message d’abonnement, vous devez vous désabonner de l’abonnement existant et créer un nouvel abonnement avec un message différent. Pour plus d’informations, consultez [Mettre à jour ou annuler un abonnement](#Unsubscribe).
8. Lorsque le classeur utilise un extrait de données sur une connexion publiée, vous pouvez choisir une fréquence :
    
    - Lors de l’actualisation des données : envoi uniquement lors de l’actualisation des données de la vue ou du classeur en exécutant des programmations d’actualisation.
    - Selon la programmation sélectionnée : Choisissez une programmation pour l’abonnement.
9. Si la fréquence n’est pas définie sur Lors de l’actualisation des données, choisissez une programmation :
    
    - Faites votre choix parmi les programmations d’abonnement établies par votre administrateur.
    - Pour les sites ayant des [programmations personnalisées activées](https://help.tableau.com/current/server-linux/fr-ca/schedule_enable_custom.htm), cliquez sur la flèche de la liste déroulante à gauche des paramètres actuels.
        
        ![La programmation est de cinq jours par semaine à 8h00.](/tableau/current/fr-ca/server-linux/fr-ca/Img/subscribe_options_online_sched.png)
        
        Spécifiez ensuite une programmation personnalisée qui envoie des courriels d’abonnement quand vous le souhaitez. (L’heure de livraison précise peut varier si le serveur est soumis à une charge élevée.)
        
        ![Un programmateur configuré pour se répéter toutes les heures, du lundi au vendredi, de 9h00 à 17h00.](/tableau/current/fr-ca/server-linux/fr-ca/Img/self_subscribe_topic.png)
        
        Pour modifier le fuseau horaire, cliquez sur le lien Fuseau horaire pour accéder à la page de vos paramètres de compte.
10. Cliquez sur S’abonner.

Lorsque vous recevez un courriel d’abonnement, vous pouvez sélectionner l’image (ou le lien dans le corps du message pour les abonnements PDF) à intégrer dans la vue ou le classeur dans Tableau Server.

## Mettre à jour un abonnement ou se désabonner

Vous pouvez vous désabonner d’un abonnement existant ou modifier le format, la programmation, le sujet ou le mode d’affichage vide d’un abonnement.

1. Accédez à vos paramètres de compte Tableau Server de l’une des manières suivantes :
    
    - Cliquez sur Gérer mes abonnements situé au bas d’un courriel d’abonnement.
        
        ![Lien pour gérer votre abonnement.](/tableau/current/fr-ca/server-linux/fr-ca/Img/subscribe_remove.png)
    - Connectez-vous à Tableau Server. En haut de la page, sélectionnez votre nom, puis sélectionnez Mon contenu.
        
        ![Menu Abonnement avec des options pour Mon contenu.](/tableau/current/fr-ca/server-linux/fr-ca/Img/subscribe_remove2.png)
2. Cliquez sur Abonnements.
3. Cochez la case en regard de la vue dont vous voulez vous désabonner, puis cliquez sur Actions, puis sur Se désabonner, ou sélectionnez l’option d’abonnement que vous souhaitez modifier.

## Reprendre ou supprimer des abonnements suspendus

Parfois, les abonnements échouent en raison d’un problème avec le classeur ou d’un problème de chargement de la vue. En cas d’échec d’un abonnement plus de cinq fois, vous recevrez une notification par courriel vous indiquant que votre abonnement a été suspendu. Si vous êtes le propriétaire de l’alerte ou un administrateur, vous pouvez reprendre un abonnement suspendu de plusieurs manières :

- Dans la zone Mon contenu des pages Web Tableau, une icône apparaît dans la colonne Dernière mise à jour pour indiquer que l’abonnement est suspendu. Sélectionnez ... \> Reprendre l’abonnement pour redémarrer.
- Dans l’onglet Abonnements du classeur concerné, une icône apparaît dans la colonne Dernière mise à jour pour indiquer que l’abonnement est suspendu. Sélectionnez ... \> Reprendre l’abonnement pour redémarrer.

Vous recevrez un courriel de notification lorsque l’abonnement est à nouveau opérationnel.

## Voir également

[Modifier les paramètres d’abonnement](https://help.tableau.com/current/pro/desktop/fr-ca/useracct.htm#change-subscription-settings) dans l’aide de Tableau Desktop et de la création Web.

[Administration au niveau des projets](https://help.tableau.com/current/online/fr-ca/projects.htm#project-admin "Le lien ouvre l’article dans un nouvel onglet de navigateur") dans l’aide de Tableau Cloud pour savoir quels rôles sur le site autorisent des fonctionnalités complètes de responsable de projet.