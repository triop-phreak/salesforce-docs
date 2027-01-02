---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5b233ff008883603d5124cd7d1ab254e77be5fce03186003ff67e2398609bfa
title: Valider l’installation
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/v0.0/server-linux/fr-fr/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d48240ae5b1fef81ff1bfd514236a7d032b6bb5cf48fe2a556b1a74ba3b9e4ad
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[Passer au contenu principal](#main-content)

# Valider l’installation

Pour valider l’installation et l’exécution correctes de Tableau Server et vérifier les vues administratives, vous devez installer le pilote PostgreSQL.

## Conditions préalables

Avant de poursuivre avec les procédures décrites dans cette rubrique, vérifiez que les conditions préalables suivantes sont remplies comme décrit dans [Installer et configurer Tableau Server](https://help.tableau.com/v0.0/server-linux/fr-fr/install_config_top.htm) :

- [Installer et initialiser TSM](https://help.tableau.com/v0.0/server-linux/fr-fr/setup.htm)
- [Activer et enregistrer Tableau Server](https://help.tableau.com/v0.0/server-linux/fr-fr/activate.htm)
- [Configurer les paramètres du nœud initial](https://help.tableau.com/v0.0/server-linux/fr-fr/config_general.htm)
- [Ajouter un compte Administrateur](https://help.tableau.com/v0.0/server-linux/fr-fr/startup.htm)

## Installer le pilote PostgresSQL et valider l’installation

Pour valider l’installation :

1. Téléchargez les pilotes PostgreSQL depuis la [page de téléchargement des pilotes](https://www.tableau.com/fr-fr/support/drivers).
2. Copiez le fichier .jar sur ce dossier (vous devrez peut-être le créer manuellement) : `/opt/tableau/tableau_driver/jdbc`: .
3. Redémarrez TSM :
    
    `tsm restart`
4. Pour valider l’installation des pilotes, accédez à [Vues administratives](https://help.tableau.com/v0.0/server-linux/fr-fr/adminview.htm) dans Tableau Server.