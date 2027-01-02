---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a6e314de2f574286803d30ee5a7248ebf2451c131ed3525204b4628abf557b14
title: Supprimer les mots de passe de connexion de données enregistrés
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/maintenance_clearpw.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dbc52140d06c433ccc25fbb6bd35035d642060d6f2ce9ef9bd3fcc5b537f14b4
description: Clear saved data connection passwords for all Tableau Server users.
---
[Passer au contenu principal](#main-content)

# Supprimer les mots de passe de connexion de données enregistrés

En tant qu’administrateur de serveur, si vous autorisez des utilisateurs à enregistrer les mots de passe des sources de données, les utilisateurs du serveur peuvent enregistrer les mots de passe des sources de données pour plusieurs visites et sur plusieurs navigateurs, pour éviter de saisir leurs informations d’identification chaque fois qu’ils se connectent à une source de données.

Vous pouvez réinitialiser les mots de passe des sources de données pour l’ensemble des utilisateurs de Tableau Server. Cette opération les oblige à se connecter aux sources de données la prochaine fois qu’ils consulteront une vue nécessitant une authentification vis-à-vis de la base de données. Les utilisateurs du serveur peuvent également supprimer leur mot de passe enregistré de manière individuelle dans la page [Préférences utilisateurs](https://help.tableau.com/current/pro/desktop/fr-ca/useracct.htm).

### Pour supprimer les mots de passe de connexion de données enregistrés pour tous les utilisateurs du serveur :

1. Dans un serveur monosite, cliquez sur Paramètres > Général. Dans le serveur multisite, cliquez sur Gérer tous les sites, puis cliquez sur Paramètres > Général.
    
    ![Onglet Général de la page des paramètres du site Tableau.](/tableau/next/fr-ca/server/fr-ca/Img/maintenance1a.png)
2. Sous Informations d’identification enregistrées, cliquez sur Supprimer toutes les informations d’identification.
    
    ![Paramètres des identifiants enregistrés avec le bouton Effacer tous les identifiants enregistrés en surbrillance.](/tableau/next/fr-ca/server/fr-ca/Img/maintenance5.png)