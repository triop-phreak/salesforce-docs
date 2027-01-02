---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b77eb136231909a8b143bbc1aca0a2b60a10786bc744eead05760ee017f539b
title: TenantSecurityIstgnTmlnEntry
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecurityistgntmlnentry.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityistgntmlnentry.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b96ee72c78dae51aec8773b0c762582efa734dda8cbcdcde54da9f57b07bc23
products:
  - Salesforce Platform
---
# TenantSecurityIstgnTmlnEntry

Represents a timeline entry that belongs to a security investigation in Security Center, linking a TenantSecurityInvestigation to a TenantSecurityTmlnEntry. For more information, see [Threat Detection](https://help.salesforce.com/s/articleView?language=en_US&type=5&id=sf.real_time_em_threat_detection.htm). This object is available to Security Center subscribers in API version 66.0 and later.

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is read/write.

## Fields

### InvestigationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the TenantSecurityInvestigation associated with this timeline entry.

This field is a relationship field.
- **Relationship name:** Investigation
- **Relationship type:** relationship
- **Refers to:** [TenantSecurityInvestigation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityinvestigation.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A unique, system-generated identifier for the TenantSecurityIstgnTmlnEntry record.

### TimelineEventId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the TenantSecurityTmlnEntry associated with this investigation.

This field is a relationship field.
- **Relationship name:** TimelineEvent
- **Relationship type:** relationship
- **Refers to:** [TenantSecurityTmlnEntry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritytmlnentry.html)

