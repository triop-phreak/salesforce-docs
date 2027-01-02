---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 82c4a3a33dd49a8857256f2277657a88bf537b527c769364d4a5795caff8f468
title: MuleSoft Government Cloud Data Control
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-community-manager/govcloud-data-control.md
canonical_url: https://docs.mulesoft.com/api-community-manager/govcloud-data-control
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 570d3d473bba3e82b745a1335fe1766af4faa2bec3be796f993e0adb1d8051cb
description: MuleSoft Documentation Site
products:
  - API Community Manager
latest: true
---
---
product: API Community Manager
---

# MuleSoft Government Cloud Data Control

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

> [!NOTE] Support for Mulesoft Government Cloud is available in the latest version of API Community
> Manager, but with limitations. For more information, see
> [Limitations](https://docs.mulesoft.com/api-community-manager/connectivity-govcloud#limitations).

Your MuleSoft Government Cloud organization can restrict the data entities exposed to its Salesforce
Experience Cloud API Community Manager instance.

Restrictions are defined on the Anypoint Platform organization management plane and applied at the
data bridge level.

Before defining the entities and restrictions, get an authorization token from the Anypoint Platform
identity services API endpoint `/accounts/login` by sending the username and password of a user with
the Organization Administrator permission.

To define the restricted data entities and the operations allowed on each, use the token to make the
API request to set a property in your Anypoint Platform organization.

Entities not listed in this configuration setting allow create, read, update, and delete operations.

Entities listed in this configuration setting allow only the listed operations, and all operations
not present in the permissions array are blocked. Attempting a blocked operation returns an HTTP 403
error.

## Example Request

This example API request enables all operations on the `AnypointApplication` entity but only the
read operation on the `AnypointCategory` entity:

curl --location --request PUT
'https://gov.anypoint.mulesoft.com/accounts/api/organizations/<ORG\_ID>' \\ --header 'Authorization:
Bearer <YOUR\_BEARER\_KEY>' \\ --header 'Content-Type: application/json' \\ --data-raw '{
"properties": { "acm": { "entities": { "AnypointApplication": { "permissions": \["create", "read",
"update", "delete"\] }, "AnypointCategory": { "permissions": \["read"\] } } } }}'

## Available Entities

- `AnypointApi`

- `AnypointApis`

- `AnypointApiCategory`

- `AnypointApiCategories`

- `AnypointApiFile`

- `AnypointApiGroupInstance`

- `AnypointApiGroupInstances`

- `AnypointApiGroupInstanceApiInstance`

- `AnypointApiGroupInstancesApiInstances`

- `AnypointApiGroupTier`

- `AnypointApiGroupTiers`

- `AnypointApiGroupTierLimit`

- `AnypointApiGroupTierLimits`

- `AnypointApiGroupVersion`

- `AnypointApiGroupVersions`

- `AnypointApiInstance`

- `AnypointApiInstances`

- `AnypointApiPage`

- `AnypointApiPages`

- `AnypointApiProduct`

- `AnypointApiProducts`

- `AnypointApiStat`

- `AnypointApiStats`

- `AnypointApiTier`

- `AnypointApiTiers`

- `AnypointApiTierLimit`

- `AnypointApiTierLimits`

- `AnypointApiVersion`

- `AnypointApiVersions`

- `AnypointApiVersionQuery`

- `AnypointApiVersionQueries`

- `AnypointApplication`

- `AnypointApplications`

- `AnypointApplicationOwner`

- `AnypointApplicationOwners`

- `AnypointAssets`

- `AnypointAssetCategories`

- `AnypointAssetVersions`

- `AnypointCategory`

- `AnypointCategories`

- `AnypointContract`

- `AnypointContracts`

- `AnypointContractOperation`

- `AnypointEnvironment`

- `AnypointEnvironments`

- `AnypointOrganization`

- `AnypointOrganizations`

- `AnypointResetClientOperation`

- `AnypointUser`

- `AnypointUsers`

- `CacheEvict`

- `ResetApplicationSecret`

- `RestoreApiContract`

- `RevokeApiContract`
