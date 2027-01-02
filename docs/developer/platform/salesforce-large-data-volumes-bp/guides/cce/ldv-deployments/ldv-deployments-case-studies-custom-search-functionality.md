---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f486bcbfcd9d89e1ea3babbaab9153854da2ee41baca6d369b6fd277c8ea69c
title: Custom Search Functionality
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-large-data-volumes-bp/guides/cce/ldv-deployments/ldv-deployments-case-studies-custom-search-functionality.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-case-studies-custom-search-functionality.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 97b69d548e9038ee36e26aca6dc7ab1a4bc11c68a674bdae5fd68c233a3b4fb7
products:
  - Salesforce Platform
---

# Custom Search Functionality

## Situation

The customer needed to search in large data volumes across multiple objects using specific values and wildcards. The customer created a custom Visualforce page that would allow the user to enter 1–20 different fields, and then search using SOQL on those combinations of fields.

Search optimization became difficult because:

-   When many values were entered, the `WHERE` clause was large and difficult to tune. When wildcards were introduced, the queries took longer.
-   Querying across multiple objects was sometimes required to satisfy the overall search query. This practice resulted in multiple queries occurring, which extended the search.
-   SOQL is not always appropriate for all query types.

## Solutions

The solutions were to:

-   Use only essential search fields to reduce the number of fields that could be searched. Restricting the number of simultaneous fields that could be used during a single search to the common use cases allowed Salesforce to tune with indexes.
-   De-normalize the data from the multiple objects into a single custom object to avoid having to make multiple querying calls.
-   Dynamically determine the use of SOQL or SOSL to perform the search based on both the number of fields searched and the types of values entered. For example, very specific values (i.e., no wild cards) used SOQL to query, which allowed indexes to enhance performance.

