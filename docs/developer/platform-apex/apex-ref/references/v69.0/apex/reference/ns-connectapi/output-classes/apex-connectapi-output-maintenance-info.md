---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e12df195516dc5571819ca9cdc70f9025bcd5275b0aae89dcf0fc8d4a2eb048
title: ConnectApi.MaintenanceInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-maintenance-info.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-maintenance-info.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cc0cc4fa82a325feec83db4310cb3113ecaf48b618411ab1dfb60b819779d22
products:
  - Salesforce Platform
---

# ConnectApi.MaintenanceInfo

Information about the upcoming scheduled maintenance for the organization.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`description`|String|Description of the maintenance.|34.0|
|`maintenanceTitle`|String|Title of the maintenance.|34.0|
|`maintenanceType`|[`ConnectApi.​MaintenanceType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapimaintenancetype)|Type of maintenance. Values are:<ul><li>`Downtime`—Downtime maintenance.</li><li>`GenerallyAvailable`—Generally available mode.</li><li>`MaintenanceAndAvailable`—​Maintenance with available mode.</li><li>`MaintenanceWithDowntime`—​Scheduled maintenance with downtime.</li><li>`ReadOnly`—Maintenance with read-only mode.</li><li>`ServiceAgreement`—Service agreement maintenance.</li></ul>|34.0|
|`message​EffectiveTime`|Datetime|Effective time when users start seeing the maintenance message.|34.0|
|`message​ExpirationTime`|Datetime|Expiration time of the maintenance message.|34.0|
|`scheduledEnd​Downtime`|Datetime|Scheduled end of downtime. `null` for `GenerallyAvailable` and `ReadOnly` maintenance types.|34.0|
|`scheduledEnd​MaintenanceTime`|Datetime|Scheduled end of maintenance. `null` for `Downtime` maintenance type.|34.0|
|`scheduledStart​Downtime`|Datetime|Scheduled start of downtime. `null` for `GenerallyAvailable` and `ReadOnly` maintenance types.|34.0|
|`scheduledStart​MaintenanceTime`|Datetime|Scheduled start time of maintenance. `null` for `Downtime` maintenance type.|34.0|

**See Also**  


-   [ConnectApi.OrganizationSettings](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-organization.md)

