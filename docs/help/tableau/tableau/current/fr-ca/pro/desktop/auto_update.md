---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4cb109380043b28ff0c37eb79fea15ec504c1c321d4b89d359fe971c6d72a57
title: Activation et désactivation des mises à jour de produits
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/auto_update.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/auto_update.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1782864c65906cd71c6d67bfb5bf31e2e2549e6f51ecf07fffb620fda6eb4ac2
description: Turn Tableau Desktop product updates off or on, or control maintenance updates as an administrator.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Activation et désactivation des mises à jour de produits

Pour être sûr que vous disposiez toujours des fonctionnalités, résolutions de sécurité et problèmes corrigés les plus récents, Tableau Desktop inclut une fonction de mise à jour de produits. Lorsque vous démarrez Tableau Desktop, les mises à jour de produits vous invitent à télécharger une version de maintenance mise à jour de Tableau Desktop, s’il en existe une. La mise à jour est téléchargée immédiatement puis installée lorsque vous quittez Tableau.

Vous pouvez également choisir de reporter ou d’ignorer la mise à jour. Dans ce cas, vous pouvez toujours rechercher les mises à jour de produits à tout moment en sélectionnant Aide > Rechercher les mises à jour de produits.

Pour plus d’informations sur l’activation ou la désactivation des mises à jour de produits, consultez l’article [Contrôler les mises à jour de produits](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_product_updates_admin.htm) dans le guide de déploiement de Tableau Desktop et de Tableau Prep.

Notez les points suivants :

- Les programmes d’installation des mises à jour de produits sont téléchargés sur le dossier Downloads/TableauAutoUpdate. Si le dossier Downloads n’existe pas, les programmes d’installation sont téléchargés dans le dossier TEMP/TableauAutoUpdate.
- Les mises à jour ne sont pas téléchargées ni installées sur votre ordinateur si le contrat de maintenance de votre produit a expiré. Pour plus d’informations, consultez la section [Renouvellement de vos licences avec Tableau](https://www.tableau.com/fr-ca/support/product-renewal-faqs).
- Il se peut que vous ne soyez pas invité à effectuer des mises à jour de produits. Ce cas de figure peut se produire pour plusieurs raisons. Pour plus d’informations, consultez la section **Résoudre les problèmes liés aux mises à jour de maintenance** dans l’article [Résoudre les problèmes d’installation de Tableau Desktop](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_troubleshoot.htm) dans le Guide de déploiement de Tableau Desktop et de Tableau Prep.

## Désactiver les mises à jour de produits

Les mises à jour de produits sont activées par défaut. Vous pouvez désactiver les mises à jour de produits depuis le menu Aide, ou sur Windows, en exécutant le programme d’installation.

### Utilisation du menu Aide

Sélectionnez Aide > Paramètres et performances > Activer les mises à jour automatiques de produits et décochez la case.

### Exécuter le programme d’installation (Windows uniquement)

Pour désactiver les mises à jour de produits sur Windows, exécutez le programme d’installation de Tableau Desktop, puis cliquez sur Personnaliser. Dans la boîte de dialogue Personnaliser :

1. Décochez la case Rechercher les mises à jour de produits Tableau.
2. Cliquez sur Installer.

Pour réactiver les mises à jour de produits, exécutez le programme d’installation, puis cliquez sur Personnaliser et cochez la case.

## Ce sont les administrateurs qui contrôlent les mises à jour de produits.

En tant qu’administrateur, vous pouvez activer ou désactiver les mises à jour de produits pour vos utilisateurs. Vous pouvez également déterminer la version Tableau Desktop vers laquelle les utilisateurs effectueront la mise à jour. Plutôt que les utilisateurs mettent à jour vers la version de leur choix (ou choisissent de ne pas mettre à jour), vous pouvez faire en sorte que vos utilisateurs mettent à jour à la version que vous choisissez. Pour plus d’informations, consultez l’article [Contrôler les mises à jour de produits](https://help.tableau.com/current/desktopdeploy/fr-ca/desktop_deploy_product_updates_admin.htm) dans le Guide de déploiement de Tableau Desktop et Tableau Prep.