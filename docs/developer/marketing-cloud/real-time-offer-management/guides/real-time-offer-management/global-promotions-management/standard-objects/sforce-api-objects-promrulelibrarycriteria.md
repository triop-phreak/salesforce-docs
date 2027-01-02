---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49500fb245699c8c6ea57d530bfe5cf350d8ef527611ab26f15e8d20073bef34
title: PromRuleLibraryCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/global-promotions-management/standard-objects/sforce-api-objects-promrulelibrarycriteria.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promrulelibrarycriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5604b3558a507b0cf3109645ed04f24fb126e0eed4fe7e026d92ba4a7b3823b9
products:
  - Marketing
---

# PromRuleLibraryCriteria

Represents conditions on products, categories, or attributes that exclude matching order lines from receiving promotions, even if other eligibility criteria are met.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### FilterCriteria

-   **Type**: textarea
-   **Properties**: Create, Update
-   **Description**: The list of items, such as products, brands, and categories, that are not eligible for promotions.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether this filter is applied during promotion evaluation.

The default value is `false`.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the promotion rule library criteria.

### RuleLibraryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the rule library whose promotions this filter applies to.

    This field is a relationship field.

-   **Relationship Name**: RuleLibrary
-   **Refers To**: RuleLibrary
