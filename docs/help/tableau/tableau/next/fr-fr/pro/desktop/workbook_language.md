---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb79b9eab334e7fa2d08b07659cd56eef11e4af508a204d7189209bd250b4870
title: Langue et paramètres régionaux
collection: tableau
version: next
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/next/fr-fr/pro/desktop/workbook_language.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/fr-fr/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb39e085d67733efe1214802b8f5c2732dbd099843f8fe51c91bf852792ef625
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Langue et paramètres régionaux

Tableau Desktop a été traduit dans plusieurs langues.

Lorsque vous exécutez Tableau pour la première fois, le logiciel reconnaît les régionaux locaux de votre ordinateur et utilise la langue appropriée si celle-ci est prise en charge.Si vous utilisez une langue non prise en charge, l’application passe automatiquement à l’anglais.

## Définir une langue

Vous pouvez configurer Tableau de manière à afficher l’interface utilisateur (menus, messages, etc.) en sélectionnant Aide > Choisir une langue.Une fois ce paramètre modifié, vous devez redémarrer l’application pour que les modifications soient prises en compte.Il n’est pas nécessaire de modifier ce paramètre pour tous les classeurs.

![Menu d’aide pour choisir le paramètre de langue.](/tableau/next/fr-fr/pro/desktop/fr-fr/Img/desktop_help_language_menu.png)

## Définir un paramètre régional

Pour configurer la mise en forme de la date et des nombres, sélectionnez Fichier > Paramètres régionaux du classeur.Par défaut, les paramètres régionaux sont définis sur Automatique, ce qui signifie que les paramètres régionaux de Windows sont pris en compte lors de l’ouverture du classeur.C’est particulièrement utile si vous créez un classeur qui sera visualisé dans plusieurs langues différentes et dont les dates et les nombres doivent être mis à jour en conséquence.Lorsque vous sélectionnez des paramètres régionaux spécifiques, le classeur ne change pas, quelle que soit la personne qui l’ouvre.

Tableau vérifie les éléments suivants afin de déterminer les paramètres régionaux du classeur :

1. Paramètres régionaux du classeur (affectation explicite)
2. Paramètres régionaux sous Windows ou langue sur Mac
3. Langue de Tableau

Si aucun de ces éléments n’est défini, les paramètres régionaux du classeur utilisent l’anglais par défaut.

## Tri selon le jour de la semaine

Vous devez définir les paramètres régionaux de votre classeur afin que Tableau puisse trier les jours de la semaine dans l’ordre chronologique correct.Autrement, Tableau triera les noms des jours par ordre alphabétique.Si les paramètres régionaux conviennent, vous pouvez trier manuellement les jours de la semaine.Consultez [Trier des données dans une visualisation](https://help.tableau.com/v0.0/pro/desktop/fr-fr/sortgroup_sorting_computed_howto.htm).