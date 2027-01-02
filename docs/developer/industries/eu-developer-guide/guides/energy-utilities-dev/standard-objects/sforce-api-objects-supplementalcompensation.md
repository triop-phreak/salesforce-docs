---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1f417d657016b455c03d708759dba701f623c1c368144a85d3c56e4421202c3
title: SupplementalCompensation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-supplementalcompensation.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-supplementalcompensation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5add09496acfc8f76281f8c2162506f56ce7a246cb0941c9ce7db581bc5382f3
products:
  - Energy and Utilities
---

# SupplementalCompensation

Represents the meals or equivalent gifts awarded to the field service worker according to the labor laws and company policies. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CompensationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the service worker earned the supplemental compensation.

### Cost

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The cost of the supplemental compensation.

### DeliveryType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The method used to deliver the supplemental compensation to the field service worker.
-   **Possible values**:

    -   `On Pay Check`
    -   `Provided on site`
    -   `URL`

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the compensation.

### ExpirationDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when the coupon, URL, or gift receipt expires.

### GiftUrl

-   **Type**: url
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The link to the redeemable digital supplemental compensation.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the supplemental compensation earned by the field service worker.

### ServiceResourceCostRuleId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The service resource cost rule that calculates the cost of the supplemental compensation. This field is a relationship field.
-   **Relationship Name**: ServiceResourceCostRule
-   **Refers To**: ServiceResourceCostRule

### ServiceResourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The service resource who receives the supplemental compensation. This field is a relationship field.
-   **Relationship Name**: ServiceResource
-   **Refers To**: ServiceResource

### TimesheetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The timesheet associated with the shift in which the supplemental compensation was calculated or granted. This field is a relationship field.
-   **Relationship Name**: Timesheet
-   **Refers To**: TimeSheet
