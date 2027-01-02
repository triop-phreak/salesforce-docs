---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9cb1aa057bf752c6941235374434ceace44fc6fc1a4559d1053800e37812e2b3
title: __TypeKind
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/typekind.spec.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/typekind.spec.html
source_site: help.tableau.com
content_type: documentation
content_hash: 90b5b18480a7240c0d8cd054b1da937fc493dbebe8d79ea2361b1b33bd57336b
---
_menu_ Types

ENUM

# \_\_TypeKind

An enum describing what kind of type a given \_\_Type is

## [_link_](#graphql-schema-definition) GraphQL Schema definition

``   - enum __TypeKind {  - # Indicates this type is a scalar. 'specifiedByUrl' is a valid field - SCALAR  - # Indicates this type is an object. `fields` and `interfaces` are valid fields. - OBJECT  - # Indicates this type is an interface. `fields` and `possibleTypes` are valid - # fields. - INTERFACE  - # Indicates this type is a union. `possibleTypes` is a valid field. - UNION  - # Indicates this type is an enum. `enumValues` is a valid field. - ENUM  - # Indicates this type is an input object. `inputFields` is a valid field. - INPUT_OBJECT  - # Indicates this type is a list. `ofType` is a valid field. - LIST  - # Indicates this type is a non-null. `ofType` is a valid field. - NON_NULL - }   ``

## [_link_](#require-by) Require by

- [\_\_Type_null_](https://help.tableau.com/current/api/metadata_api/en-us/reference/type.spec.html "__Type - ")