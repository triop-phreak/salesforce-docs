---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 933531d2312b842dd7ca1552366cdbab773b52f529f41a56f92d18910c650557
title: Supprimer les mots de passe de connexion de données enregistrés
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/maintenance_clearpw.md
canonical_url: https://help.tableau.com/current/server/fr-ca/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 477dda0420f63b2699f6ab70e7cb53813a004548ced217d3bc1d85f2245e7520
description: Clear saved data connection passwords for all Tableau Server users.
---
[Passer au contenu principal](#main-content)

# Supprimer les mots de passe de connexion de données enregistrés

En tant qu’administrateur de serveur, si vous autorisez des utilisateurs à enregistrer les mots de passe des sources de données, les utilisateurs du serveur peuvent enregistrer les mots de passe des sources de données pour plusieurs visites et sur plusieurs navigateurs, pour éviter de saisir leurs informations d’identification chaque fois qu’ils se connectent à une source de données.

Vous pouvez réinitialiser les mots de passe des sources de données pour l’ensemble des utilisateurs de Tableau Server. Cette opération les oblige à se connecter aux sources de données la prochaine fois qu’ils consulteront une vue nécessitant une authentification vis-à-vis de la base de données. Les utilisateurs du serveur peuvent également supprimer leur mot de passe enregistré de manière individuelle dans la page [Préférences utilisateurs](https://help.tableau.com/current/pro/desktop/fr-ca/useracct.htm).

### Pour supprimer les mots de passe de connexion de données enregistrés pour tous les utilisateurs du serveur :

1. Dans un serveur monosite, cliquez sur Paramètres > Général. Dans le serveur multisite, cliquez sur Gérer tous les sites, puis cliquez sur Paramètres > Général.
    
    ![Onglet Général de la page des paramètres du site Tableau.](/tableau/current/fr-ca/server/fr-ca/Img/maintenance1a.png)
2. Sous Informations d’identification enregistrées, cliquez sur Supprimer toutes les informations d’identification.
    
    ![Paramètres des identifiants enregistrés avec le bouton Effacer tous les identifiants enregistrés en surbrillance.](/tableau/current/fr-ca/server/fr-ca/Img/maintenance5.png)