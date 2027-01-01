---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63ec897b370e86a6bcc780d2dd83e75a07b081d7cebc5e732ba6e367489d869a
title: Create a Pricing Rules Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_pricing_rules_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_rules_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef58393642ddc690d47ab0576c4a04b19d4322d624132b245ac4ca85e48c36fc
description: To use a pricing matrix, you must create a pricing rules workflow, or flow.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Pricing Rules Flow

To use a pricing matrix, you must create a pricing rules workflow, or flow.

1. From Setup, in the **Quick Find** box, enter Flow.
2. Click **Flows**.
3. Click **New Flow**.
4. Add a custom action.
    
    1. Scroll down to Apex.
    2. Drag **vlocity\_cmt\_\_CustomAction** onto the flow.
    3. Enter the following information:
        
        - **Name** is the flow name, in this example, Pricing Initialization.
        - On the Inputs tab, from the **Target** picklist, select **className**.
        - In the **Source** box, enter PricingInitialization.
    4. Click **OK**.
    5. Click **Set As Start Element**.
    
    ![Set As Start Element](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_flow_setasstartelement.jpg)
5. Add a rule action.
    1. From the Apex section, drag **vlocity\_cmt\_\_RuleAction** onto the flow.
    2. Enter the following information:
        
        - **Name** is the rule action name, in this example, Quantity Order Pricing.
        - From the **Target** picklist, select **ruleName**.
        - In the **Source** box, enter the rule name, in this example Quantity Order Pricing.
        - Click **Add Row**.
        - From the **Target** picklist, select **ruleType**.
        - In the **Source** box, enter Pricing.
        - Click **Add Row**.
        - From the **Target** picklist, select **doCommit**.
        - In the **Source** box, enter {!$GlobalConstant.True}.
    3. Click **OK**.
6. Connect the custom action and the rule action.
    
    ![Custom Action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_flow_pricingrulesflow_begin.jpg)
7. Click **Save**.
8. In the **Flow Properties** dialog box, enter the **Name**, in this example, Pricing Rules Flow.
9. Click **OK**.