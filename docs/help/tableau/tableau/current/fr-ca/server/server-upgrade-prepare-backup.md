---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36992fd83be8cb5d2806924e169a306de39a412fd5314b817ebefbac670277ed
title: Mise à niveau du serveur - Sauvegarde de Tableau Server
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/server/server-upgrade-prepare-backup.md
canonical_url: https://help.tableau.com/current/server/fr-ca/server-upgrade-prepare-backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5dac1516a93fe74c43007471d0de6029f6b6dc191cd5d2e057dfdc948457324e
description: Back up Tableau Server before beginning an upgrade.
---
[Passer au contenu principal](#main-content)

# Mise à niveau du serveur - Sauvegarde de Tableau Server

Nous vous recommandons _fortement_ d’effectuer une sauvegarde de votre installation de Tableau Server avant de lancer le processus de mise à niveau. Une sauvegarde effectuée avant de commencer la mise à niveau fournit les données dont vous aurez besoin pour configurer une version test de l’environnement mis à niveau, et vous donne également la possibilité de récupérer si le processus de mise à niveau échoue. Les sauvegardes ne sont pas une étape d’inclusion lors des mises à niveau, sauf lorsque la mise à niveau inclut une mise à niveau de version mineure vers PostGRES, puis qu’une mise à niveau pg-only est créée pour un usage interne lors de la mise à niveau.

**Remarques :** 

- Nous vous recommandons de désactiver les abonnements et la programmation dans votre environnement de production immédiatement avant d’effectuer la sauvegarde, et de les réactiver une fois la sauvegarde terminée. Ceci permettra d’éviter que vos utilisateurs reçoivent des abonnements et des messages électroniques en double lors de la restauration de votre sauvegarde dans l’environnement de test.
- Une sauvegarde complète peut prendre un certain temps si vous disposez d’une installation importante ou d’un grand nombre d’extraits.
- Toute modification faite entre le moment de la sauvegarde et le moment de la mise à niveau est perdue si elle n’est pas incluse dans la sauvegarde.
- [Supprimer les fichiers superflus](https://help.tableau.com/current/server/fr-ca/maintenance_cleanup.htm).

Pour sauvegarder les données de configuration du serveur, utilisez la commande `tsm settings`.

Lorsque vous utilisez la commande `tsm maintenance backup`, la date actuelle est ajoutée au fichier de sauvegarde :

tsm maintenance backup -f <backup\_file> -d

Pour plus d’informations, consultez [tsm maintenance backup](https://help.tableau.com/current/server/fr-ca/cli_maintenance_tsm.htm#tsm).

Poursuivez avec [Mise à niveau du serveur - Télécharger le programme d’installation](https://help.tableau.com/current/server/fr-ca/server-upgrade-prepare-download-setup.htm).