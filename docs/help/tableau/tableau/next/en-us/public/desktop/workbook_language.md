---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fdb68458c2f24025e0dcdab6a5499d562d80794c4445c73d887994e02b1434aa
title: Language and Locale
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/public/desktop/workbook_language.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/en-us/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b3e67f9ecf696980bd398f06173e08545444f6c4e9570b6028d09d497fc76db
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

You should set your workbook locale so Tableau can sort the days of the week in the correct chronological order. Otherwise, Tableau sorts the names of the days alphabetically. If locales are appropriate, you can sort the days of the week manually. See [Sort Data in a Visualization](https://help.tableau.com/v0.0/public/desktop/en-us/sortgroup_sorting_computed_howto.htm).