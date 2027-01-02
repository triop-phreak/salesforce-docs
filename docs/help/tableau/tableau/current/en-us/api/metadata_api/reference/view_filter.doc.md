---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c115dde5c2082a0d60b0209d506ccb697dc5ca25cef6d0ecd2904cf316564987
title: View_Filter
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/metadata_api/reference/view_filter.doc.md
canonical_url: https://help.tableau.com/current/api/metadata_api/en-us/reference/view_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: c5c80e533123538c5569b4da226cba39ab6ed53def1d6051bd65d983ab4c8790
---
_menu_ Types

INPUT\_OBJECT

# View\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input View_Filter {  - # Server path to view - path: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Server path to view - pathWithin: [[String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)]  - # Locally unique identifier used for the REST API on the Tableau Server (Blank if - # sheet is hidden in Workbook) - luid: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Locally unique identifier used for the REST API on the Tableau Server (Blank if - # sheet is hidden in Workbook) - luidWithin: [[String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)]  - # Unique ID for the view generated for and stored within the workbook, survives - # renames, and is used for internal processes - documentViewId: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Unique ID for the view generated for and stored within the workbook, survives - # renames, and is used for internal processes - documentViewIdWithin: [[String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)]  - # Name shown in server and desktop clients - name: [String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)  - # Name shown in server and desktop clients - nameWithin: [[String](https://help.tableau.com/current/api/metadata_api/en-us/reference/string.doc.html)]  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - id: [ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the metadata API. Not the same as the numeric ID used - # on server - idWithin: [[ID](https://help.tableau.com/current/api/metadata_api/en-us/reference/id.doc.html)] - }   `

## [_link_](#require-by) Require by

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/current/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")

- [Tag_A tag associated with content items_](https://help.tableau.com/current/api/metadata_api/en-us/reference/tag.doc.html "Tag - A tag associated with content items")

- [Workbook_Workbooks are used to package up Tableau visualizations (which are called "sheets" in the Metadata API) and data models (which are called "embedded data sources" when they are owned by a workbook)._](https://help.tableau.com/current/api/metadata_api/en-us/reference/workbook.doc.html "Workbook - Workbooks are used to package up Tableau visualizations (which are called \"sheets\" in the Metadata API) and data models (which are called \"embedded data sources\" when they are owned by a workbook).")