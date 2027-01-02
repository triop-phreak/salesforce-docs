---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd18ece4d931e93206618d771e02acdccc527614f7032f893f91e2b423d26217
title: Désactiver une clé produit
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/license_deactivate.md
canonical_url: https://help.tableau.com/current/server/fr-fr/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2aebc9a118dfc86fef5b907232395d510d56982f64a2287ef2d6e675e3b14ac3
description: Deactivate a Tableau Server product key when needed.
---
[Passer au contenu principal](#main-content)

# Désactiver une clé produit

Dans certains cas, vous serez amené à désactiver une clé produit :

- Modification d’une configuration matérielle
- Modification des clés produit
- Déplacement d’une clé produit vers une nouvelle installation

## Avant de commencer

Vérifiez que vous êtes en train de supprimer la ou les clés produit appropriées. Vous pouvez afficher les détails de la licence en exécutant [tsm licenses list](https://help.tableau.com/current/server/fr-fr/cli_licenses_tsm.htm#TSMLicenseList) dans l’interface en ligne de commande.

1. Si l’ordinateur sur lequel vous exécutez Tableau Server a été configuré pour se connecter à Internet via un proxy de transfert, suivez la procédure décrite dans la rubrique [Configurer les opérations de clé produit avec un proxy de transfert](https://help.tableau.com/current/server/fr-fr/activate_proxy.htm) avant de continuer.
2. Ouvrez TSM dans un navigateur :
    
    https://<tsm-computer-name>:8850
3. Cliquez sur **Configuration** puis sur Licences.
    
    ![Fenêtre Licences affichant une licence qui expire bientôt.](/tableau/current/fr-fr/server/fr-fr/Img/license_deactivate.png)
4. Sélectionnez la clé produit que vous souhaitez désactiver, puis cliquez sur Désactiver la licence.
5. Une fois la clé désactivée, redémarrez Tableau Server.
    
    **Remarque :** si aucune autre clé de produit ne reste activée avant le redémarrage, Tableau Server ne redémarrera pas dans un état utilisable. Si cela se produit, vous ne pourrez pas utiliser Tableau Server tant que vous n’aurez pas activé une nouvelle clé produit dans TSM.

1. Ouvrez une invite de commande en tant qu’administrateur sur le nœud initial (le nœud sur lequel TSM est installé).
2. Exécutez les commandes suivantes :
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`