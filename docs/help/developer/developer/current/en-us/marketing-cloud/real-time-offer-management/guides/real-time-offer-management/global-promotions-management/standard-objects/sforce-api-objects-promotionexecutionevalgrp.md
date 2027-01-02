---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31cc69097fb24a5cd6961f44582bd436fa3463dd02793ed79a690baec6cd8a38
title: PromotionExecutionEvalGrp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/global-promotions-management/standard-objects/sforce-api-objects-promotionexecutionevalgrp.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promotionexecutionevalgrp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b20dbfb546f196383514f9e47d9e263af1e2981854e50a48fa054e95e6dffb76
products:
  - Marketing
---

# PromotionExecutionEvalGrp

Represents a collection of promotions that are evaluated for execution as a group. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

The PromotionExecutionEvalGrp object is available in orgs that have the Promotion Evaluation and Execution setting enabled.

## Fields

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the promotion execution evaluation group.

### DiscountType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The type of discount the promotions in the group offer.
-   **Possible values**:

    -   `CartDiscount`
    -   `CrossProductDiscount`
    -   `EligibleProductDiscount`

### EvaluationMethod

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The method in which the promotions in the promotion group are evaluted for execution.
-   **Possible values**:

    -   `FirstEligiblePromotion`
    -   `HighestDiscount`
    -   `Stacked`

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
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the promotion execution evaluation group.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PricingProcedureId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The pricing procedure associated with the promotion group.

    This field is a relationship field.

-   **Relationship Name**: PricingProcedure
-   **Refers To**: ExpressionSet

### RuleLibraryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The rule library asscociated with the promotion.

    This field is a relationship field.

-   **Relationship Name**: RuleLibrary
-   **Refers To**: RuleLibrary

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The status of the promotion execution evaluation group.
-   **Possible values**:

    -   `Active`
    -   `Deleted`
    -   `Draft`
    -   `Inactive`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PromotionExecutionEvalGrpShare](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

