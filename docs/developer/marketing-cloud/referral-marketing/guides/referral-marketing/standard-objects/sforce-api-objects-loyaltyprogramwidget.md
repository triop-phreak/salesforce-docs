---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f2d7b757f8f57805553cbaf9bea8eb2e526a21acb0216328ed5d560daa3e715
title: LoyaltyProgramWidget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/sforce-api-objects-loyaltyprogramwidget.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-objects-loyaltyprogramwidget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1943eed0a880a5a3d69d3ca3d7227bc20847f4534b3989c540c4acc1623b4b91
products:
  - Marketing
---

# LoyaltyProgramWidget

Represents information about a widget that advocates use to enroll in the referral program and refer their friends This object is available in API version 59.0 and later. This object is available only for B2C referral programs.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CustomizedContent`

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** The details of a widget’s customizations.

### `Description`

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The description or the business use case of the widget.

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

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the widget.

### `OwnerId`

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The owner of the record.

This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### `ProgramId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** Required. The ID of the referral program that the widget belongs to.

This field is a relationship field.

**Relationship Name:** Program

**Relationship Type:** Lookup

**Refers To:** LoyaltyProgram

### `PromotionId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the promotion that the widget belongs to.

This field is a relationship field.

**Relationship Name:** Promotion

**Relationship Type:** Lookup

**Refers To:** Promotion

### `PromotionStageId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the promotion stage that the widget represents. The widget that marketing managers design when creating a referral promotion is associated with the Promotion Launched stage.

This field is a relationship field.

**Relationship Name:** PromotionStage

**Relationship Type:** Lookup

**Refers To:** PromotionStage

### `TemplateName`

**Type:** string

**Properties:** Create, Filter, Group, Sort

**Description:** Required. The name of the widget template used to create the widget.

### `TemplateVersion`

**Type:** int

**Properties:** Create, Filter, Group, Sort

**Description:** Required. The version of the widget template used to create the widget.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

[LoyaltyProgramWidgetShare](https://developer.salesforce.com/docs/marketing/referral-marketing/associated-objects/sforce-api-associated-objects-share.md): Sharing is available for the object.

