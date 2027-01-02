---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d072abe23917545646ee7f1afb35be2eccee46fc0c78aad9b38078c1a8a20dd
title: TenantSecurityPolicyDeployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tenantsecuritypolicydeployment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritypolicydeployment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da0f630faed9299713a29a40cc8a939e2c7cabf271dd62c6df119adb326826aa
products:
  - Salesforce Platform
---
# TenantSecurityPolicyDeployment

Stores the status of deployments of a Security Center policy on a tenant. For more information, see [Define and Deploy Security Policies](https://help.salesforce.com/s/articleView?id=xcloud.security_center_deploy_policies.htm&type=5). This object is available to Security Center subscribers in API version 54.0 and later.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is read/write.

## Fields

### DeploymentDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date the deployment was triggered.

### DeploymentStatus

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The status of the deployment. For example, Not Deployed, Processing, Deployed, or Failed.

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the deployment status.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the deployment.

### PolicyIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the TenantSecurityPolicy entity.

### StatusDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date that the status of the deployment was provided.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant for which the policy was deployed.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TenantSecurityPolicyDeploymentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TenantSecurityPolicyDeploymentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TenantSecurityPolicyDeploymentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TenantSecurityPolicyDeploymentOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TenantSecurityPolicyDeploymentShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

