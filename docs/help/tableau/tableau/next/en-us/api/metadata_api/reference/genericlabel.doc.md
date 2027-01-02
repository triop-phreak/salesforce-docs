---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8837caeb58220f520d4b85f7c77a33cc2a2cc6505db3b98e4e90c2fbf2f7b9c
title: GenericLabel
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/genericlabel.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/genericlabel.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: cf3c06e65ee94ae2c70dce6f30c749453f3f85f556e331436aa209bd59fe8e99
---
_menu_ Types

OBJECT

# GenericLabel

A label that can be attached to assets.  
_Available in Tableau Cloud March 2023 / Server 2023.1 and later._

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - type GenericLabel implements [Label](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/label.doc.html) {  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - id: [ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)!  - # User who last updated this label - author: [TableauUser](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/tableauuser.doc.html)  - # Name of the user who last updated this label - authorDisplayName: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)  - # Vizportal ID of this label, for use in client-to-server communications - vizportalId: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)!  - # Locally unique identifier used for the REST API on the Tableau Server - luid: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)!  - # True if the label is active - isActive: [Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)!  - # True if the label is elevated - isElevated: [Boolean](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/boolean.doc.html)!  - # Value of the label - value: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)!  - # Category of the label - category: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)!  - # Message of the label - message: [String](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/string.doc.html)  - # Time the label was created - createdAt: [DateTime](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/datetime.doc.html)!  - # Time the label was last updated - updatedAt: [DateTime](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/datetime.doc.html)!  - # The asset that contains the label - asset: [CanHaveLabels](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/canhavelabels.doc.html) - }   `

## [_link_](#require-by) Require by

- [GenericLabelsConnection_Connection Type for GenericLabel_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/genericlabelsconnection.doc.html "GenericLabelsConnection - Connection Type for GenericLabel")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")