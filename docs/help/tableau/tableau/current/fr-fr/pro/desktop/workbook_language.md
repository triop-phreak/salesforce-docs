---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e69da14ef8a9fec5061c812434938cf471ea60ee54366b8008a56092c19ba076
title: Langue et paramètres régionaux
collection: tableau
version: current
locale: fr-fr
portal_url: https://docs.salesforce.com/tableau/current/fr-fr/pro/desktop/workbook_language.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-fr/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5669ee684feaf74d9c61f8e2a229ec756e680edbeb6a979af0b53500fc39270f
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

![Menu d’aide pour choisir le paramètre de langue.](/tableau/current/fr-fr/pro/desktop/fr-fr/Img/desktop_help_language_menu.png)

## Définir un paramètre régional

Pour configurer la mise en forme de la date et des nombres, sélectionnez Fichier > Paramètres régionaux du classeur.Par défaut, les paramètres régionaux sont définis sur Automatique, ce qui signifie que les paramètres régionaux de Windows sont pris en compte lors de l’ouverture du classeur.C’est particulièrement utile si vous créez un classeur qui sera visualisé dans plusieurs langues différentes et dont les dates et les nombres doivent être mis à jour en conséquence.Lorsque vous sélectionnez des paramètres régionaux spécifiques, le classeur ne change pas, quelle que soit la personne qui l’ouvre.

Tableau vérifie les éléments suivants afin de déterminer les paramètres régionaux du classeur :

1. Paramètres régionaux du classeur (affectation explicite)
2. Paramètres régionaux sous Windows ou langue sur Mac
3. Langue de Tableau

Si aucun de ces éléments n’est défini, les paramètres régionaux du classeur utilisent l’anglais par défaut.

## Tri selon le jour de la semaine

Vous devez définir les paramètres régionaux de votre classeur afin que Tableau puisse trier les jours de la semaine dans l’ordre chronologique correct.Autrement, Tableau triera les noms des jours par ordre alphabétique.Si les paramètres régionaux conviennent, vous pouvez trier manuellement les jours de la semaine.Consultez [Trier des données dans une visualisation](https://help.tableau.com/current/pro/desktop/fr-fr/sortgroup_sorting_computed_howto.htm).