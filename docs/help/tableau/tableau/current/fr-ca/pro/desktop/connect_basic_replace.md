---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f94b91cf99d777bbac65b410c651158a51e2ab7d52558bff6f86215550f607d0
title: Remplacer des sources de données
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/connect_basic_replace.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/connect_basic_replace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d501f6ea4e3210eb84c0249a3da2ec6a9b14e7662f7da02e0c77875f67cbd88
description: Replace a workbook's data source in Tableau Desktop by remapping fields to a new source.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Remplacer des sources de données

**Remarque :** Le remplacement d’une source de données ne peut pas être effectué dans Tableau Cloud ni dans Tableau Server, il doit être effectué dans Tableau Desktop.

Les utilisateurs peuvent mettre à jour un classeur ou une feuille avec une autre source de données. Le remplacement d’une source de données n’entraîne pas la fusion ou la modification des sources de données. Il redirige les champs utilisés dans la feuille de calcul pour les mapper aux champs correspondants dans la nouvelle source de données. Tous les champs créés par l’utilisateur dans la source de données d’_origine_ sont copiés dans la nouvelle source de données. Les champs qui ne sont pas inclus dans la source de données d’origine doivent être copiés et collés manuellement dans la _nouvelle_ source de données avant de remplacer l’ancienne. Lorsque vous remplacez une source de données, les structures de dossiers ne sont pas copiées.

Il n’est pas nécessaire que les deux sources de données soient identiques, mais toute différence entre les sources de données affectera les feuilles du classeur et les champs dans la vue. Tous les champs, groupes, ensembles et champs calculés qui n’existent pas dans la nouvelle source de données (ou portent un nom différent) sont supprimés du volet Données. Pour des informations sur la manière de remplacer des références de champs pour corriger les champs non valides, consultez [Modifier les sources de données](https://help.tableau.com/current/pro/desktop/fr-ca/howto_connect.htm).

### Remplacer une source de données

Effectuez les étapes suivantes pour remplacer une source de données.

1. Ouvrez un classeur qui se connecte à la source de données _d’origine_.
2. Sélectionnez Données > Nouvelle source de données puis connectez-vous à la _nouvelle_ source de données.
3. Dans la page Source de données, faites glisser une table vers l’espace de travail pour configurer la source de données (si cette opération ne s’exécute pas automatiquement).
4. Accédez à l’onglet Feuille et sélectionnez Données > Remplacer la source de données.
    
    **Remarque :** votre vue doit comporter au moins un champ pour que l’option Remplacer la source de données soit disponible.
    
    ![Un menu déroulant contenant des options pour gérer les sources de données.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/connect_basic_replace1.png)
5. Dans la boîte de dialogue Remplacer la source de données, sélectionnez la source de données actuelle et la source de données de remplacement.
6. (facultatif) Sous le champ **Actuel**, cochez la case pour remplacer la feuille de calcul actuelle uniquement.
7. Lorsque vous avez terminé, cliquez sur OK.

L’ensemble des feuilles de calcul, des tableaux de bord et des histoires utilisés dans la source de données _d’origine_ sont mis à jour pour utiliser la _nouvelle_ source de données. Vous pouvez cliquer sur Annuler dans la barre d’outils pour annuler le changement et revenir à la source de données d’origine.

**Remarque :** vous pouvez uniquement remplacer une source de données par une autre lorsque les deux sources de données sont des bases de données relationnelles, ou des sources de données multidimensionnelles. Dans Tableau, les sources de données multidimensionnelles sont uniquement prises en charge par Windows.

### Remplacer la source de données pour une seule feuille

Si vous souhaitez remplacer la source de données pour une seule feuille, cochez la case Remplacer uniquement la feuille de calcul actuelle.

![](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/replace_datasource.png "Boîte de dialogue Remplacer la source de données avec la case cochée Remplacer uniquement la feuille de calcul actuelle")

## Sources de données publiées

Lorsque les utilisateurs publient une source de données à partir d’un classeur, le classeur actuel dans Tableau Desktop se connecte automatiquement à la source de données publiée et ferme la source de données locale. Pour plus d’informations sur la publication d’une source de données, consultez [Publier une source de données](https://help.tableau.com/current/pro/desktop/fr-ca/publish_datasources.htm).