---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73a169cd22b4b7bdcfa4c646c1bf6c50c7e1e0a5a62bbac56b3188b4028b82ed
title: Désactiver une clé produit
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/license_deactivate.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d7a14c7693fb6494b2f891d76d5f1bb296b04ae81329678029f6f84bfe5b0a6
description: Deactivate a Tableau Server product key when needed.
---
[Passer au contenu principal](#main-content)

# Désactiver une clé produit

Dans certains cas, vous serez amené à désactiver une clé produit :

- Modification d’une configuration matérielle
- Modification des clés produit
- Déplacement d’une clé produit vers une nouvelle installation

## Avant de commencer

Vérifiez que vous êtes en train de supprimer la ou les clés produit appropriées. Vous pouvez afficher les détails de la licence en exécutant [tsm licenses list](https://help.tableau.com/v0.0/server-linux/fr-fr/cli_licenses_tsm.htm#TSMLicenseList) dans l’interface en ligne de commande.

1. Ouvrez TSM dans un navigateur :
    
    https://<tsm-computer-name>:8850
2. Cliquez sur **Configuration** puis sur Licences.
    
    ![Fenêtre Licences affichant une licence qui expire bientôt.](/tableau/next/fr-fr/server-linux/fr-fr/Img/license_deactivate.png)
3. Sélectionnez la clé produit que vous souhaitez désactiver, puis cliquez sur Désactiver la licence.
4. Une fois la clé désactivée, redémarrez Tableau Server.
    
    **Remarque :** si aucune autre clé de produit ne reste activée avant le redémarrage, Tableau Server ne redémarrera pas dans un état utilisable. Si cela se produit, vous ne pourrez pas utiliser Tableau Server tant que vous n’aurez pas activé une nouvelle clé produit dans TSM.

1. Ouvrez une invite de commande en tant qu’administrateur sur le nœud initial (le nœud sur lequel TSM est installé).
2. Exécutez les commandes suivantes :
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`