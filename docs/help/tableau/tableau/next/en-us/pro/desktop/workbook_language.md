---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 851997b2f7f040889ee18372dd95375405dbc18b97daeb6bee9adb48b698e8ee
title: Language and Locale
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/pro/desktop/workbook_language.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-us/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef21546db441dce1000d45b6c0bd8052733e19e28b914f9c4159445d88502072
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Language and Locale

Tableau Desktop is localized into several languages.

When you first run Tableau, it recognizes your computer locale and uses the appropriate language if it's supported. If you're using an unsupported language, the application defaults to English.

## Set a language

You can configure Tableau to display the user interface (menus, messages, etc.) by choosing Help > Choose Language from the top menu. After you change this setting, you must restart the application for the changes to take effect. You don't need to change this setting for every workbook.

![Help menu to choose language setting.](/tableau/next/en-us/pro/desktop/en-us/Img/desktop_help_language_menu.png)

## Set a locale

To configure date and number formatting, choose File > Workbook Locale. By default, the locale is set to Automatic, which means the locale matches the locale when the workbook is opened. This can be useful if you're authoring a workbook that will be viewed in many different languages and you want the dates and numbers to update accordingly. When you select a specific locale, the workbook doesn't change regardless of who opens it.

Tableau checks the following, in order, to determine the workbook locale:

1. Workbook Locale (explicit setting)
2. Windows Locale or Mac language
3. Tableau Language

If none of the above are set, then the workbook locale defaults to English.

## Day of the Week Sorting

You should set your workbook locale so Tableau can sort the days of the week in the correct chronological order. Otherwise, Tableau sorts the names of the days alphabetically. If locales are appropriate, you can sort the days of the week manually. See [Sort Data in a Visualization](https://help.tableau.com/v0.0/pro/desktop/en-us/sortgroup_sorting_computed_howto.htm).