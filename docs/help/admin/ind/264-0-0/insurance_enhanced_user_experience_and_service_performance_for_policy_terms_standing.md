---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 348b60b5e812b3bdbe84424429ac0bc6c07f8dcac184e2baf299b427f132c8fc
title: Enhanced User Experience and Performance for Policy Terms Standing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_enhanced_user_experience_and_service_performance_for_policy_terms_standing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_enhanced_user_experience_and_service_performance_for_policy_terms_standing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b625074201630debf164ade8bfe3239d9be76f6b8b96e0fecac73e68cc0d061d
description: We've enhanced the Policy Terms Standing card to show policy terms separately in Policy Details and Coverage Details sections. The Policy Details section displays terms standing at the policy level and policy coverage level without any participant or asset ID. The Coverage Details section shows the list of participants or assets that belong to the policyId and retrieves the current standings for the selected insuredId at the coverage level.
products:
  - Insurance
release: "264"
---
# Enhanced User Experience and Performance for Policy Terms Standing

We've enhanced the Policy Terms Standing card to show policy terms separately in Policy Details and Coverage Details sections. The Policy Details section displays terms standing at the policy level and policy coverage level without any participant or asset ID. The Coverage Details section shows the list of participants or assets that belong to the `policyId` and retrieves the current standings for the selected `insuredId` at the coverage level.

![View policy details and coverage details for an insured.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/rn_policytermsstandingnew.png)

We have also added new `PolicyParticipantId`, `PolicyCoverageId`, and `PolicyAssetId` parameters in InsPolicyTermsService:getCurrentStanding to improve the service performance and expand its usage in claims, insurance policies, and payments.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed package.