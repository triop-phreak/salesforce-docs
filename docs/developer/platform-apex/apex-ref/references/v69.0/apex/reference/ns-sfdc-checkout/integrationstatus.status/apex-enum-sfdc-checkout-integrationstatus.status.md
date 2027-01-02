---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53a0d5317faf4247faca06f104ad684c9f407df909c02a5cfcb1c9a8e557bf60
title: IntegrationStatus.Status Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-sfdc-checkout/integrationstatus.status/apex-enum-sfdc-checkout-integrationstatus.status.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-sfdc-checkout-integrationstatus.status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cd72462c2ce1b26b741e4c5d08171776f32fdd734a110c49f90872d1c8eb48d
products:
  - Salesforce Platform
---

# IntegrationStatus.Status Enum

The IntegrationStatus.Status enum describes the status of the current integration.

## Enum Values

The following are the values of the `sfdc_checkout.IntegrationStatus.Status` enum.

|Value|Description|
|-----|-----------|
|`FAILED`|Indicates transient, unknown error, managed by the implementor. The buyer can retry this action.|
|`SUCCESS`|Indicates the integration executed successfully.|

