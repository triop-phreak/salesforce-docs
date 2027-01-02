---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81f4cbf47050358cf5da8d9b0e2759ce738e2013126c8b92aaa4b02de26e99f2
title: PromotionStageEmailTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/global-promotions-management/standard-objects/sforce-api-objects-promotionstageemailtemplate.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/sforce-api-objects-promotionstageemailtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aee03bbce9e4e9403e64c3df6e507969cd641396d2429e726384eb7f975702c9
products:
  - Marketing
---

# PromotionStageEmailTemplate

Represents a junction between a promotion stage and an email template. With Global Promotions Management, a promotion's launch email is associated with the promotion's Promotion Launched stage. You can customize the promotion launch email based on your company’s branding. This object is available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EmailCustomConfiguration

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The customized content of an email template.

### EmailTemplateId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the email template associated with the promotion stage.

    This field is a relationship field.

-   **Relationship Name**: EmailTemplate
-   **Relationship Type**: Lookup
-   **Refers To**: EmailTemplate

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
-   **Description**: The unique number of the promotion stage email template.

### PromotionStageId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the promotion stage that the associated email template belongs to.

    This field is a relationship field.

-   **Relationship Name**: PromotionStage
-   **Relationship Type**: Lookup
-   **Refers To**: PromotionStage

