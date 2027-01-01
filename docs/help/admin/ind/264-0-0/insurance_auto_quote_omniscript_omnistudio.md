---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 545b835791f4382fa81bcda5a783dace7bbe0bba4f4c78d5e8ce7297e1e539ad
title: Auto Quote OmniScript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_auto_quote_omniscript_omnistudio.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_auto_quote_omniscript_omnistudio.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 198676c07dc720eb7a8b9f6713747ff8509965061e463d03e1376479e74452a2
description: Look under the hood of the Auto quote process with details of the quote OmniScript.
products:
  - Insurance
release: "264"
---
# Auto Quote OmniScript

Look under the hood of the Auto quote process with details of the quote OmniScript.

For details of the quoting flow for Commercial Auto products, see the [Commercial Quote Business Process](https://help.salesforce.com/s/articleView?id=ind.insurance_commercial_quote_business_process_omnistudio.htm&release=264.0.0&type=5 "We've created a quote business process for General Liability for you to examine, use as an example, and extend to create your own business processes for insurance.").

All our screenshots are currently in Lightning style. Your spin may look different because it's using the Newport style in the Broker Portal and Customer Portal.

The name of the auto quote OmniScript is:

- List name: **auto/Quote**
- OmniScript Name: **Auto Quote**

You can launch this OmniScript from the following applications, where it can be accessed by the types of users described:

- Broker Portal (Newport)
    
    For use by brokers and agents
- Interaction Console (Lightning)
    
    Internal insurance agent
- Vlocity Admin Lighting Experience (Newport)
    
    - Internal insurance agent
    - Vlocity admin

The process flow for this OmniScript looks like this:

![The process flow for this OmniScript.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-074eab9d-a1a7-de36-28c9-af77905e2434-en.png)

The Auto Quote OmniScript calls two other OmniScripts. The first of these is the ReusableDriverInput OmniScript. It has its own process flow, which looks like this:

![The the ReusableDriverInput OmniScript flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-7a006142-3021-9a7a-f6fb-972bd477fc58-en.png)

The second OmniScript called by the Auto Quote OmniScript is the ReusableVehicleInput OmniScript. Its process flow looks like this:

![The ReusableVehicleInput OmniScript flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/u-v/uuid-7c2df107-8bca-f7bf-a01b-0854ba73f7ed-en.png)

- **[How Auto Quote OmniScript Works](https://help.salesforce.com/s/articleView?id=ind.insurance_how_auto_quote_omniscript_works_omnistudio.htm&release=264.0.0&type=5)**  
    This section describes how someone who goes through the Auto Quote OmniScript to create a quote will see and interact with it.
- **[What's in Auto Quote OmniScript](https://help.salesforce.com/s/articleView?id=ind.insurance_whats_in_auto_quote_omniscript_omnistudio.htm&release=264.0.0&type=5)**  
    The Auto Quote is LWC Enabled. It's built using LWCs you can learn about in.Insurance Lightning Web Component UI Development Kit