---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d7515300893f619c6b16f8dee1e9b44e933efc422fbba3ae5dd456abcfac8a7
title: Actualiser la date d’expiration et les attributs pour la clé produit
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/license_refresh.md
canonical_url: https://help.tableau.com/current/server/fr-ca/license_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1fca0982723ebb14b3815212a6d51b7a222d169b533b4e5b66f68b9bed796fb
description: Refresh the expiration date and attributes of a Tableau Server product key.
---
[Passer au contenu principal](#main-content)

# Actualiser la date d’expiration et les attributs pour la clé produit

Lorsque vous utilisez Server ATR et une licence par souscription actualisable (USL), vous n’avez pas besoin d’actualiser votre ou vos clé(s) produit lorsque vous achetez une nouvelle période d’abonnement, ou que vous ajoutez des rôles et/ou des fonctionnalités à votre déploiement. En effet, les clés produit USL peuvent être mises à jour pour tenir compte des modifications apportées à la capacité de votre licence Tableau Server, aux fonctionnalités et à la durée de votre abonnement au fil du temps. Server ATR actualise automatiquement la ou les clé(s) produit pour vous sous forme de processus en arrière-plan.

**Remarque :** si votre licence USL a été récemment activée parallèlement au renouvellement de votre abonnement, vous ne pouvez pas actualiser votre licence comme indiqué ici. Consultez plutôt le portail client Tableau pour obtenir la nouvelle clé produit compatible USL qui doit être activée dans votre déploiement; consultez la section [Activer et enregistrer Tableau Server](https://help.tableau.com/current/server/fr-ca/activate.htm). Vos clés produit d’origine n’ont pas été renouvelées et ne doivent plus être utilisées dans votre déploiement.

Si vous n’utilisez pas Server ATR, vous pouvez actualiser votre ou vos clés de produit manuellement. Si vous actualisez une clé produit par souscription (à durée limitée) avant la date d’expiration, la clé produit demeurera inchangée, mais la date d’expiration, elle, changera. Cela peut créer un décalage entre les clés produit énumérées dans le Portail client Tableau et celles énumérées dans la liste des clés produit Tableau Server TSM. La clé produit change lorsque la date d’expiration est atteinte ou peu de temps après. Si une clé produit par souscription (à durée limitée) n’est pas actualisée et a expiré, Tableau cesse de fonctionner et vous devez activer une nouvelle clé produit dans le portail client Tableau pour renouveler la licence de votre installation Tableau Server, que vous utilisiez Server ATR ou des méthodes d’activation manuelle.

D’autre part, si la clé produit est perpétuelle (héritage) et que sa maintenance a expiré, Tableau continuera de fonctionner mais vous n’aurez pas accès aux mises à jour tant que la maintenance ne sera pas renouvelée. Après avoir renouvelé la maintenance, si vous n’utilisez pas Server ATR, vous devez actualiser la clé produit existante pour mettre à jour sa date d’expiration de maintenance. La clé produit ne changera jamais. Pour plus d’informations sur les différents types de clés produit et les licences associées, consultez la [tsm licenses list](https://help.tableau.com/current/server/fr-ca/cli_licenses_tsm.htm#TSMLicenseList).

**Remarque :** cette rubrique explique comment actualiser la date d’expiration pour Tableau Server, Advanced Management et Gestion des données. Pour en savoir plus sur l’actualisation de la date de maintenance sur Tableau Desktop, consultez [Actualiser la clé produit](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_automate.htm#refresh-the-product-key-tableau-desktop-only) dans le guide de déploiement de Tableau Desktop et de Tableau Prep.

## Avant de commencer

Vérifiez la date d’expiration de votre (vos) licence(s). Vous pouvez consulter la date d’expiration en suivant la procédure de l’interface Web TSM ci-dessous, ou en exécutant [tsm licenses list](https://help.tableau.com/current/server/fr-ca/cli_licenses_tsm.htm#TSMLicenseList) dans l’interface en ligne de commande.

- Comparez la date avec la date affichée dans le [Portail client Tableau](http://customer.tableausoftware.com/fr-ca).
- Si le portail n’affiche pas la date que vous attendez, contactez le service [Réussite client](https://www.tableau.com/fr-ca/support/customer-success).
- Pour renouveler votre licence, visitez la page Web [Renouvellement de Tableau](https://www.tableau.com/fr-ca/support/renew).

Si la date TSM ne correspond pas à la date affichée dans le portail client Tableau et que l’opération d’actualisation suivante échoue, communiquez avec l’[Assistance Tableau](https://www.tableau.com/fr-ca/support).

**Remarque :** pour actualiser votre clé produit dans un environnement hors ligne, visitez le portail client Tableau afin d’obtenir l’identifiant d’activation hors ligne pour votre dernier renouvellement, puis activez-la. Pour plus d’informations sur l’activation hors ligne, consultez [Activer Tableau Server hors ligne](https://help.tableau.com/current/server/fr-ca/activate_off.htm). Activez toutes les clés produit avant de démarrer Tableau Server. Sinon, certains utilisateurs risqueraient de se retrouver sans licence.

1. Si l’ordinateur sur lequel vous exécutez Tableau Server a été configuré pour se connecter à Internet par un serveur proxy de transfert, suivez la procédure décrite dans la rubrique [Configurer les opérations de clé produit avec un proxy de transfert](https://help.tableau.com/current/server/fr-ca/activate_proxy.htm) avant de continuer.
2. Ouvrez TSM dans un navigateur :
    
    https://<tsm-computer-name>:8850
3. Cliquez sur **Configuration** et Licences et cliquez sur Actualiser tout :
    
    ![Page d’octroi de licence avec le bouton Actualiser tout en surbrillance.](/tableau/current/fr-ca/server/fr-ca/Img/licensing-refresh.png)

1. Ouvrez une invite de commande en tant qu’administrateur sur le nœud initial (le nœud sur lequel TSM est installé).
2. Exécutez la commande suivante :
    
    `tsm licenses refresh`