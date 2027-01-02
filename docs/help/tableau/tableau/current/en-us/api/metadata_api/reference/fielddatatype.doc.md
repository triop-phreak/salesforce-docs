---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76c88028bc19fdbc0345b61397c0064e18c67fa1b0dca4ef3d5bdde55434f69d
title: FieldDataType
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/fielddatatype.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/fielddatatype.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: 8ef525e6887b2e9a9fb3a171a88faf51aee0ba413c1fb8c0ebad1b77a1ef15e6
---
_menu_ Types

ENUM

# FieldDataType

Possible data types for a field.

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - enum FieldDataType {  - INTEGER  - REAL  - STRING  - DATETIME  - DATE  - TUPLE  - SPATIAL  - BOOLEAN  - TABLE  - UNKNOWN - }   `

## [_link_](#require-by) Require by

- [BinField_GraphQL type for a binned continuous measure field. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/calculations\_bins.html_](https://help.tableau.com/current/api/metadata_api/en-us/reference/binfield.doc.html "BinField - GraphQL type for a binned continuous measure field. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/calculations_bins.html")

- [CalculatedField_GraphQL type for a calculated field. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/calculations\_calculatedfields.html_](https://help.tableau.com/current/api/metadata_api/en-us/reference/calculatedfield.doc.html "CalculatedField - GraphQL type for a calculated field. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields.html")

- [ColumnField_ColumnFields are a type of field which directly connects to a column in some type of table._](https://help.tableau.com/current/api/metadata_api/en-us/reference/columnfield.doc.html "ColumnField - ColumnFields are a type of field which directly connects to a column in some type of table.")

- [DataField_Base GraphQL type for a field containing data. Most types of Fields will implement this interface with exceptions like HierarchyField._](https://help.tableau.com/current/api/metadata_api/en-us/reference/datafield.doc.html "DataField - Base GraphQL type for a field containing data. Most types of Fields will implement this interface with exceptions like HierarchyField.")

- [GroupField_GraphQL type for a group field. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/sortgroup\_groups\_creating.html_](https://help.tableau.com/current/api/metadata_api/en-us/reference/groupfield.doc.html "GroupField - GraphQL type for a group field. See https://onlinehelp.tableau.com/current/pro/desktop/en-us/sortgroup_groups_creating.html")