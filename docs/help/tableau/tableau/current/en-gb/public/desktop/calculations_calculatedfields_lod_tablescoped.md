---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8677fa09db5da58047c1c09174e5515bcde65362824077ed69f4ed22f7f219f
title: Table-Scoped Level of Detail Expressions
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/calculations_calculatedfields_lod_tablescoped.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/calculations_calculatedfields_lod_tablescoped.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7059968bfed3dece29e06a92a98c36158f90f46b1f428b9fb8fa96554ce655e
description: Understand table-scoped LOD expressions that compute across the whole table without scoping keywords.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Skip to main content](#main-content)

# Table-Scoped Level of Detail Expressions

It is possible to define a level of detail expression at the table level without using any of the scoping keywords. For example, the following expression returns the minimum (earliest) order date for the entire table:

`{MIN([Order Date])}`

This is equivalent to a FIXED level of detail expression with no dimension declaration:

`{FIXED : MIN([Order Date])}`