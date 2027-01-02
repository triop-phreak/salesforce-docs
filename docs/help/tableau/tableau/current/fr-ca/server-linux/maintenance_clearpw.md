---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b3bcf901d75158129e44cb034c108af1403710c13b29a0817526cfb507d6bcf
title: Supprimer les mots de passe de connexion de données enregistrés
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/maintenance_clearpw.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 902b598ebc13e4e5139a5fe1cc046ab7e53404b524989c4bc590388d3244ddfc
description: Clear saved data connection passwords for all Tableau Server users.
---
[Passer au contenu principal](#main-content)

# Supprimer les mots de passe de connexion de données enregistrés

En tant qu’administrateur de serveur, si vous autorisez des utilisateurs à enregistrer les mots de passe des sources de données, les utilisateurs du serveur peuvent enregistrer les mots de passe des sources de données pour plusieurs visites et sur plusieurs navigateurs, pour éviter de saisir leurs informations d’identification chaque fois qu’ils se connectent à une source de données.

Vous pouvez réinitialiser les mots de passe des sources de données pour l’ensemble des utilisateurs de Tableau Server. Cette opération les oblige à se connecter aux sources de données la prochaine fois qu’ils consulteront une vue nécessitant une authentification vis-à-vis de la base de données. Les utilisateurs du serveur peuvent également supprimer leur mot de passe enregistré de manière individuelle dans la page [Préférences utilisateurs](https://help.tableau.com/current/pro/desktop/fr-ca/useracct.htm).

### Pour supprimer les mots de passe de connexion de données enregistrés pour tous les utilisateurs du serveur :

1. Dans un serveur monosite, cliquez sur Paramètres > Général. Dans le serveur multisite, cliquez sur Gérer tous les sites, puis cliquez sur Paramètres > Général.
    
    ![Onglet Général de la page des paramètres du site Tableau.](/tableau/current/fr-ca/server-linux/fr-ca/Img/maintenance1a.png)
2. Sous Informations d’identification enregistrées, cliquez sur Supprimer toutes les informations d’identification.
    
    ![Paramètres des identifiants enregistrés avec le bouton Effacer tous les identifiants enregistrés en surbrillance.](/tableau/current/fr-ca/server-linux/fr-ca/Img/maintenance5.png)