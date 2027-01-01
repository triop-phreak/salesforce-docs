---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cae7775d67ac52a9ffbea16b98acd6a1a0d774ea70bbbe9f3d55b1ed10cf4ed0
title: Changed Connect in Apex Output Classes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_insurance_changed_connect_in_apex_output_classes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_changed_connect_in_apex_output_classes.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50fae068edfacd06ef96e080e5b1cb58a531257d6f05aeba5d62bb28ff7af855
description: Learn more about the new and changed properties in the existing output classes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Changed Connect in Apex Output Classes

Learn more about the new and changed properties in the existing output classes.

## Insurance Claims Management

These output classes have these new properties.

ConnectApi.ClaimOutputRepresentation

`claimLossDate`—Date when the loss occurred. This parameter doesn't show the time of incident.

ConnectApi.InsPolicyLmtCalcStandingNode

- `trackingEndDate`—End date of the duration period that’s used to calculate the current standing.
- `trackingStartDate`—Start date of the duration period that’s used to calculate the current standing.

ConnectApi.ProcessPolicyLimitsRepresentation

- `exceededAmount`—Amount that exceeds the remaining available policy limit in the specified limit currency.
- `exceededCount`—Count of coverage units beyond the policy’s allowed unit limit.