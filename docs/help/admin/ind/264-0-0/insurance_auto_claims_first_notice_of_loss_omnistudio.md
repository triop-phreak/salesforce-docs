---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd1b32a2df6097eb5b1ecd1037efca9dbdde2cf34b7e3e19c4a0635f8d8f9a67
title: Auto Claims First Notice of Loss
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_auto_claims_first_notice_of_loss_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_auto_claims_first_notice_of_loss_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1e15d5b46cd78af2d0b7c4f83e35f787d637341ffe1b00ad80c9f4bf9f7c973
description: Car accidents happen. When they do, policyholders need to submit First Notice of Loss (FNOL) information to their insurers to start the claims process rolling. This application includes an auto FNOL OmniScript that does just this.
products:
  - Insurance
release: "264"
---
# Auto Claims First Notice of Loss

Car accidents happen. When they do, policyholders need to submit First Notice of Loss (FNOL) information to their insurers to start the claims process rolling. This application includes an auto FNOL OmniScript that does just this.

To show how to gather info about accidents, the auto FNOL OmniScript does these things:

- Gathers initial loss information
- Creates a claim record
- Runs rules
- Puts the claim into an adjuster's workflow

The Multi Auto Claim First Notice of Loss (FNOL) OmniScript name is:

- Type: **lwcauto**
- Subtype: **FNOL**
- Version name: **MultiAutoClaimFNOL**

The claims FNOL business process flow looks like this:

![The Claims FNOL business process flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-7f9bf656-4452-3a56-cdd6-0af758ffaadf-en.png)

- **[How First Notice of Loss Works](https://help.salesforce.com/s/articleView?id=ind.insurance_how_first_notice_of_loss_works_omnistudio.htm&release=264.0.0&type=5)**  
    Now let's step through the OmniScript the same way, as a user sees it.