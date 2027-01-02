---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c88f16842b3e8432ef47fa3dd9c5a32ba5c6328a9da99df08f90d33a5607a55
title: Mise à niveau du serveur - Sauvegarde de Tableau Server
collection: tableau
version: next
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/next/fr-ca/server/server-upgrade-prepare-backup.md
canonical_url: https://help.tableau.com/v0.0/server/fr-ca/server-upgrade-prepare-backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a1517d886fe6304052e715a8029daee39ee971358b978532e9794b38f15d082
description: Back up Tableau Server before beginning an upgrade.
---
[Passer au contenu principal](#main-content)

# Mise à niveau du serveur - Sauvegarde de Tableau Server

Nous vous recommandons _fortement_ d’effectuer une sauvegarde de votre installation de Tableau Server avant de lancer le processus de mise à niveau. Une sauvegarde effectuée avant de commencer la mise à niveau fournit les données dont vous aurez besoin pour configurer une version test de l’environnement mis à niveau, et vous donne également la possibilité de récupérer si le processus de mise à niveau échoue. Les sauvegardes ne sont pas une étape d’inclusion lors des mises à niveau, sauf lorsque la mise à niveau inclut une mise à niveau de version mineure vers PostGRES, puis qu’une mise à niveau pg-only est créée pour un usage interne lors de la mise à niveau.

**Remarques :** 

- Nous vous recommandons de désactiver les abonnements et la programmation dans votre environnement de production immédiatement avant d’effectuer la sauvegarde, et de les réactiver une fois la sauvegarde terminée. Ceci permettra d’éviter que vos utilisateurs reçoivent des abonnements et des messages électroniques en double lors de la restauration de votre sauvegarde dans l’environnement de test.
- Une sauvegarde complète peut prendre un certain temps si vous disposez d’une installation importante ou d’un grand nombre d’extraits.
- Toute modification faite entre le moment de la sauvegarde et le moment de la mise à niveau est perdue si elle n’est pas incluse dans la sauvegarde.
- [Supprimer les fichiers superflus](https://help.tableau.com/v0.0/server/fr-ca/maintenance_cleanup.htm).

Pour sauvegarder les données de configuration du serveur, utilisez la commande `tsm settings`.

Lorsque vous utilisez la commande `tsm maintenance backup`, la date actuelle est ajoutée au fichier de sauvegarde :

tsm maintenance backup -f <backup\_file> -d

Pour plus d’informations, consultez [tsm maintenance backup](https://help.tableau.com/v0.0/server/fr-ca/cli_maintenance_tsm.htm#tsm).

Poursuivez avec [Mise à niveau du serveur - Télécharger le programme d’installation](https://help.tableau.com/v0.0/server/fr-ca/server-upgrade-prepare-download-setup.htm).