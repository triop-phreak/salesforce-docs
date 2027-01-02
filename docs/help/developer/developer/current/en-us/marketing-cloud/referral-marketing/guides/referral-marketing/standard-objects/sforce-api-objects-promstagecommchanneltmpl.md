---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 71ddb44036e3bc163411225c42c0f6a340838358288c9d678f4a67a54c957da6
title: PromStageCommChannelTmpl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/standard-objects/sforce-api-objects-promstagecommchanneltmpl.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/sforce-api-objects-promstagecommchanneltmpl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 28c8ad243d9260e30a270227c77c691f96f612673082d433353ca10ce0e5f444
products:
  - Marketing
---

# PromStageCommChannelTmpl

Represents a junction between promotion stage and communication channel template. This object is available in API version 63.0 and later. This object is available only for B2C referral programs.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `CommChannelTemplateId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The ID of the communication channel template associated with the promotion stage.

This field is a relationship field.

**Relationship Name:** CommChannelTemplate

**Refers To:** CommunicationChannelTemplate

### `InternalOrgUnitCommChannelId`

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the internal organization unit communication channel associated with the promotion stage.

This field is a relationship field.

**Relationship Name:** InternalOrgUnitCommChannel

**Refers To:** InternalOrgUnitCommChannel

### `LastReferencedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### `LastViewedDate`

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed this record or list view.

If this value is null, and \<parmname>LastReferenceDate\</parmname> is not null, the user accessed this record or list view indirectly.

### `Name`

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The name of the promotion stage communication channel template.

### `PromotionStageId`

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the parent promotion stage record.

This field is a relationship field.

**Relationship Name:** PromotionStage

**Relationship Type:** Master-detail

**Refers To:** PromotionStage (the master object)

