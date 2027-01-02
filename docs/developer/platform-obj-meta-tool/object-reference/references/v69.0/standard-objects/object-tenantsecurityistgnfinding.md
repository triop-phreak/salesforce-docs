---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f942902f98d4bb8143c40ba338f636582dad208a55a8c7afd98adbb26fe20154
title: TenantSecurityIstgnFinding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tenantsecurityistgnfinding.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityistgnfinding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e66b7b31cc4bc315db7c624ba773f3181ad15194ea0090ef97f22ed18da35d2
products:
  - Salesforce Platform
---
# TenantSecurityIstgnFinding

Represents a finding associated with a security investigation in Security Center, linking a TenantSecurityInvestigation to a TenantSecurityFinding. For more information, see [Threat Detection](https://help.salesforce.com/s/articleView?language=en_US&type=5&id=sf.real_time_em_threat_detection.htm). This object is available to Security Center subscribers in API version 66.0 and later.

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is read/write.

## Fields

### DetectedFindingId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the TenantSecurityFinding associated with this investigation.

This field is a relationship field.
- **Relationship name:** DetectedFinding
- **Relationship type:** relationship
- **Refers to:** [TenantSecurityFinding](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityfinding.html)

### InvestigationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the TenantSecurityInvestigation associated with this finding.

This field is a relationship field.
- **Relationship name:** Investigation
- **Relationship type:** relationship
- **Refers to:** [TenantSecurityInvestigation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityinvestigation.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A unique, system-generated identifier for the TenantSecurityIstgnFinding record.

