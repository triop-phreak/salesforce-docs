---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0856211b28cdc873a36e7120a460d86ed893768c84e02ed0474caad323eaf222
title: Table-Scoped Level of Detail Expressions
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/pro/desktop/calculations_calculatedfields_lod_tablescoped.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/en-us/calculations_calculatedfields_lod_tablescoped.htm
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