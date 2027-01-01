---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47bd076396b055ade37537053ff8763cd651453ef4e8c50b1e8bb9d23cfc3193
title: Changed Connect in Apex Input Classes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_insurance_changed_connect_in_apex_input_classes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_changed_connect_in_apex_input_classes.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d36f17e5a709d58ed9db2b187250f4d5f225c2b358db84d41fecfc39b5fec8f5
description: Learn more about the new and changed properties in the existing input classes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Changed Connect in Apex Input Classes

Learn more about the new and changed properties in the existing input classes.

## Insurance Brokerage

This input class have this changed property.

ConnectApi.InsurancePolicyBulkRenewInputRepresentation

`sameCarrier`—This property is deprecated in API version 66.0 and later.

ConnectApi.InsurancePolicyRenewInputRepresentation

`sameCarrier`—This property is deprecated in API version 66.0 and later.

## Insurance Claims Management

These input classes have these new properties.

ConnectApi.CalculateAdjustmentsInputRepresentation

`benefitName`—Name of the specific benefit or sub-coverage that's associated with the coverage, as defined in the product attribute mapping.

ConnectApi.ClaimInputRepresentation

`claimLossDate`—Date when the loss occurred. This parameter doesn't accept time of incident. To specify both the date and time of loss, use the `lossDate` parameter.

ConnectApi.InsPolicyLmtCurrentStandingsInputRep

`trackingDate`—Date on which the standing is calculated.