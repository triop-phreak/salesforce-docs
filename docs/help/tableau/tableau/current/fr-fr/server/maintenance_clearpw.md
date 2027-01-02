---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3cb82c589c1b9191632ca14c57a2176577e4ead6881707887c981401f5f4bcf
title: Supprimer les mots de passe de connexion de données enregistrés
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/maintenance_clearpw.md
canonical_url: https://help.tableau.com/current/server/fr-fr/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0a67d3faf7c8c67466901048c2bd6ff6c248c3fcd3730b523b6fc14b1dce61e
description: Clear saved data connection passwords for all Tableau Server users.
---
[Passer au contenu principal](#main-content)

# Supprimer les mots de passe de connexion de données enregistrés

En tant qu’administrateur de serveur, si vous autorisez les utilisateurs à enregistrer les mots de passe des sources de données, les utilisateurs du serveur peuvent enregistrer les mots de passe des sources de données entre plusieurs visites et sur plusieurs navigateurs. Cette option ler permet d’éviter de saisir leurs informations d’identification chaque fois qu’ils se connectent à une source de données.

Vous pouvez réinitialiser les mots de passe des sources de données pour l’ensemble des utilisateurs de Tableau Server. Cette opération les oblige à se connecter aux sources de données la prochaine fois qu’ils consulteront une vue nécessitant une authentification vis-à-vis de la base de données. Les utilisateurs du serveur peuvent également supprimer leur mot de passe enregistré de manière individuelle dans la page [Préférences utilisateurs](https://help.tableau.com/current/pro/desktop/fr-fr/useracct.htm).

### Pour supprimer les mots de passe de connexion de données enregistrés pour tous les utilisateurs du serveur :

1. Dans un serveur monosite, cliquez sur Paramètres > Général. Dans le serveur multisite, cliquez sur Gérer tous les sites, puis cliquez sur Paramètres > Général.
    
    ![Onglet Général de la page des paramètres du site Tableau.](/tableau/current/fr-fr/server/fr-fr/Img/maintenance1a.png)
2. Sous Informations d’identification enregistrées, cliquez sur Supprimer toutes les informations d’identification.
    
    ![Paramètres des informations d’identification enregistrées avec mise en surbrillance du bouton permettant d’effacer toutes les informations d’identification enregistrées.](/tableau/current/fr-fr/server/fr-fr/Img/maintenance5.png)