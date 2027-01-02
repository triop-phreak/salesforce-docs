---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46ea51b60e49f70a97d63b11e180cb654340d173d078938a85af1db50e832af4
title: __Field
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/field.spec.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/field.spec.html
source_site: help.tableau.com
content_type: documentation
content_hash: f549f537341d00f68a42efcd93ca2bfec5748fcff5a57756ed18c2c976272195
---
_menu_ Types

OBJECT

# \_\_Field

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type __Field {  - name: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)!  - description: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)  - # Arguments - # **includeDeprecated**: [**Not documented**] - args(includeDeprecated: [Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)): [[__InputValue](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/inputvalue.spec.html)!]!  - type: [__Type](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/type.spec.html)!  - isDeprecated: [Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)!  - deprecationReason: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html) - }   `

## [_link_](#require-by) Require by

- [\_\_Type_null_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/type.spec.html "__Type - ")