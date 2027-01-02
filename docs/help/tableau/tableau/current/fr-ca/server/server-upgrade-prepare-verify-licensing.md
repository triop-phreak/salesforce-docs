---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d7d2d923371a0af4b05aa450de619badbe5c196a7460e451220976415db7762
title: Mise à niveau du serveur - Vérifier l’état des licences
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/server-upgrade-prepare-verify-licensing.md
canonical_url: https://help.tableau.com/current/server/fr-ca/server-upgrade-prepare-verify-licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee52f72ff7a3fe7493f14c93df9c918d8e395d7758ebbdad5391c8782cc823c6
description: Verify licensing status and product keys before a Tableau Server upgrade.
---
[Passer au contenu principal](#main-content)

# Mise à niveau du serveur - Vérifier l’état des licences

Avant de mettre à niveau Tableau Server, examinez les clés produit actuellement installées et comparez-les aux dates des clés produit, d’expiration de la maintenance et de fin d’expiration des licences répertoriées dans le Portail client Tableau.

Il est important que toutes les dates d’expiration et de fin associées aux clés produit soient à jour avant la mise à niveau.

**Étape 1 : Consultez les données d’expiration des licence**s.

Exécutez la commande suivante pour afficher toutes les licences installées sur votre installation Tableau Server :

tsm licenses list

La commande [tsm licenses list](https://help.tableau.com/current/server/fr-ca/cli_licenses_tsm.htm#TSMLicenseList) renvoie toutes les licences, chacune avec un certain nombre de champs. Pour la mise à niveau, vous devez prendre note de deux champs :

- Pour chaque licence d’abonnement, notez la date dans le champ LIC EXP. LIC EXP affiche la date d’expiration de la licence et la date à laquelle Tableau Server cessera de fonctionner.
- Pour chaque ancienne clé perpétuelle, notez le champ MAINT EXP. MAINT EXP affiche la date d’expiration du contrat de maintenance pour le déploiement de Tableau Server.

Étape 2 : Comparez les dates d’expiration de licence depuis TSM à vos licences dans le [Portail client Tableau](http://customer.tableausoftware.com/fr-ca).

**Étape 3 : Si nécessaire, mettez à jour les licences**.

Si votre date de maintenance TSM n’est pas actuelle ou si la date d’expiration est proche ou diffère de la date indiquée dans le Portail client Tableau, actualisez la licence.

Pour actualiser la licence :

1. Si l’ordinateur sur lequel vous exécutez Tableau Server a été configuré pour se connecter à Internet par un serveur proxy de transfert, suivez la procédure décrite dans la rubrique [Configurer les opérations de clé produit avec un proxy de transfert](https://help.tableau.com/current/server/fr-ca/activate_proxy.htm) avant de continuer.
2. Ouvrez TSM dans un navigateur :
    
    http://<tsm-computer-name> :8850
3. Cliquez sur **Configuration** et Licences et cliquez sur Actualiser tout :
    
    ![Page de configuration des licences qui affiche une liste de licences Tableau Server et leur date d’expiration.](/tableau/current/fr-ca/server/fr-ca/Img/licensing.png)

Si cette opération ne met pas à jour la date de fin de maintenance ou d’expiration, mais que le Portail client Tableau affiche des dates de fin plus actuelles, veuillez communiquer avec l’[assistance technique Tableau](http://www.tableau.com/fr-ca/support/request).

La réactivation de la clé produit fait partie intégrante de la procédure de mise à niveau.

Poursuivez avec [Mise à niveau du serveur - Vérifier les comptes](https://help.tableau.com/current/server/fr-ca/server-upgrade-prepare-verify-accounts.htm).