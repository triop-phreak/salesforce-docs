---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fdb0370c7865aa7dd57c00f85b0750ab898b9d36db665971c41db4dc55e4f71
title: ConnectApi.OrganizationSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-organization.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-organization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba42817cca39135dcdac96b307df29776d664152a30a01b845832fff7068906a
products:
  - Salesforce Platform
---

# ConnectApi.OrganizationSettings

Org settings.

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`accessTimeout`|Integer|Amount of time after which the system prompts users who have been inactive to log out or continue working.|28.0|
|`features`|[`ConnectApi.Features`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-features.md)|Information about features available in the org.|28.0|
|`maintenanceInfo`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.MaintenanceInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-maintenance-info.md)>|Information about a list of upcoming scheduled maintenances for the org.|34.0|
|`name`|String|Org name.|28.0|
|`orgId`|String|18-character ID for the org.|28.0|
|`userSettings`|[`ConnectApi.UserSettings`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-usersettings.md)|Information about the org permissions for the user.|28.0|

