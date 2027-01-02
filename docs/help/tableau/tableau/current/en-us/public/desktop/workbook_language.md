---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 25b2cf77c31077b269d89d24a35efe3b781c185b4235ac92613333a80ca4c13f
title: Language and Locale
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/workbook_language.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c902dcf0376edb8c73285eee9897576a4d88449fd059ec10f5ab70bf9546b0f2
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Language and Locale

To configure date and number formatting, choose File > Workbook Locale. By default, the locale is set to Automatic, which means the locale matches the locale when the workbook is opened. This can be useful if you're authoring a workbook that will be viewed in many different languages and you want the dates and numbers to update accordingly. When you select a specific locale, the workbook doesn't change regardless of who opens it.

Tableau checks the following, in order, to determine the workbook locale:

1. Workbook Locale (explicit setting)
2. Windows Locale or Mac language
3. Tableau Language

If none of the above are set, then the workbook locale defaults to English.

## Day of the Week Sorting

You should set your workbook locale so Tableau can sort the days of the week in the correct chronological order. Otherwise, Tableau sorts the names of the days alphabetically. If locales are appropriate, you can sort the days of the week manually. See [Sort Data in a Visualization](https://help.tableau.com/current/public/desktop/en-us/sortgroup_sorting_computed_howto.htm).