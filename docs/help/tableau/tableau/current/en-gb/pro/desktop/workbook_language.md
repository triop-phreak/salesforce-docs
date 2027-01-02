---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea78ac0de73d63e2036301907710d29e5a5320f932cc7e29b1a1789f2f959342
title: Language and Locale
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/workbook_language.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99c40811d1899685a150d2fe8b83f5ce59a21ab9323cbdb6425253b3f265ad37
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Language and Locale

Tableau Desktop is localised into several languages.

When you first run Tableau, it recognises your computer locale and uses the appropriate language if it's supported. If you're using an unsupported language, the application defaults to English.

## Set a language

You can configure Tableau to display the user interface (menus, messages, etc.) by choosing Help > Choose Language from the top menu. After you change this setting, you must restart the application for the changes to take effect. You don't need to change this setting for every workbook.

![Help menu to choose language setting.](/tableau/current/en-gb/pro/desktop/en-gb/Img/desktop_help_language_menu.png)

## Set a locale

To configure date and number formatting, choose File > Workbook Locale. By default, the locale is set to Automatic, which means the locale matches the locale when the workbook is opened. This can be useful if you're authoring a workbook that will be viewed in many different languages and you want the dates and numbers to update accordingly. When you select a specific locale, the workbook doesn't change regardless of who opens it.

Tableau checks the following, in order, to determine the workbook locale:

1. Workbook Locale (explicit setting)
2. Windows Locale or Mac language
3. Tableau Language

If none of the above are set, then the workbook locale defaults to English.

## Day of the Week Sorting

You should set your workbook locale so Tableau can sort the days of the week in the correct chronological order. Otherwise, Tableau sorts the names of the days alphabetically. If locales are appropriate, you can sort the days of the week manually. See [Sort Data in a Visualisation](https://help.tableau.com/current/pro/desktop/en-gb/sortgroup_sorting_computed_howto.htm).