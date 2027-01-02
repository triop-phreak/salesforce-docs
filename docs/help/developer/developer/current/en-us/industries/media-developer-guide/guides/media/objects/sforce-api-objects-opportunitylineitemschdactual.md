---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbb5d4a9f8f66040c8c1dc51cc08ce8df00d31f4461ba99264ab61fd31f7d7d0
title: OpportunityLineItemSchdActual
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/objects/sforce-api-objects-opportunitylineitemschdactual.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/sforce-api-objects-opportunitylineitemschdactual.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16cf337461b82129c83e905a2ccd11ef33b9e36403ae6719f4623a0b1bb6891f
products:
  - Media
---

# OpportunityLineItemSchdActual

Represents the information about the different amounts that are recognized across the lifecycle of an opportunity line item. This object is available in API version 64.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

**See Also**  


-   [*Object Reference for the Salesforce Platform*: OpportunityLineItemSchedule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_opportunitylineitemschedule.htm)

## Fields

### AdjustedAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Specifies the readjusted amount for the line item schedule. This field is available in API version 65.0 and later.

### BilledAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Specifies the amount that's invoiced for payment for the line item schedule.

### BookedActual

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Specifies the amount that's committed for the line item schedule.

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Three-letter ISO 4217 currency code associated with the record. Available only for organizations with the multicurrency feature enabled.
-   **Default value**: `USD`
-   **Possible values**:

    -   `ARS`—Argentine Peso
    -   `CNY`—Chinese Yuan
    -   `KRW`—Korean Won
    -   `RUB`—Russian Rouble
    -   `USD`—U.S. Dollar

### DeliveredAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: Specifies the amount that's actually delivered for the line item schedule.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The end date of the line item schedule. This field is available in API version 65.0 and later.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the record.

### OpportunityLineItemScheduleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The unique ID of line item schedule associated with the line item schedule actual. This field is a relationship field.
-   **Relationship Name**: OpportunityLineItemSchedule
-   **Refers To**: OpportunityLineItemSchedule

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of this record This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### RecordTypeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the record type associated to the record. This field is a relationship field.
-   **Relationship Name**: RecordType
-   **Refers To**: RecordType

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The start date of the line item schedule. This field is available in API version 65.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [OpportunityLineItemSchdActualFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [OpportunityLineItemSchdActualHistory](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [OpportunityLineItemSchdActualShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

