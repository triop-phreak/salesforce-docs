---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a8e460c8ab9a914af847738d255b4e4b1ce62020d1a0c47692ff16dc071e913
title: New Connect in Apex Class in Benefit Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_aps_benefit_mgmt_connect_in_apex.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_aps_benefit_mgmt_connect_in_apex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02c705bbe16d7c1399bf7c9a540370fab65e37d8121257f4fcef2df8ae8e6aa6
description: This Connect in Apex class is new.
products:
  - Cross Cloud
release: "264"
---
# New Connect in Apex Class in Benefit Management

This Connect in Apex class is new.

## Benefit Management

These new methods are in the `ConnectApi.IntegratedEligibilityConnect` class.

Create, update, or read benefit application data

Use the `manageApplicationData(integratedEligibilityApplicationDataInputRepresentation)` method.

New input class: `ConnectApi.IntegratedEligibilityApplicationDataInputRepresentation`

New output class: `ConnectApi.IntegratedEligibilityApplicationDataOutputRepresentation`

Evaluate eligible benefits

Use the `evaluateBenefits(integratedEligibilityBenefitsInputRepresentation)` method.

New input class: `ConnectApi.IntegratedEligibilityBenefitsInputRepresentation`

New output class: `ConnectApi.IntegratedEligibilityBenefitsOutputRepresentation`

Calculate benefit amounts

Use the `calculateBenefitAmounts(integratedEligibilityBenefitAmountsInputRepresentation)` method.

New input class: `ConnectApi.IntegratedEligibilityBenefitAmountsInputRepresentation`

New output class: `ConnectApi.IntegratedEligibilityBenefitAmountsOutputRepresentation`