---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1d2ba3465214d042ff4b71a0dfa99301d8b2db4d14b391c7f6f73b980dd1c0b
title: Mise à niveau du serveur - Vérifier les comptes
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server/fr-fr/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce79e7ffac27a31eb9288af5d21b5a4721fe82ab1687471ed11e87521dfe9bc0
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[Passer au contenu principal](#main-content)

# Mise à niveau du serveur - Vérifier les comptes

Avant de mettre à niveau Tableau Server, vérifiez que vous avez des mots de passe pour deux comptes :

- Un compte appartenant au groupe des administrateurs locaux : le compte que vous utilisez pour installer Tableau Server doit appartenir au groupe des administrateurs locaux.
- Exécuter en tant que compte de service : si votre entreprise utilise Active Directory comme magasin d’identités et/ou si vous avez configuré Tableau Server pour vous connecter aux sources de données dans Active Directory, les meilleures pratiques consistent à avoir à portée de main les informations d’identification du compte Exécuter en tant que service lorsque vous exécutez la mise à niveau.

Le programme d’installation de Tableau Server ne modifie pas les autorisations de répertoire existantes pendant le processus de mise à niveau. Il est toutefois préférable de vérifier toutes les configurations d’autorisation autres que par défaut avant d’exécuter le programme d’installation :

- Si vous avez installé Tableau Server sur un lecteur non par défaut (le lecteur par défaut est généralement `C:\Program Files`), vérifiez que les autorisations pour le compte Exécuter en tant que service sont conformes aux autorisations requises spécifiées dans [Installation dans un emplacement autre que par défaut](https://help.tableau.com/current/server/fr-fr/runas_confirm_read_ex.htm#Installi).
- En outre, si vous disposez d’autorisations étendues sur l’ordinateur exécutant Tableau Server, vérifiez que ces autorisations sont conformes aux autorisations de répertoires requises spécifiées dans [Comptes et autorisations Windows](https://help.tableau.com/current/server/fr-fr/security_windows_accounts_perms.htm).

Poursuivez avec la section [Mise à niveau du serveur - Sauvegarde de Tableau Server](https://help.tableau.com/current/server/fr-fr/server-upgrade-prepare-backup.htm).