---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 915f1048030dc3558946dd227afeeda34c792a57533c4067cce9224776e988b9
title: ProrationPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/standard-objects/sforce-api-objects-prorationpolicy.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-prorationpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0dd290adc3abfb4f8857a37f7e900e60253176e8b5da91f1fd8bd2f914e64b7
products:
  - Revenue Cloud
---

# ProrationPolicy

Represents the proration policy associated with a Product Selling Model Option that determines how a product's price is calculated based on subscription duration or billing periods. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Fields

### ArePartialPeriodsAllowed

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether partial periods should be allowed for standard time periods. The default value is false.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the proration policy was last referenced.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The date the proration policy was last viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort
-   **Description**: The name of the proration policy.

### ProrationPolicyType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort
-   **Description**: The type of proration policy to be used. Possible values are `StandardTimePeriods`—Standard Time Periods

### RemainderStrategy

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort
-   **Description**: The type of remainder strategy to be used.

