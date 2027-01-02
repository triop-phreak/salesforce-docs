---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8076cef92f96e6ca1516f1ef8f2262668329cbab26699c0fcb73e7f9550a64fc
title: ConnectApi.SequencesAssignmentInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-sequences-assignment.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-sequences-assignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20ffea6a09f6910c49fbe8c8af7a6c65ba1d135ec5f7186335f235b21ace5ae9
products:
  - Revenue Cloud
---

# ConnectApi.SequencesAssignmentInputRepresentation

The details of the target objects to which the sequence pattern values are assigned.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`sequencePolicyId`|String|ID of the sequence policy.|Optional|65.0|
|`shouldPublishPlatformEvent`|Boolean|Indicates whether to publish a platform event when a sequence is assigned to a target record (`true`) or not (`false`).|Optional|65.0|
|`targetObjectIds`|List\<`String`>|List of records to which the sequence pattern values are assigned.|Required|65.0|

