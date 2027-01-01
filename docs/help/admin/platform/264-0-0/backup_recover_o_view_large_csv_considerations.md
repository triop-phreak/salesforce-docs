---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c97f55c38323218150a25ecee664dd08adc605d46d2f7f46c51e4bbdd75cc79
title: Considerations for Viewing Large CSV Files
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/backup_recover_o_view_large_csv_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.backup_recover_o_view_large_csv_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e120d04849acb3ab1871797bfde66ea9e6ec4c89f066bc1970132979c0939120
description: When you view and manage large CSV files in Salesforce Backup & Recover, keep these points in mind.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Considerations for Viewing Large CSV Files

When you view and manage large CSV files in Salesforce Backup & Recover, keep these points in mind.

This document provides Administrators using Own Data Platform with an overview of tools designed to handle large CSV spreadsheets that exceed the viewing capacity of standard applications like Microsoft Excel or Google Sheets.

Large CSV files are often encountered when exporting data or reports, making them unmanageable in typical spreadsheet applications. This guide offers alternative tools to help you efficiently view and manage these large CSV files.

## DelimitWare

- Description: DelimitWare handles large CSV and delimited data files, supporting up to 2 billion rows and 2 million columns.
- Price: A free-trial version is available.
- Website: [DelimitWare](http://delimitware.com/)

## Apache OpenOffice Calc

- Description: OpenOffice's 'Calc' is an Excel-like tool that can handle larger datasets than many standard spreadsheet applications.
- Price: Free to download and use.
- Website: [Apache OpenOffice](https://www.openoffice.org/download/)

## UltraEdit

- Description: UltraEdit is a powerful text editor that can open very large files. It allows searching for specific data, such as an OwnerID, and copying and pasting records to a separate file.
- Price: A free-trial version is available.
- Website: [UltraEdit](http://www.ultraedit.com/support/tutorials_power_tips/ultraedit/csv_files.html)

## Notepad++

- Description: Notepad++ is a robust text editor capable of opening and searching through large text files, including CSVs, even if it doesn't present them in a table format.
- Price: Free to download and use.
- Website: [Notepad++](https://notepad-plus-plus.org/)