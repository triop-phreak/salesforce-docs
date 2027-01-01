---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c7c2ea4f6cd74fdbcd2bb432bcfd356e283a80f4fbe60743f55711cea391968
title: "Example: View Decision Explainer Log History"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/view_decision_explainer_log_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.view_decision_explainer_log_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f6f559b2554ef4f22a7b6868c5a85ba2d7201039ab582dee8ef8f1d6c67df0b
description: View the action log for the expression set that was run from the flow for a contact record.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Example: View Decision Explainer Log History

View the action log for the expression set that was run from the flow for a contact record.

The contact record page must have Decision Explainer Log History standard component added.

1. From the record page of a contact, go to the Discounted Gym Membership Offer section.
2. For Step Count, enter **35,000**.
    
    ![Sample value entered to trigger the flow from the contact record page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/trigger_flow.png)
3. Click **Calculate**.
    
    The Gym Fees field is populated with the output of the expression set that calculates the discounted gym fees based on the contact’s age and step count.
4. To see how the discounted fee amount was calculated, go to the Decision Explainer Log History component and, select the expression set run that returned the discounted fees.
    
    ![decision explainer log history list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/des_log.png)
5. Click **View**.
    
    Step-wise details of how the discounted gym fees were calculated for the contact record’s inputs are shown.
    
    ![Decision explainer log history details for the selected expression set run.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/des_step_wise_details.png)