---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07006ead539ec01fe6171a73ab55fa7bf21280c6ee80a4d74e49e88072bc8519
title: Langue et paramètres régionaux
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/public/desktop/workbook_language.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/fr-fr/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd14214df4e3a65ca7f0d51e41fa31e3f987ab4d7875cb397fdc6aae76d5d663
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Langue et paramètres régionaux

Pour configurer la mise en forme de la date et des nombres, sélectionnez Fichier > Paramètres régionaux du classeur.Par défaut, les paramètres régionaux sont définis sur Automatique, ce qui signifie que les paramètres régionaux de Windows sont pris en compte lors de l’ouverture du classeur.C’est particulièrement utile si vous créez un classeur qui sera visualisé dans plusieurs langues différentes et dont les dates et les nombres doivent être mis à jour en conséquence.Lorsque vous sélectionnez des paramètres régionaux spécifiques, le classeur ne change pas, quelle que soit la personne qui l’ouvre.

Tableau vérifie les éléments suivants afin de déterminer les paramètres régionaux du classeur :

1. Paramètres régionaux du classeur (affectation explicite)
2. Paramètres régionaux sous Windows ou langue sur Mac
3. Langue de Tableau

Si aucun de ces éléments n’est défini, les paramètres régionaux du classeur utilisent l’anglais par défaut.

## Tri selon le jour de la semaine

Vous devez définir les paramètres régionaux de votre classeur afin que Tableau puisse trier les jours de la semaine dans l’ordre chronologique correct.Autrement, Tableau triera les noms des jours par ordre alphabétique.Si les paramètres régionaux conviennent, vous pouvez trier manuellement les jours de la semaine.Consultez [Trier des données dans une visualisation](https://help.tableau.com/v0.0/public/desktop/fr-fr/sortgroup_sorting_computed_howto.htm).