---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61c24ef946d6a53b6a21998b36686291f4cdabfdb632d480bfbf8845ed218801
title: Configure Story Object Settings for Claim History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_story_object_settings_for_claim_history_620255.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_story_object_settings_for_claim_history_620255.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9ce85d29d3d5b957348887654f95aca793d57260263a414e2314a8d80c043d7
description: Before you use Claim History, configure story object settings. Make sure each setting uses the correct Parent Object Name (Claim) and Story Object Lookup Field (vlocity_ins_fsc__ClaimId__c).
products:
  - Insurance
release: "264"
---
# Configure Story Object Settings for Claim History

Before you use Claim History, configure story object settings. Make sure each setting uses the correct **Parent Object Name** (Claim) and **Story Object Lookup Field** (vlocity\_ins\_fsc\_\_ClaimId\_\_c).

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Find **Story Object Configuration**, and then click **Manage** next to it.
3. Find and select a setting used for Claim History. For example, find **Claim\_TrackingEntry**, and then click **Edit** next to it.
4. For **Parent Object Name**, enter Claim.
    
    ![The Custom Settings for Story Object Configuration Detail.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_storyobjectconfigdetail_claimtrackingentry2_800.png)
5. For **Story Object Lookup Field**, enter vlocity\_ins\_fsc\_\_ClaimId\_\_c.
    
    ![The Story Object Lookup Field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/claims_storyobjectconfigdetail_claimtrackingentry.png)
6. Click **Save**.