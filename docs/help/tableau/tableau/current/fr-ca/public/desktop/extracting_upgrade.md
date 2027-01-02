---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86651752159c0d4d12be1f87079c4f696b049396c24b5e3a1aa851089d521f3d
title: À propos des mises à niveau d’extraits de .tde vers .hyper
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/extracting_upgrade.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/extracting_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c6f7e438393a1adb63fc5b67bb89c05faf5f8f200d34ee10ec833658dfcd1d1
description: Upgrade extracts from the legacy .tde format to the .hyper format.
---
[Passer au contenu principal](#main-content)

# Mise à niveau d’extraits vers le format .hyper

Dans Tableau version 2018, nous avons introduit le format `.hyper` pour les extraits Tableau en remplacement de l’ancien format `.tde`. Le format `.hyper` est le format standard utilisé par Tableau pour créer des extraits depuis 2018, et la grande majorité des extraits sont désormais des fichiers au format `.hyper`. Depuis début 2023, Tableau a cessé de prendre en charge le format `.tde` sur Tableau Cloud et Tableau Public. Pour en savoir plus sur cette obsolescence, consultez ce [billet de la communauté Tableau](https://community.tableau.com/s/feed/0D54T00001BHiGwSAL).

## Arrêt de la prise en charge des fichiers .tde

Le format `.tde` pour les extraits Tableau est obsolète depuis le début 2023. Ce format a été remplacé par le format `.hyper` en 2018, mais reste valable pour les fichiers téléchargés jusqu’en mars 2023.

- Ce changement est intervenu pour Tableau Cloud et Tableau Public à partir de mars 2023.
- Depuis la version 2023.1.0 de Tableau Server, le téléversement de fichiers au format `.tde` est désactivé.
- 2024.2 est la version la plus récente de Tableau Desktop qui prend en charge les classeurs, sources de données ou favoris au format .tde. Les versions 2024.3 et ultérieures prennent uniquement en charge le format .hyper.

## Mettre à niveau manuellement votre extrait .tde dans Tableau Desktop

Si vous gérez les extraits localement, vous pouvez mettre à niveau manuellement votre extrait au format `.tde` vers un extrait au format `.hyper` dans Tableau Desktop.

**Remarque** : Cette fonctionnalité n’est disponible que dans Tableau Desktop versions 2024.2 et antérieures.

1. Dans Tableau Desktop, ouvrez un classeur utilisant un extrait `.tde`.
2. Sélectionnez la source de données d’un extrait dans le menu Données, puis sélectionnez Extrait \> Mettre à niveau.
3. Sélectionnez Fichier \> Enregistrer pour enregistrer le classeur et terminer la mise à niveau de l’extrait.