---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6da08c33728673d2d41ce53bcc0c596c3c77d8108f5a8ce11d3818b032e244b8
title: About the Tableau Server Data Dictionary (Workgroup Database)
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/data_dictionary.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/data_dictionary.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23dc462dcb01506f420886d245c3b679d63af878e311feabe82f9867c0ec58e6
description: Understand the Tableau Server Data Dictionary describing the workgroup PostgreSQL repository database.
---
[Skip to main content](#main-content)

# About the Tableau Server Data Dictionary

The Tableau Server Data Dictionary includes information about the tables and views in the "workgroup" PostgreSQL database of the Tableau Server repository. This database provides persistent storage for Tableau Server and is primarily intended to support that application. The Data Dictionary is not a complete description of all tables and fields in the database, and is provided for customers who want to query the database for information about usage on Tableau Server. Because the database and its contents are intended to support Tableau Server, the structure and contents may change without warning. This means any custom views you build from directly querying the database could break.

> [!IMPORTANT]
> 
> The Data Dictionary is provided with an **As-Is** level of support. For assistance creating reporting based on the dictionary, including writing queries to the database or updating broken workbooks, please engage with the Tableau Community forums.

[Open the Data Dictionary](https://tableau.github.io/tableau-data-dictionary/2026.3/data_dictionary.htm "Data Dictionary").