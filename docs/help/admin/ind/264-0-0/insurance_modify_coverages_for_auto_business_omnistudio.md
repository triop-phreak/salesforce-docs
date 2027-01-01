---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adbee5556dd74b3e162c909242eb3b871d56e4aef4dda06886f7a794f7212f67
title: Modify Coverages for Auto Business
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_modify_coverages_for_auto_business_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_modify_coverages_for_auto_business_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 706be2ff4900dd795b19ff53b25815b73cac348d313c7bb153bdb996bc00616f
description: You can modify the coverages on an existing insurance policy using an OmniScript.
products:
  - Insurance
release: "264"
---
# Modify Coverages for Auto Business

You can modify the coverages on an existing insurance policy using an OmniScript.

First, the OmniScript takes the policy Id of the policy the user wants to make changes to.

It uses the InsPolicyService:getInsuredItems service to retrieve data about all the drivers and vehicles already insured by this policy.

Then it uses the InsPolicyService:getPolicyDetails service to get coverage data for the policy.

The OmniScript uses the insOsMultiInstanceGrandchildren Vlocity Lightning Web Component to display the vehicles, drivers, and their coverages.

This Lightning Web Component lets users make changes to attribute values.

![The Let's modify your coverages screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-8226daa3-a59f-dce6-5f09-c3761ea36e6a-en.png)

![The limit attributes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-4e8a2505-ff02-88b2-62a0-b2564e37e906-en.png)

Users can also select and deselect optional coverages.

![The add optional coverages button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-1c9b5786-7240-52c1-c51a-42807f063ce6-en.png)

This page also shows the total new premium, the original premium, and other data. Each time the user makes a change to an attribute or optional coverage, the pricing here changes.

![The Modify Coverages button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-a5805f37-1024-9e3d-21ce-4043c9e3713c-en.png)

After the user clicks Modify Coverages, the OmniScript does the following behind the scenes:

1. An Omnistudio Data Mapper transform action gets the data ready to create a new version of the existing policy.
2. The InsPolicyService:createNewPolicyVersion service creates a new version of the policy that includes the new driver(s).
3. Payment information is updated.

Finally, a confirmation page appears. It includes the final pricing changes.

![The confirmation screen.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-4a607fcc-be30-e043-77e8-8fe36979f481-en.png)