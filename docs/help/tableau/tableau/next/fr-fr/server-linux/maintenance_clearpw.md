---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0ef0f2790563f253d33124eaad8c8f8432680ef5307336bd97da61505b39c45
title: Supprimer les mots de passe de connexion de données enregistrés
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/maintenance_clearpw.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7238821b840d292b7356494bf1b91d2387a82cd84ac5f2be305c3815e7805e0e
description: Clear saved data connection passwords for all Tableau Server users.
---
[Passer au contenu principal](#main-content)

# Supprimer les mots de passe de connexion de données enregistrés

En tant qu’administrateur de serveur, si vous autorisez les utilisateurs à enregistrer les mots de passe des sources de données, les utilisateurs du serveur peuvent enregistrer les mots de passe des sources de données entre plusieurs visites et sur plusieurs navigateurs. Cette option ler permet d’éviter de saisir leurs informations d’identification chaque fois qu’ils se connectent à une source de données.

Vous pouvez réinitialiser les mots de passe des sources de données pour l’ensemble des utilisateurs de Tableau Server. Cette opération les oblige à se connecter aux sources de données la prochaine fois qu’ils consulteront une vue nécessitant une authentification vis-à-vis de la base de données. Les utilisateurs du serveur peuvent également supprimer leur mot de passe enregistré de manière individuelle dans la page [Préférences utilisateurs](https://help.tableau.com/current/pro/desktop/fr-fr/useracct.htm).

### Pour supprimer les mots de passe de connexion de données enregistrés pour tous les utilisateurs du serveur :

1. Dans un serveur monosite, cliquez sur Paramètres > Général. Dans le serveur multisite, cliquez sur Gérer tous les sites, puis cliquez sur Paramètres > Général.
    
    ![Onglet Général de la page des paramètres du site Tableau.](/tableau/next/fr-fr/server-linux/fr-fr/Img/maintenance1a.png)
2. Sous Informations d’identification enregistrées, cliquez sur Supprimer toutes les informations d’identification.
    
    ![Paramètres des informations d’identification enregistrées avec mise en surbrillance du bouton permettant d’effacer toutes les informations d’identification enregistrées.](/tableau/next/fr-fr/server-linux/fr-fr/Img/maintenance5.png)