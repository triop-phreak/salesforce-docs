---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c58f915f17851f424fbff036e2f912d5ba56028498cdab176fae1441670b5ad3
title: StoreActionPlanTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/sforce-api-objects-storeactionplantemplate.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-objects-storeactionplantemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5c464d336b74c0a0e7aa416a215cb811f65ccaf0fc62f59240f7ea66558593a
products:
  - Consumer Goods
---

# StoreActionPlanTemplate

Associate an action plan template with a store. This object is available in API version 48.0 and later.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### ActionPlanTemplateId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of an action plan template item that is associated with a retail store.

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Final date of the association between an action plan template and a store.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Unique identifier for this association.

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Start date of the association between an action plan template and a store.

### StoreId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of the retail store for which the action plan template is defined.

## Associated Objects

This object has the following associated objects. Unless noted, they available in the same API version as this object.

-   **[StoreActionPlanTemplateFeed](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-feed.md)**: Feed is available for the object.
-   **[StoreActionPlanTemplateHistory](https://developer.salesforce.com/docs/industries/retail-api/guide/sforce-api-associated-objects-history.md)**: History is available for the object.

