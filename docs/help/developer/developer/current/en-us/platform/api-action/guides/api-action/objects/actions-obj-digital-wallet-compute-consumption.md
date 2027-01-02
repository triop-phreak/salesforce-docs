---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 971de1983766d78ec349e4266401dd51247e2a766b7c9f4a92f61e761c478a36
title: Compute Consumption Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-digital-wallet-compute-consumption.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-digital-wallet-compute-consumption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 474857e27a98938684a9f7f202358a7482d2d9f46c7256b958a16d1abae5aaeb
products:
  - Salesforce Platform
---

# Compute Consumption Action

Computes usage for all consumption cards. This object is available in API version 63.0 and later.

**Available in:** Enterprise Edition and Unlimited Edition orgs, or a Data One companion org of either edition, with Data 360 turned on.

## Supported REST HTTP Methods

**URI:** `/services/data/v63.0/actions/standard/computeConsumption`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`cards`|List\<sfdw.ConsumptionCard> (max 1000)|A list of Digital Wallet consumption cards that the action computed. Each item is an sfdw__ConsumptionCard record with usage, entitlement, and related alert data for one consumption card. The action returns zero to many cards.|

**See Also**  


-   [Create Consumption Alert](https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-digital-wallet-consumption-alert.md)
-   [*Salesforce Help*: Manage Consumption Threshold Alerts and Notifications](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_alerts_manage.htm)
-   [*Apex Reference*: sfdw Namespace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_sfdw.htm)
-   [*Object Reference*: TenantConsumptionAlert](https://developer.salesforce.com/docs/atlas.en-us.262.0.object_reference.meta/object_reference/sforce_api_objects_tenantconsumptionalert.htm)

