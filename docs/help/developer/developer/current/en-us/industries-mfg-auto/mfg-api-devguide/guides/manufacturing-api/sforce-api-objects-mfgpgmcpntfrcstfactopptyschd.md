---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e50dc61d94d8368fb67fa6db42b67d2ca5616b9a9685f5207435ca7461eb1d3
title: MfgPgmCpntFrcstFactOpptySchd
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/sforce-api-objects-mfgpgmcpntfrcstfactopptyschd.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/sforce-api-objects-mfgpgmcpntfrcstfactopptyschd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7045651fe0566f1c018bc9d34e077b5bce22d6c0e23f86d2795cd307194517f8
products:
  - Manufacturing
---

# MfgPgmCpntFrcstFactOpptySchd

Represents a junction between the forecast and opportunity line item schedule objects, providing details on the relationship between forecast data and corresponding sales order schedules. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ManufacturingProgramComponentForecastFact

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Represents information about the generated manufacturing program forecast records.

### OpportunityLineItemSchedule

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Represents information about the quantity, revenue distribution, and delivery dates for a particular OpportunityLineItem
-   **Relationship Type**: Lookup
-   **Refers To**: OpportunityLineItemSchedule

### OpportunityLineItem

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Represents an opportunity line item associated with an Opportunity.
-   **Relationship Type**: Lookup
-   **Refers To**: OpportunityLineItem

### Opportunity

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Represents an opportunity, which is a sale or pending deal.
-   **Relationship Type**: Lookup
-   **Refers To**: Opportunity

### Product

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Represents Product on fact that is being converted to Oppotunity Line item
-   **Relationship Type**: Lookup
-   **Refers To**: Product2

