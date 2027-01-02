---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d1345c1b37f767ee2c30f6e46b67a2214f0d995b951bfcd08718a6b274a563f
title: Mise à niveau du serveur - Vérifier l’état des licences
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/server-upgrade-prepare-verify-licensing.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/server-upgrade-prepare-verify-licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d55dda5df11a2cc43bc609fb39f8d9a4882662cb05d0d4559e81769910b5e8f
description: Verify licensing status and product keys before a Tableau Server upgrade.
---
[Passer au contenu principal](#main-content)

# Mise à niveau du serveur - Vérifier l’état des licences

Avant de mettre à niveau Tableau Server, examinez les clés produit actuellement installées et comparez-les aux dates des clés produit, à d’expiration de la maintenance et de fin d’expiration des licences répertoriées dans le Portail client Tableau.

Il est important que toutes les dates d’expiration et de fin associées aux clés produit soient à jour avant la mise à niveau.

**Étape 1 : Consultez les informations d’expiration des licence**s.

Exécutez la commande suivante pour afficher toutes les licences installées sur votre installation Tableau Server :

tsm licenses list

La commande [tsm licenses list](https://help.tableau.com/v0.0/server/fr-fr/cli_licenses_tsm.htm#TSMLicenseList) renvoie toutes les licences, chacune avec un certain nombre de champs. Pour la mise à niveau, vous devez prendre note de deux champs :

- Pour chaque licence d’abonnement, notez la date dans le champ LIC EXP. LIC EXP affiche la date d’expiration de la licence et la date à laquelle Tableau Server cessera de fonctionner.
- Pour chaque ancienne clé perpétuelle, notez le champ MAINT EXP. MAINT EXP affiche la date d’expiration du contrat de maintenance pour le déploiement de Tableau Server.

Étape 2 : Comparez les dates d’expiration de licence depuis TSM à vos licences dans le [Portail client Tableau](http://customer.tableausoftware.com/).

**Étape 3 : Si nécessaire, mettez à jour les licences**.

Si votre date de maintenance TSM n’est pas actuelle ou si la date d’expiration est proche ou diffère de la date indiquée dans le Portail client Tableau, actualisez la licence.

Pour actualiser la licence :

1. Si l’ordinateur sur lequel vous exécutez Tableau Server a été configuré pour se connecter à Internet via un proxy de transfert, suivez la procédure décrite dans la rubrique [Configurer les opérations de clé produit avec un proxy de transfert](https://help.tableau.com/v0.0/server/fr-fr/activate_proxy.htm) avant de continuer.
2. Ouvrez TSM dans un navigateur :
    
    http://<tsm-computer-name>:8850
3. Cliquez sur **Configuration** et Licences et cliquez sur Actualiser tout :
    
    ![Page de configuration des licences qui affiche une liste des licences Tableau Server et leur date d’expiration.](/tableau/next/fr-fr/server/fr-fr/Img/licensing.png)

Si cette opération ne met pas à jour la date de fin de maintenance ou d’expiration, mais que le Portail client Tableau affiche des dates de fin plus actuelles, veuillez contacter l’[assistance technique Tableau](http://www.tableau.com/fr-fr/support/request).

La réactivation de la clé produit fait partie intégrante de la procédure de mise à niveau.

Poursuivez avec [Mise à niveau du serveur - Vérifier les comptes](https://help.tableau.com/v0.0/server/fr-fr/server-upgrade-prepare-verify-accounts.htm).