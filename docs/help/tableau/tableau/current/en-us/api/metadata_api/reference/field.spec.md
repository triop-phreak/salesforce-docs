---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41bf1818ddc5d182136cd939cd39256c69312c2a0944c3c77830687eca873574
title: __Field
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/field.spec.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/field.spec.html
source_site: help.tableau.com
content_type: documentation
content_hash: 6b900b119471203013a044bf51d68998f4c49d68c19c915ccc2fb43d27a43719
---
_menu_ Types

OBJECT

# \_\_Field

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type __Field {  - name: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)!  - description: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Arguments - # **includeDeprecated**: [**Not documented**] - args(includeDeprecated: [Boolean](https://help.tableau.com/current/api/metadata_api/en-us/reference/boolean.doc.html)): [[__InputValue](https://help.tableau.com/current/api/metadata_api/en-us/reference/inputvalue.spec.html)!]!  - type: [__Type](https://help.tableau.com/current/api/metadata_api/en-us/reference/type.spec.html)!  - isDeprecated: [Boolean](https://help.tableau.com/current/api/metadata_api/en-us/reference/boolean.doc.html)!  - deprecationReason: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html) - }   `

## [_link_](#require-by) Require by

- [\_\_Type_null_](https://help.tableau.com/current/api/metadata_api/en-us/reference/type.spec.html "__Type - ")