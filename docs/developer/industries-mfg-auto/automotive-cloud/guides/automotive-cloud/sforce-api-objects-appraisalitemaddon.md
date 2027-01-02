---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3bc756b42143fcc0f11602f273b6bacc5c4b10abfa9473d6fa4fbcdd77cb03b7
title: AppraisalItemAddOn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/sforce-api-objects-appraisalitemaddon.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/sforce-api-objects-appraisalitemaddon.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5091c77e31292d1feceec215b91976b8276a73166f46f6eb6d37234512dc0e52
products:
  - Automotive
---

# AppraisalItemAddOn

Represents an add-on product, such as an accessory, that enhances or complements the appraised item. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `AppraisalItemId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The appraisal item that's associated with the appraisal item add-on. This field is a relationship field.
-   **Relationship Name**: AppraisalItem
-   **Relationship Type**: Master-detail
-   **Refers To**: AppraisalItem (the master object)

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### `Name`

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the appraisal item add-on.

### `Type`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of the appraisal item add-on. Possible values are: `Advanced Dashboard`, `Infortainment`, or `Premium Leather`.

### `UnitPrice`

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The unit price of the appraisal item add-on.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [AppraisalItemAddOnChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.

