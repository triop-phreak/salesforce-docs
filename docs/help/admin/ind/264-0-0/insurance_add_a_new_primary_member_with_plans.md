---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 145dfdc12a90294f35512562818d341e81324ec9e33f3f183048bd49bfc65b41
title: Add a New Primary Member with Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_a_new_primary_member_with_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_a_new_primary_member_with_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a98b2687fa5013ed3b6acac0106a9998d52998cde863ea46fe231b8a71e212fc
description: You can add a new primary member who has not opted for any plans.
products:
  - Insurance
release: "264"
---
# Add a New Primary Member with Plans

You can add a new primary member who has not opted for any plans.

1. From an Account page, select the tab where you’ve configured the Enrollment Lightning Web Component, and then click **Add Member**.
2. In the Add Member Plan window, select the **Personal Information** tab and enter the required personal information.
3. Select the **Other Information** tab and enter the required information. If you want to view eligible plans for a specific group class, select a group class in the **Group Class** field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note You can’t change the group class that’s selected for the primary member and can't be changed while updating information later. The group class that you select for the primary member is automatically selected for the corresponding dependents, and you can’t change it.
4. Click **Next**.
5. Based on the group class selected in step 3, the plans are filtered from the list of contract group plans.
6. Select the **Plan Selection** field in each plan category and select any optional coverages you want, and then click **Next**.
    
    ![Add Member Plan window with Plan Selection and Coverages opted in](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/add_4.png)
7. To opt out of any plan, turn off **Opt-In**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note If you opt out of any plan, the corresponding dependent member can’t opt for that plan.
    
    ![Add Member Plan window with Opt in turned off for Plan Selection and Coverages](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/add_5.png)
8. Repeat these steps for each plan section, and then click **Add Member**.