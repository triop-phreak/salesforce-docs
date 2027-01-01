---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8d59dfd9ec2c26309ed9a8aa38de9f62d5c9ef883d30c2b34e5eb4bac4ac8c8
title: Remove Drivers for Auto Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_remove_drivers_for_auto_business_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_remove_drivers_for_auto_business_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e048398c4be2462282a2f2fe99c5c8f2a2de1c098322706649f1fa9ac8d26afe
description: First, the OmniScript takes the policyId and uses the InsPolicyService:getInsuredItems service to retrieve data for the drivers included in this policy.
products:
  - Insurance
release: "264"
---
# Remove Drivers for Auto Business

First, the OmniScript takes the policyId and uses the InsPolicyService:getInsuredItems service to retrieve data for the drivers included in this policy.

A Vlocity Lightning Web Component (specifically extended for this purpose) displays the drivers and makes them available for users to select for removal.

A selected driver gets a half-border and a big blue dot.

![The Select Driver screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-626442b4-62bf-f4a5-4215-a7a8306ddf24-en.png)

The OmniScript uses the InsPolicyService:removeInsuredItem to remove the selected drivers.

A page displays the price change that will take effect when the driver is removed from the policy.

![The Your price changes screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-6e75b832-c5d5-f6f6-c274-03d874c0729c-en.png)

After the user clicks Remove Driver, a Data Mapper transforms the data and the InsPolicyService:createPolicyVersion service creates a new version of the existing policy, minus the removed drivers.

Finally, a confirmation page appears. It shows the key data that's changed for the policy.

![The confirmation screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-0359af33-49e0-6ee0-dba7-54dbbba60f4a-en.png)