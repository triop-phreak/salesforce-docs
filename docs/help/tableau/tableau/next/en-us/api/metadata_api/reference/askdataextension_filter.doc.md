---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8bb06e8cd59e7592e29745a39c738b86e2ac21187cb29f6f03ac8a091985536e
title: AskDataExtension_Filter
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/metadata_api/reference/askdataextension_filter.doc.md
canonical_url: https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/askdataextension_filter.doc.html
source_site: help.tableau.com
content_type: documentation
content_hash: f7d0588f1f5a9225b35599a561f7da0eaa2a46254fcc859fc3df7f47c8756538
---
_menu_ Types

INPUT\_OBJECT

# AskDataExtension\_Filter

Filter by GraphQL field and given value

## [_link_](#graphql-schema-definition) GraphQL Schema definition

`   - input AskDataExtension_Filter {  - # Unique identifier used by the metadata API - id: [ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)  - # Unique identifier used by the metadata API - idWithin: [[ID](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/id.doc.html)] - }   `

## [_link_](#require-by) Require by

- [Dashboard_A dashboard contained in a published workbook._](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/dashboard.doc.html "Dashboard - A dashboard contained in a published workbook.")

- [Lens_Lenses are curated, embeddable Ask Data experiences. \*Introduced in Tableau Cloud June 2022 / Server 2022.3.\* \*Retired in Tableau Cloud February 2024 / Server 2024.2.\*_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/lens.doc.html "Lens - Lenses are curated, embeddable Ask Data experiences.  
    *Introduced in Tableau Cloud June 2022 / Server 2022.3.*  
    *Retired in Tableau Cloud February 2024 / Server 2024.2.*")

- [Query_Query root for Metadata GraphQL interface_](https://help.tableau.com/v0.0/api/metadata_api/en-us/reference/query.doc.html "Query - Query root for Metadata GraphQL interface")