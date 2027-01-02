---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ee81d4afc61dfe8f34beef5631673ce20fe0a860f20e0ecf7d42029922cdf16
title: PromotionStageEmailTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/sforce-api-objects-promotionstageemailtemplate.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-objects-promotionstageemailtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ca2014211aad3c6a926a6f00ae23776bc0aedd38ea422d1089721a9bec30ba6
products:
  - Marketing
---

# PromotionStageEmailTemplate

Represents a junction between a promotion stage and an email template. When a referral promotion is created, an email template is associated with each stage of the promotion. You can customize the email template for each stage based on your company’s branding. This object is available in API version 59.0 and later. This object is available only for B2C referral programs.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `EmailCustomConfiguration`

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** The customized content of an email template.

### `EmailTemplateId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Required. The ID of the email template associated with the promotion stage.

This field is a relationship field.

**Relationship Name:** EmailTemplate

**Relationship Type:** Lookup

**Refers To:** EmailTemplate

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### `Name`

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The unique number of the promotion stage email template.

### `PromotionStageId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the promotion stage that the associated email template belongs to.

This field is a relationship field.

**Relationship Name:** PromotionStage

**Relationship Type:** Lookup

**Refers To:** PromotionStage

