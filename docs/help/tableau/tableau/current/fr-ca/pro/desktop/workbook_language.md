---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f480061e9a475fa6c777a6f73f1afaa55382d427ebd9b2e8e07da3fcfe8a66b2
title: Langue et paramètres locaux
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/workbook_language.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6be5d2d37fc2e17c0226447077ef5fc8542815f674e39695a443763644bd42e5
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Passer au contenu principal](#main-content)

# Langue et paramètres locaux

Tableau Desktop a été traduit dans plusieurs langues.

Lorsque vous exécutez Tableau pour la première fois, le logiciel reconnaît les paramètres locaux de votre ordinateur et utilise la langue appropriée si celle-ci est prise en charge. Si vous utilisez une langue non prise en charge, l’application utilise l’anglais par défaut.

## Définir une langue

Vous pouvez configurer Tableau pour afficher l’interface utilisateur (menus, messages, etc.) en sélectionnant Aide > Sélectionner la langue dans le menu du haut. Une fois le paramètre modifié, vous devez redémarrer l’application afin que les modifications soient prises en compte. Il n’est pas nécessaire de modifier ce paramètre pour tous les classeurs.

![Menu d’aide pour choisir le paramètre de langue.](/tableau/current/fr-ca/pro/desktop/fr-ca/Img/desktop_help_language_menu.png)

## Définir un paramètre régional

Pour configurer la mise en forme de la date et des nombres, sélectionnez Fichier > Paramètres locaux du classeur. Par défaut, les paramètres locaux sont définis sur Automatique, ce qui signifie que les paramètres régionaux de Windows sont pris en compte lors de l’ouverture du classeur. C’est particulièrement utile si vous créez un classeur qui sera visualisé dans plusieurs langues différentes et dont les dates et les nombres doivent être mis à jour en conséquence. Lorsque vous sélectionnez des paramètres locaux spécifiques, le classeur ne change pas, quelle que soit la personne qui l’ouvre.

Tableau vérifie les éléments suivants afin de déterminer les paramètres locaux du classeur :

1. Paramètres locaux du classeur (affectation explicite)
2. Paramètres régionaux sous Windows ou langue sur Mac
3. Langue de Tableau

Si aucun de ces éléments n’est défini, les paramètres locaux du classeur utilisent l’anglais par défaut.

## Tri selon le jour de la semaine

Vous devez définir les paramètres régionaux de votre classeur afin que Tableau puisse trier les jours de la semaine dans l’ordre chronologique correct. Autrement, Tableau trie les noms des jours par ordre alphabétique. Si aucun des paramètres régionaux ne convient, vous pouvez trier manuellement les jours de la semaine. Consultez [Trier des données dans une visualisation](https://help.tableau.com/current/pro/desktop/fr-ca/sortgroup_sorting_computed_howto.htm).