---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fb7f4c9b23fed15c2dfcb11de8e23d38975e472471d0057303a0d498c401210
title: Actionable Lists
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/resources/fsc-actionable-lists-intro.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/fsc-actionable-lists-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3947975e97345bb2736649e00cdef6a10f593c6124c0f24f329cda95af9348d9
products:
  - Financial Services
---

# Actionable Lists

Use these resources to create, get, and update actionable list definitions, get definition records, create or update actionable lists, and get distinct source-column values for picklist filtering.

-   **[Actionable Lists (POST)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-actionable-lists-post.md)**  


    Create or update an actionable list and its members. If you specify an ID, the API updates the list. If you omit the ID, the API creates a list.

-   **[Actionable List Definitions (GET)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-actionable-list-definitions-get.md)**  


    Get actionable list definitions. You can filter by ID, source type, or search term and page through the results.

-   **[Actionable List Definitions (POST)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-actionable-list-definitions-post.md)**  


    Create an actionable list definition, including source details, display fields, and member statuses.

-   **[Actionable List Definition (PATCH)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-actionable-list-definition-patch.md)**  


    Partially update an existing actionable list definition. Only the fields in the request body are updated. Omitted fields are unchanged. Array fields represent the desired state.

-   **[Actionable List Definition Column Values (GET)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-actionable-list-definition-column-values-get.md)**  


    Get distinct values for a type-ahead-enabled source column on an actionable list definition. Use the values to render a multi-select picklist in the filter panel.

-   **[Actionable List Definition Records (POST)](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-resources-actionable-list-definition-records-post.md)**  


    Get records and column metadata for an actionable list definition. Use filters, sorting, and pagination to refine the results.


