---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 815fb34e30b9c91384fe10b7c6b2ddfac4fe738b8b88c8fcc4500d6e1214f729
title: Supprimer les mots de passe de connexion de données enregistrés
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server/maintenance_clearpw.md
canonical_url: https://help.tableau.com/v0.0/server/fr-fr/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26d660d1f15e59bfdd7844ee275a2ba8dda79ea79bf6cfb174596896d85479d8
description: Clear saved data connection passwords for all Tableau Server users.
---
[Passer au contenu principal](#main-content)

# Supprimer les mots de passe de connexion de données enregistrés

En tant qu’administrateur de serveur, si vous autorisez les utilisateurs à enregistrer les mots de passe des sources de données, les utilisateurs du serveur peuvent enregistrer les mots de passe des sources de données entre plusieurs visites et sur plusieurs navigateurs. Cette option ler permet d’éviter de saisir leurs informations d’identification chaque fois qu’ils se connectent à une source de données.

Vous pouvez réinitialiser les mots de passe des sources de données pour l’ensemble des utilisateurs de Tableau Server. Cette opération les oblige à se connecter aux sources de données la prochaine fois qu’ils consulteront une vue nécessitant une authentification vis-à-vis de la base de données. Les utilisateurs du serveur peuvent également supprimer leur mot de passe enregistré de manière individuelle dans la page [Préférences utilisateurs](https://help.tableau.com/current/pro/desktop/fr-fr/useracct.htm).

### Pour supprimer les mots de passe de connexion de données enregistrés pour tous les utilisateurs du serveur :

1. Dans un serveur monosite, cliquez sur Paramètres > Général. Dans le serveur multisite, cliquez sur Gérer tous les sites, puis cliquez sur Paramètres > Général.
    
    ![Onglet Général de la page des paramètres du site Tableau.](/tableau/next/fr-fr/server/fr-fr/Img/maintenance1a.png)
2. Sous Informations d’identification enregistrées, cliquez sur Supprimer toutes les informations d’identification.
    
    ![Paramètres des informations d’identification enregistrées avec mise en surbrillance du bouton permettant d’effacer toutes les informations d’identification enregistrées.](/tableau/next/fr-fr/server/fr-fr/Img/maintenance5.png)