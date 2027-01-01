---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 110c74b65419b71b6032a0e50b99ae951ef1e3edb33da32887b3be3071fb0dd4
title: Cancel Policy OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_cancel_policy_omniscript_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_cancel_policy_omniscript_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f89382fdc758f9d381a83ed23e821b92ff13c191d1c5d6804bca002237ea1648
description: "You can launch this OmniScript from the following applications, where it can be accessed by the types of users described:"
products:
  - Insurance
release: "264"
---
# Cancel Policy OmniScript

You can launch this OmniScript from the following applications, where it can be accessed by the types of users described:

- Broker Portal (Newport)
    
    Brokers and agents
- Customer Portal (Newport)
    
    End customers who own insurance policies
- Interaction Console (Lightning)
    
    Internal insurance agents and call center reps
- Vlocity Admin Lighting Experience (Newport)
    
    - Internal insurance agents
    - Vlocity admins

These OmniScripts now write to the native Financial Services Cloud Insurance Policy object instead of the Asset object. For more information, see [Financial Services Cloud Integration](https://docs.vlocity.com/en/financial-services-catalog-integration.html).

The OmniScript takes a policy Id and uses the InsPolicyService:getPolicyDetails service to retrieve data about the policy to be canceled. The OmniSript displays information about the policy and asks for a cancellation date.

![The cancellation effective date window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-2eb75071-db0b-3738-08f4-db02dbda37fe-en.png)

The OmniScript calls the InsPolicyService:prepareToCancelPolicy service, which calculates the refund owed to the customer upon cancellation. It displays information about the cancellation and provides a button the user can click to cancel the policy.

![The cancellation confirmation window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-555ee5dd-f1ed-b7e2-9ac0-58835dd3556e-en.png)

After the user clicks the button, the OmniScript calls the InsPolicyService:cancelPolicy service. The policy is canceled.