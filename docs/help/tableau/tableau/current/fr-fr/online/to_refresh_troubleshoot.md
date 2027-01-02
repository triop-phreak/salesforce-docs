---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8fdb39945e51ecc24fd0afcb4c2319571fff3ed9f662f2ece64408d8d29afc10
title: Résoudre les problèmes liés à l’actualisation - Tableau Cloud
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/online/to_refresh_troubleshoot.md
canonical_url: https://help.tableau.com/current/online/fr-fr/to_refresh_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8138a3a47f6344e1667d8fc3e242cfab52329127164f13d8853acdfed0db90e
description: Troubleshoot extract refresh failures on Tableau Cloud.
---
[Passer au contenu principal](#main-content)

# Résoudre les problèmes liés à l’actualisation

Lorsque Tableau Cloud ne peut pas mener à bien une actualisation programmée, une alerte s’affiche pour signaler l’échec de l’actualisation. En cas d’échecs de l’actualisation programmée cinq fois d’affilée, Tableau Cloud suspend l’actualisation. Si une actualisation est suspendue, Tableau Cloud ne tente pas de l’exécuter à nouveau avant que vous n’ayez pris une mesure corrective pour résoudre la cause de l’échec.

Pour afficher une alerte décrivant la raison de l’échec de l’actualisation, sélectionnez l’icône de notification (![Une icône Nouvelle notification.](/tableau/current/fr-fr/online/fr-fr/Img/notification_indicator.png)) en haut à droite de la fenêtre du navigateur.

### Corriger les erreurs et reprendre les actualisations suspendues

Pour résoudre les problèmes d’actualisation, vous pouvez prendre d’une des mesures suivantes, selon la cause indiquée dans l’alerte :

- **Erreurs liées à la validation des jetons d’accès ou aux informations d’identification**
    
    Pour corriger ces problèmes, cliquez sur le lien Détails de la connexion dans l’alerte pour accéder à l’onglet Connexion dans le volet Source de données pour celle dont la planification a échoué. Dans l’onglet Connexions, cochez la case à côté de la connexion de données, et cliquez sur Modifier la connexion afin de pouvoir mettre à jour un nom d’utilisateur ou un mot de passe, ou sélectionner un jeton d’accès différent. Après avoir mis à jour les informations de connexion, Tableau Cloud redémarre la programmation d’actualisation.
    
    ![Modifier la connexion pour un extrait de données.](/tableau/current/fr-fr/online/fr-fr/Img/refresh_troubleshoot_connectionstab.png)
    
    Si vous avez intégré initialement les informations d’identification ou d’autres informations de connexion lors de la publication du classeur ou de la source de données depuis Tableau Desktop, vous pouvez également republier le classeur ou la source de données. Dans le cadre du processus de publication, vous pouvez choisir de définir un nouveau programmation d’actualisation. Sinon, Tableau Cloud redémarre la programmation existante.
- **Erreurs indiquant que la base de données n’est pas accessible**
    
    Vérifiez que la base de données sous-jacente est en ligne et que vous pouvez vous connecter pour accéder à ses données. Vous pouvez utiliser le lien Réessayer dans l’alerte pour redémarrer le programmation d’actualisation.
- **Erreurs liées à Tableau Bridge**
    
    Pour résoudre les erreurs liées à Bridge, consultez [Résoudre les problèmes de réseau privé](https://help.tableau.com/current/online/fr-fr/to_bridge_troubleshoot.htm).
- **Erreurs liées à Tableau Prep**
    
    Pour résoudre les erreurs liées à Tableau Prep, consultez [Surveiller l’intégrité des flux](https://help.tableau.com/current/online/fr-fr/prep_conductor_monitor_flow.htm).