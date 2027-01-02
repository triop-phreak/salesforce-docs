---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 490413bf597bd69870b2a64eb1c52c79cce6c37cdf4c58bbefcffdca6d7a035d
title: TenantSecurityPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecuritypolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritypolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a1c6de798b94bcf414ecc91f34d6626ee83e8ac7b541d1b223724aff5912d63
products:
  - Salesforce Platform
---
# TenantSecurityPolicy

Stores security policies created and deployed in Security Center. For more information, see [Define and Deploy Security Policies](https://help.salesforce.com/s/articleView?id=xcloud.security_center_deploy_policies.htm&type=5).

## Version

Introduced in API version 54.0.

This object is available to Security Center subscribers in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is read/write.

## Fields

### ApiName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The API name of the policy. This field is unique within your organization.

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the policy.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the policy.

### PolicyData

- **Type:** textarea
- **Properties:** Create, Update
- **Description:** The policy details contained in JSON format.

### PolicyIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of this policy. Contains a unique virtual key from child to parent.

### PolicyType

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The type of policy. For example, Health Check Baseline.

### SourceRowIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the policy that is applied to the tenant. This value is specific to the org that owns this record.

### Status

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The status of the policy. For example, the policy is active or inactive.

### Version

- **Type:** int
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The version of the policy.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TenantSecurityPolicyChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TenantSecurityPolicyFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TenantSecurityPolicyHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TenantSecurityPolicyOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TenantSecurityPolicyShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

