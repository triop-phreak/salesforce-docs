---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: add059f360233dd4bec3df874e2a8ec04a5d2722aa0eb06b19759d22db42fc53
title: QuoteRecommendationSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/revenue-insights/standard-objects/sforce-api-objects-quoterecommendationsummary.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-quoterecommendationsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5623d62ce97a1f2009fdfd81aa4a9dcce40eabbfce518f54f4879258e1ab5bcc
products:
  - Revenue Cloud
---

# QuoteRecommendationSummary

Represents a recommendation generated for a quote, including summary recommendations at the quote line level and any quote-specific recommendations. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### EvaluatedOn

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The date and time when recommendations were last calculated for this quote. This field is populated after all quote line items are analyzed.

### Quote

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The parent quote that this recommendation belongs to. When the quote is deleted, its recommendation is removed through cascade delete, and a flexIndex enforces one recommendation per quote.

This field is a relationship field.

-   **Relationship Name**: Quote
-   **Relationship Type**: Master-detail
-   **Refers To**: Quote (the master object)

### RecommendationAggregate

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Summary data about revenue recommendations for this quote, including the total number of recommendations, the estimated revenue impact, and a breakdown by recommendation type.

### RecommendationSummary

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: An AI-generated summary of revenue recommendations for this quote. Describes the key recommendations and estimated revenue impact in natural language.
