---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19a4e26ef338290dc7b97b2ad1b0b842c1009f620dd1a213d596c559c1e7e465
title: __Directive
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/directive.spec.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/directive.spec.html
source_site: help.tableau.com
content_type: documentation
content_hash: 53ee89d70c1c129f509bd3233ea91b0bdf4620b7d9d2b35c548f64ccc93b1e6f
---
_menu_ Types

OBJECT

# \_\_Directive

## [_link_](#graphql-schema-definition) GraphQL Schema definition

``   - type __Directive {  - # The __Directive type represents a Directive that a server supports. - name: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)!  - description: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)  - isRepeatable: [Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)!  - locations: [[__DirectiveLocation](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/directivelocation.spec.html)!]!  - # Arguments - # **includeDeprecated**: [**Not documented**] - args(includeDeprecated: [Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)): [[__InputValue](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/inputvalue.spec.html)!]!  - onOperation: [Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html) @deprecated( reason: "Use `locations`." )  - onFragment: [Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html) @deprecated( reason: "Use `locations`." )  - onField: [Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html) @deprecated( reason: "Use `locations`." ) - }   ``

## [_link_](#require-by) Require by

- [\_\_Schema_A GraphQL Introspection defines the capabilities of a GraphQL server. It exposes all available types and directives on the server, the entry points for query, mutation, and subscription operations._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/schema.spec.html "__Schema - A GraphQL Introspection defines the capabilities of a GraphQL server. It exposes all available types and directives on the server, the entry points for query, mutation, and subscription operations.")