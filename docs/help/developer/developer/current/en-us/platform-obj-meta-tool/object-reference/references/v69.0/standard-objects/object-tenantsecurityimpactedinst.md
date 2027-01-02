---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07ad3ea596a037d48a0e3df9a0d1a8bfef1b07c744c1feee3060ded64cb22b1b
title: TenantSecurityImpactedInst
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tenantsecurityimpactedinst.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityimpactedinst.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab0e6635edb8ba94dabf6fe88e82b556574dc7177ae84a98e8451e8272c1caee
products:
  - Salesforce Platform
---
# TenantSecurityImpactedInst

Represents a tenant, Salesforce org, or external system that a Security Center investigation identifies as affected. For more information, see [Threat Detection](https://help.salesforce.com/s/articleView?language=en_US&type=5&id=sf.real_time_em_threat_detection.htm). This object is available to Security Center subscribers in API version 66.0 and later.

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is read/write.

## Fields

### InstanceIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the affected tenant, org, or external system.

### InstanceType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of affected instance. An instance is a Salesforce org or an external system.
- **Possible values:**
  - **SalesforceOrg** — SalesforceOrg — Salesforce Org

### InvestigationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the TenantSecurityInvestigation associated with this impacted instance.

This field is a relationship field.
- **Relationship name:** Investigation
- **Relationship type:** relationship
- **Refers to:** [TenantSecurityInvestigation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityinvestigation.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the impacted instance.

