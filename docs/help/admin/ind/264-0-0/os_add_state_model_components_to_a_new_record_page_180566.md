---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6a8c47fdedaa097d73f8a71b87b5cb3d9a3c2a32f4bb596dde4843eae8a5675
title: Add State Model Components to a New Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_add_state_model_components_to_a_new_record_page_180566.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_add_state_model_components_to_a_new_record_page_180566.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4495be01241357b6b9bf5049acd527734a6756c4b5a46a3a6973bfe9ef59c7d
description: Salesforce provides special components for State Models that display states and rule results. Including these components in the record page for the base object is recommended. You can add them to a new record page.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Add State Model Components to a New Record Page

Salesforce provides special components for State Models that display states and rule results. Including these components in the record page for the base object is recommended. You can add them to a new record page.

To create the record page for the Report\_Card\_\_c object:

1. In Setup, in the Object Manager, in the Report\_Card\_\_c object, click **Lightning Record Pages**, then click **New**.
2. Click **Record Page**, then click **Next**.
3. In the **Label** field, type Report Card.
4. In the **Object** field, type Report and select **Report Card** from the list.
5. Click **Next**.
6. Click **Header and Right Sidebar**, then click **Finish**.
7. When you see the No Data for this Object window, click **OK**.
    
    The Report Card record page opens in the Lightning App Builder.
8. Drag a **Highlights Panel** component from the Components list to the top **Add Component(s) Here** rectangle on the page.
9. Drag a **Record Detail** component from the Components list to the left **Add Component(s) Here** rectangle on the page.
10. Scroll to the bottom of the Components list.
11. Drag a **Vlocity State Transition** component from the Components list to the left **Add Component(s) Here** rectangle on the page, and drop it immediately above the Record Detail component.
12. To use [Underwriting Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_underwritingworkflowrules_607457.htm&type=5&language=en_US) along with State Transition Rules, click the **Vlocity State Transition** component and change the **Get State Rules Class Name** value to `InsuranceRuleService`.Underwriting (Workflow) Rules
    
    To see how this component works, see [Workflow for Testing a State Model](https://help.salesforce.com/s/articleView?id=ind.os_workflow_for_testing_a_state_model_181837.htm&release=264.0.0&type=5 "Testing a State Model involves taking the \"happy path\" through the states, taking departures from this path, and testing every rule and action. If your State Model is especially complex, you can test it after creating all the rules, then test it again after creating the actions.").
13. Drag a **Vlocity Rules Log** component from the Components list to the right **Add Component(s) Here** rectangle on the page.
14. To use Underwriting Rules along with State Transition Rules, click the **Vlocity Rules Log** component and change the **Get Rules Log Class Name** value to `InsuranceRuleService`.Underwriting (Workflow) Rules
    
    The page canvas should look like this:
    
    ![The Highlights Panel component is across the top. The Vlocity State Transition component is in the middle on the left. The Vlocity Rules Log component is in the middle on the right. The Record Detail component is at the bottom on the left.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/reportcardpagecanvas.png)
15. Click **Save**. In the Page Saved window, click **Activate**.
16. On the Activation: Report Card page, click **Assign as Org Default**.
17. Click **Desktop and phone**, then click **Next**.
18. Click **Save**. Click **Back** to return to the Object Manager.

[Add the Base Object and State Field Names to the State Model Object](https://help.salesforce.com/s/articleView?id=ind.os_add_the_base_object_and_state_field_names_to_the_state_model_object_180665.htm&release=264.0.0&type=5 "The State Model object definition must reference the API names of all base objects and their state fields.")