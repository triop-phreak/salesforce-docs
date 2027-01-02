---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 551712cd599999c7c58891cb3817e73afdb8f63fba5327099781562a1ec7e873
title: PromotionExecEvalGrpItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/global-promotions-management/standard-objects/sforce-api-objects-promotionexecevalgrpitem.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promotionexecevalgrpitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e0313fd2109ff52ddc7008ec553f3159afc63eeaf084d979adf4ce905c3e5e9
products:
  - Marketing
---

# PromotionExecEvalGrpItem

Represents either a promotion or a promotion group in a promotion execution evaluation group. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

The PromotionExecutionEvalGrp object is available in orgs that have the Promotion Evaluation and Execution setting enabled.

## Fields

### CurrentItemRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of promotion or the promotion group that the item record belongs to.

    This field is a polymorphic relationship field.

-   **Relationship Name**: CurrentItemRecord
-   **Refers To**: Promotion, PromotionExecutionEvalGrp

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
-   **Description**: The name of the promotion execution evaluation group item.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the owner of this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### ParentPromEvaluationGroupId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the parent execution evaluation group

    This field is a relationship field.

-   **Relationship Name**: ParentPromEvaluationGroup
-   **Refers To**: PromotionExecutionEvalGrp

### PreviousItemRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the promotion or promotion group that's sequenced before the current item.

    Salesforce automatically updates this field to maintain item order within an evaluation group. Don't manually edit this field because changes break the sequence and cause evaluation errors.

    This field is a polymorphic relationship field.

-   **Relationship Name**: PreviousItemRecord
-   **Refers To**: Promotion, PromotionExecutionEvalGrp

