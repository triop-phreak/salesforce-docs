---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4642c4a7425685e3ee39eebefc3e1acddaa2cf7e1e4bdc7e02d23df3b0199e5
title: Valider l’installation
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/current/server-linux/fr-ca/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e7426169c71a537300e911205ae9a52cd8a41a65d4019b094db96a6ce1d6fca
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[Passer au contenu principal](#main-content)

# Valider l’installation

Pour valider l’installation et l’exécution correctes de Tableau Server et vérifier les vues administratives, vous devez installer le pilote PostgreSQL.

## Conditions préalables

Avant de poursuivre avec les procédures décrites dans cette rubrique, vérifiez que les conditions préalables suivantes sont remplies comme décrit dans [Installer et configurer Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/install_config_top.htm)

- [Installer et initialiser TSM](https://help.tableau.com/current/server-linux/fr-ca/setup.htm)
- [Activer et enregistrer Tableau Server](https://help.tableau.com/current/server-linux/fr-ca/activate.htm)
- [Configurer les paramètres du nœud initial](https://help.tableau.com/current/server-linux/fr-ca/config_general.htm)
- [Ajouter un compte Administrateur](https://help.tableau.com/current/server-linux/fr-ca/startup.htm)

## Installer le pilote PostgresSQL et valider l’installation

Pour valider l’installation :

1. Téléchargez les pilotes PostgreSQL depuis la [page de téléchargement des pilotes](https://www.tableau.com/fr-ca/support/drivers).
2. Copiez le fichier .jar sur ce dossier (vous devrez peut-être le créer manuellement) : `/opt/tableau/tableau_driver/jdbc` : .
3. Redémarrez TSM :
    
    `tsm restart`
4. Pour valider l’installation des pilotes, accédez à [Vues administratives](https://help.tableau.com/current/server-linux/fr-ca/adminview.htm) dans Tableau Server.