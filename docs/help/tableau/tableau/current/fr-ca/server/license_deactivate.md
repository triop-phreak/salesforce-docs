---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c37bd47240cb0bb15459db7c3edf828644e8ff7eaa1341987ae6faf9646f39f7
title: Désactiver une clé produit
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/license_deactivate.md
canonical_url: https://help.tableau.com/current/server/fr-ca/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40e6e98a7da49b7c139d65d3f73919eaafa90afb406fd6ad7b7060ef6c05db25
description: Deactivate a Tableau Server product key when needed.
---
[Passer au contenu principal](#main-content)

# Désactiver une clé produit

Dans certains cas, vous serez amené à désactiver une clé produit :

- Modification d’une configuration matérielle
- Modification des clés produit
- Déplacement d’une clé produit vers une nouvelle installation

## Avant de commencer

Vérifiez que vous êtes en train de supprimer la ou les clés produit appropriées. Vous pouvez afficher les détails de la licence en exécutant [tsm licenses list](https://help.tableau.com/current/server/fr-ca/cli_licenses_tsm.htm#TSMLicenseList) dans l’interface en ligne de commande.

1. Si l’ordinateur sur lequel vous exécutez Tableau Server a été configuré pour se connecter à Internet par un serveur proxy de transfert, suivez la procédure décrite dans la rubrique [Configurer les opérations de clé produit avec un proxy de transfert](https://help.tableau.com/current/server/fr-ca/activate_proxy.htm) avant de continuer.
2. Ouvrez TSM dans un navigateur :
    
    https://<tsm-computer-name>:8850
3. Cliquez sur **Configuration** puis sur Octroi de licences.
    
    ![Fenêtre d’octroi de licence affichant une licence qui expire bientôt.](/tableau/current/fr-ca/server/fr-ca/Img/license_deactivate.png)
4. Sélectionnez la clé produit que vous souhaitez désactiver, puis cliquez sur Désactiver la licence.
5. Une fois la clé désactivée, redémarrez Tableau Server.
    
    **Remarque :** Si aucune autre clé produit n’est activée avant le redémarrage, Tableau Server ne redémarre pas dans un état utilisable. Dans ce cas, vous ne pourrez pas utiliser Tableau Server tant que vous n’aurez pas activé une nouvelle clé produit dans TSM.

1. Ouvrez une invite de commande en tant qu’administrateur sur le nœud initial (le nœud sur lequel TSM est installé).
2. Exécutez les commandes suivantes :
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`