---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61dc7e0b0590f0d37fb36312bb5591fc8b4d97ad3d6ade958c43829a62b89cfc
title: Create Consumption Alert
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-digital-wallet-consumption-alert.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-digital-wallet-consumption-alert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f348e7707ed030edf54fe016a473fa9ec7639ca4b3340c69c87bc44540996156
products:
  - Salesforce Platform
---

# Create Consumption Alert

Sends a notification to specified users when consumption for a card meets or exceeds a specified threshold. This object is available in API version 63.0 and later.

**Available in:** Enterprise Edition and Unlimited Edition orgs, or a Data One companion org of either edition, with Data 360 turned on.

## Supported REST HTTP Methods

**URI:** `/services/data/v63.0/actions/standard/createConsumptionAlert`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`alertTriggerType`|picklist|Required. The type of threshold that triggers the alert: `ThresholdPercent` or `ThresholdUnits`.|
|`alertTriggerValue`|int|Required. The numeric threshold that was crossed to trigger the alert.|
|`businessEnvType`|picklist|Required. The environment type of the org that triggered the usage: `Production` or `Sandbox`.|
|`cardDefinitionDeveloperName`|string|Required. The developer name for the Digital Wallet consumption card that you're raising an alert for. This name is often different from the display name. See Salesforce Help: [Change a Consumption Threshold for a Specific Card](https://help.salesforce.com/s/articleView?id=xcloud.wallet_change_threshold_specific_card.htm&language=en_US&type=5) for information on how to map the developer name to the card display name.|
|`recipientIds`|ID (array, max 1000)|Optional. The list of user IDs for the recipients being notified. Required when `sendNotification` is `true`.|
|`sendNotification`|boolean|Optional. If `true`, notifies recipients when the alert is created. If `false`, the alert is created without sending notifications. Defaults to `true`.|
|`usageModel`|picklist|Required. The buying model for the contract: `PrePurchased`, `PayGo`, `PreCommitted`, or `Unlimited`.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`isCreated`|boolean|Indicates whether the alert was created (`true`) or not (`false`). `Is Created` is `false` if the threshold specified isn’t exceeded by the provided consumption card. For example, the consumption card’s usage is at 12% but you attempted to trigger a consumption alert at 80%.|
|`message`|string|The explanation of why the alert wasn't created. When the alert is created, this field is empty.|

**See Also**  


-   [Compute Consumption Action](https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-digital-wallet-compute-consumption.md)
-   [*Salesforce Help*: Manage Consumption Threshold Alerts and Notifications](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_alerts_manage.htm)
-   [*Apex Reference*: sfdw Namespace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_sfdw.htm)
-   [*Object Reference*: TenantConsumptionAlert](https://developer.salesforce.com/docs/atlas.en-us.262.0.object_reference.meta/object_reference/sforce_api_objects_tenantconsumptionalert.htm)

