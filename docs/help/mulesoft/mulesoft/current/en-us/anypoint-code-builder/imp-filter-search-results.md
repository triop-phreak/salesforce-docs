---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2e8cf4797033ff0009abc35262fe0951d638a21546c121720eac3a6a32572b27
title: Filtering Search Results
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/anypoint-code-builder/imp-filter-search-results.md
canonical_url: https://docs.mulesoft.com/anypoint-code-builder/imp-filter-search-results
source_site: docs.mulesoft.com
content_type: documentation
content_hash: c147e293f8cc870e3637804963a88d64a17bcbbfed5024e852adfe3011fdb748
description: MuleSoft Documentation Site
products:
  - Anypoint Code Builder
latest: true
---
---
product: Anypoint Code Builder
---

# Filtering Search Results

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

When implementing an API, use the advanced search filters to find API specifications in Exchange.

To search for an API using the search filters:

1.  In the activity bar, click the ![](/mulesoft/current/en-us/anypoint-code-builder/_images/icon-ms-logo.png) (**Anypoint Code Builder**) icon.

    ![Anypoint Code Builder icon highlighted in the activity bar](/mulesoft/current/en-us/anypoint-code-builder/_images/anypoint-code-builder-view.png)

2.  From **Create**, click **Implement an API**:

    ![Implement an API in the Create menu](/mulesoft/current/en-us/anypoint-code-builder/_images/implement-api-option-mat.png)

3.  Select **Show Filters** to display the search filters:

    ![Implement API specification screen with the Show filters label highlighted](/mulesoft/current/en-us/anypoint-code-builder/_images/imp-api-filters.png)

    Anypoint Code Builder supports the following filters for your API assets:

    - Tag

      Keyword or term that describes a specific search.

    - Type

      The list of asset types depends on which types are available in a business group, such as:

      - GraphQL API

        A schema definition that contains the object types and definitions used to interact with the
        API through the GraphQL specification. GraphQL enables you to query an API that supports
        this language in a much more flexible way than REST.

      - REST APIs

        RAML or OAS files that specify APIs referenced by an HTTP Request connector to expose
        metadata.

      - gRPC API

        Protocol Buffers (Protobuf) specifications that define gRPC services and methods. Select
        this type to narrow results when implementing a gRPC API from Exchange.

    - Category/Industry

      Specific groupings of assets set by the administrator of a business group or an organization
      owner.

    - Organization

      Business groups for which you have permission to view their assets.

      The search filters display the business group from which to retrieve your API in the
      **Organization** column:

      ![Implement API specification screen with the Organization column highlighted](/mulesoft/current/en-us/anypoint-code-builder/_images/imp-api-business-group.png)

4.  Click **Add Asset** to add the selected API specification to the Mule application project.
