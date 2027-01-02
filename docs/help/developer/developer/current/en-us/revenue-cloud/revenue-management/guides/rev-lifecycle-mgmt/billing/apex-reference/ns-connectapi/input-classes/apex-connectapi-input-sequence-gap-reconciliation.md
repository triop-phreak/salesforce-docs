---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5dcfb704731a7729fd41406890baa9ae78565ccafcf4b0b55099f81add960b22
title: ConnectApi.SequenceGapReconciliationInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-sequence-gap-reconciliation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-sequence-gap-reconciliation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0db7aee95e13b7c13fca20da2adcfb9911bc055971e4519910e95dca988becec
products:
  - Revenue Cloud
---

# ConnectApi.SequenceGapReconciliationInputRepresentation

The details of the input used to identify and reconcile gaps in sequence values based on the sequence policy or target object.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`sequencePolicyIds`|List\<`String`>|List of IDs of the sequence policies.|Required if the `targetObjects` property isn't specified. You must not specify both properties.|65.0|
|`targetObjects`|List\<`String`>|List of objects to which the policies are applied.|Required if the `sequencePolicyIds` property isn't specified. You must not specify both properties.|65.0|

