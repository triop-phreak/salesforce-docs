---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ffa51b183e87d4f949c37f2e675ebdbaa772307dca227acaac3041f9259c8999
title: Language and Locale
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/public/desktop/workbook_language.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/en-gb/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 039e506b890097d45c785c4c675d37aee0c4548646aa6a476f5a63c48e6cf60d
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

You should set your workbook locale so Tableau can sort the days of the week in the correct chronological order. Otherwise, Tableau sorts the names of the days alphabetically. If locales are appropriate, you can sort the days of the week manually. See [Sort Data in a Visualisation](https://help.tableau.com/v0.0/public/desktop/en-gb/sortgroup_sorting_computed_howto.htm).