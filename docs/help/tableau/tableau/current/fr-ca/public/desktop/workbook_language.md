---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38a8e7508a2b7c1afb021c2ac416505b211143398d36ade7264a4d83132e50a4
title: Langue et paramètres locaux
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/public/desktop/workbook_language.md
canonical_url: https://help.tableau.com/current/public/desktop/fr-ca/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b3e1b8977985fb267076a69102bc456ffa4c14d8b106f45a09b8986c1a08f9d
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Langue et paramètres locaux

Pour configurer la mise en forme de la date et des nombres, sélectionnez Fichier > Paramètres locaux du classeur. Par défaut, les paramètres locaux sont définis sur Automatique, ce qui signifie que les paramètres régionaux de Windows sont pris en compte lors de l’ouverture du classeur. C’est particulièrement utile si vous créez un classeur qui sera visualisé dans plusieurs langues différentes et dont les dates et les nombres doivent être mis à jour en conséquence. Lorsque vous sélectionnez des paramètres locaux spécifiques, le classeur ne change pas, quelle que soit la personne qui l’ouvre.

Tableau vérifie les éléments suivants afin de déterminer les paramètres locaux du classeur :

1. Paramètres locaux du classeur (affectation explicite)
2. Paramètres régionaux sous Windows ou langue sur Mac
3. Langue de Tableau

Si aucun de ces éléments n’est défini, les paramètres locaux du classeur utilisent l’anglais par défaut.

## Tri selon le jour de la semaine

Vous devez définir les paramètres régionaux de votre classeur afin que Tableau puisse trier les jours de la semaine dans l’ordre chronologique correct. Autrement, Tableau trie les noms des jours par ordre alphabétique. Si aucun des paramètres régionaux ne convient, vous pouvez trier manuellement les jours de la semaine. Consultez [Trier des données dans une visualisation](https://help.tableau.com/current/public/desktop/fr-ca/sortgroup_sorting_computed_howto.htm).