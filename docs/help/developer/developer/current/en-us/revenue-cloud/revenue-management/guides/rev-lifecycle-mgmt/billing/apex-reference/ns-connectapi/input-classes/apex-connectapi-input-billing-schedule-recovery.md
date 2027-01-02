---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a32ae55eb3b98a0f05c22f0392d3edd17fc14d636fd6b12ce6183293f35388a
title: ConnectApi.BillingScheduleRecoveryInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-billing-schedule-recovery.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-billing-schedule-recovery.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eef73bda9cac11e09dceba522b1f51b6310caa339358708d0e336ab911def657
products:
  - Revenue Cloud
---

# ConnectApi.BillingScheduleRecoveryInputRepresentation

Input representation of the details of the billing schedules to recover the associated invoice.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`billing​Schedule​Ids`|List\<`String`>|IDs of the billing schedules to recover the invoice for. You can recover one billing schedule per API request.|Required|62.0|

