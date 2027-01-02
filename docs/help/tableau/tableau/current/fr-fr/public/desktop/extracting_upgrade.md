---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c94613d37ce3bdb48799d5184e4cb3cb3e122e24b965c8636da468c3d4202296
title: À propos des mises à niveau d’extraits de .tde vers .hyper
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/public/desktop/extracting_upgrade.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-fr/extracting_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c0318e911933403d2d75c2553168df0e0c9b82bd6c16cdd6f44ea3f08a32bb3
description: Upgrade extracts from the legacy .tde format to the .hyper format.
---
[Passer au contenu principal](#main-content)

# Mise à niveau d’extraits vers le format .hyper

Dans la version 2018 de Tableau, nous avons introduit le format `.hyper` pour les extraits Tableau en remplacement de l’ancien `.tde`.Le format `.hyper` est le format standard utilisé par Tableau pour créer des extraits depuis 2018, et la grande majorité des extraits sont désormais des fichiers `.hyper`.Début 2023, Tableau a mis fin à la prise en charge du format `.tde` sur Tableau Cloud et Tableau Public.Pour plus d’informations sur cette obsolescence, consultez [ce billet de la Communauté Tableau](https://community.tableau.com/s/feed/0D54T00001BHiGwSAL).

## Interruption de la prise en charge des fichiers .tde

Depuis 2023, le format `.tde` pour les extraits Tableau est obsolète.Ce format a été remplacé par le format `.hyper` en 2018 mais a continué à être valide pour les fichiers téléchargés jusqu’en mars 2023.

- Ce changement a pris effet pour Tableau Cloud et Tableau Public à compter de mars 2023.
- À compter de la version 2023.1.0 de Tableau Server, le chargement de fichiers au format `.tde` est désactivé par défaut.
- 2024.2 est la dernière version de Tableau Desktop à prendre en charge tous les classeurs, sources de données ou favoris basés sur .tde.Les versions 2024.3 et ultérieures prennent uniquement en charge le format .hyper.

## Mise à niveau manuelle de votre extrait .tde à l’aide de Tableau Desktop

Si vous gérez les extraits localement, vous pouvez mettre à niveau manuellement votre extrait `.tde` vers un extrait `.hyper` en utilisant Tableau Desktop.

**Remarque** : cette fonctionnalité est uniquement disponible dans Tableau Desktop versions 2024.2 et antérieures.

1. Dans Tableau Desktop, ouvrez un classeur utilisant un extrait `.tde`.
2. Sélectionnez la source de données d’un extrait dans le menu Données puis sélectionnez Extrait > Mettre à niveau.
3. Sélectionnez Fichier \> Enregistrer pour enregistrer le classeur et terminer la mise à niveau de l’extrait.