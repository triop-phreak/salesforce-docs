---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7bd60fa3591720c907b0a272518272e052b885aa974bc25c9a0a5204ba5e090
title: Activer le compte Exécuter en tant que service pour qu’il fasse office de système d’exploitation
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/runas_os.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54973cd770721ff0a2ebac15f0be4114064be1bb0818735950db4647464a4647
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[Passer au contenu principal](#main-content)

# Activer le compte Exécuter en tant que service pour qu’il fasse office de système d’exploitation

Pour utiliser la délégation Kerberos avec Tableau Server, vous devez configurer votre compte Exécuter en tant que service pour qu’il joue le rôle de système d’exploitation sur chaque nœud Tableau Server.

1. Sur l’ordinateur sur lequel Tableau Server est exécuté, sélectionnez Démarrer > Panneau de configuration > Outils d’administration > Stratégie de sécurité locale.
2. Dans la fenêtre Paramètres de sécurité locaux, ouvrez Stratégies locales, cliquez sur Attribution des droits utilisateur, cliquez avec le bouton droit de la souris sur Agir en tant que partie du système d’exploitation et sélectionnez Propriétés.
    
    ![Le volet Stratégie de sécurité locale affiche les paramètres Attribution des droits utilisateur, ainsi que le paramètre « Agir en tant que partie du système d’exploitation » en surbrillance.](/tableau/next/fr-ca/server/fr-ca/Img/runas_os.png)
3. Dans la fenêtre Propriétés de Agir en tant que partie du système d’exploitation, cliquez sur Ajouter un utilisateur ou un groupe.
4. Entrez `<domain>\<username>` pour le compte Exécuter en tant que service Tableau Server (par exemple : `MYCOMPANY\tableau_server`), puis cliquez sur Vérifier les noms.
5. Une fois correctement résolu, le compte est souligné. Cliquez sur OK.
6. Cliquez sur OK pour fermer les fenêtres Stratégie de sécurité locale.