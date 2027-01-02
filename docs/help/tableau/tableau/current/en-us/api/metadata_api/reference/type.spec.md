---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08c9d797a8028feebe90e299431cd19421e07a61ac90be2ddaf6fdbfd4d4c014
title: __Type
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/type.spec.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/type.spec.html
source_site: help.tableau.com
content_type: documentation
content_hash: 5b4d907ec22854bead7f4849243f06c406ba995051e3a6d390964b6a8b5075da
---
_menu_ Types

OBJECT

# \_\_Type

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type __Type {  - kind: [__TypeKind](https://help.tableau.com/current/api/metadata_api/en-us/reference/typekind.spec.html)!  - name: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - description: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Arguments - # **includeDeprecated**: [**Not documented**] - fields(includeDeprecated: [Boolean](https://help.tableau.com/current/api/metadata_api/en-us/reference/boolean.doc.html)): [[__Field](https://help.tableau.com/current/api/metadata_api/en-us/reference/field.spec.html)!]  - interfaces: [[__Type](https://help.tableau.com/current/api/metadata_api/en-us/reference/type.spec.html)!]  - possibleTypes: [[__Type](https://help.tableau.com/current/api/metadata_api/en-us/reference/type.spec.html)!]  - # Arguments - # **includeDeprecated**: [**Not documented**] - enumValues(includeDeprecated: [Boolean](https://help.tableau.com/current/api/metadata_api/en-us/reference/boolean.doc.html)): [[__EnumValue](https://help.tableau.com/current/api/metadata_api/en-us/reference/enumvalue.spec.html)!]  - # Arguments - # **includeDeprecated**: [**Not documented**] - inputFields(includeDeprecated: [Boolean](https://help.tableau.com/current/api/metadata_api/en-us/reference/boolean.doc.html)): [[__InputValue](https://help.tableau.com/current/api/metadata_api/en-us/reference/inputvalue.spec.html)!]  - ofType: [__Type](https://help.tableau.com/current/api/metadata_api/en-us/reference/type.spec.html)  - specifiedByUrl: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html) - }   `

## [_link_](#require-by) Require by

- [\_\_Field_null_](https://help.tableau.com/current/api/metadata_api/en-us/reference/field.spec.html "__Field - ")

- [\_\_InputValue_null_](https://help.tableau.com/current/api/metadata_api/en-us/reference/inputvalue.spec.html "__InputValue - ")

- [\_\_Schema_A GraphQL Introspection defines the capabilities of a GraphQL server. It exposes all available types and directives on the server, the entry points for query, mutation, and subscription operations._](https://help.tableau.com/current/api/metadata_api/en-us/reference/schema.spec.html "__Schema - A GraphQL Introspection defines the capabilities of a GraphQL server. It exposes all available types and directives on the server, the entry points for query, mutation, and subscription operations.")

- [\_\_Type_null_](https://help.tableau.com/current/api/metadata_api/en-us/reference/type.spec.html "__Type - ")