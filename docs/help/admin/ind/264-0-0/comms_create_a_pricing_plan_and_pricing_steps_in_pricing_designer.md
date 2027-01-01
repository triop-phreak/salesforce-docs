---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6be494f963d0fc124a52680c6a4c9d56cef6fc369b4830523213b36eb2d1fc6
title: Create a Pricing Plan and Pricing Steps in Pricing Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_a_pricing_plan_and_pricing_steps_in_pricing_designer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_a_pricing_plan_and_pricing_steps_in_pricing_designer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9668c11e717992a2d1667f56fcb6a979ac54400c2bb8323feb5dacbdf916cb9c
description: Create a pricing plan in the Pricing Designer. A pricing plan is a sequence of steps with dependencies. Each step defines what happens in that step and is a process, function, or procedure. When the steps are called, input parameters send the necessary information. The logic in the step computes the results. Salesforce provides some functions, but you can extend and add new steps and new functions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Pricing Plan and Pricing Steps in Pricing Designer

Create a pricing plan in the Pricing Designer. A pricing plan is a sequence of steps with dependencies. Each step defines what happens in that step and is a process, function, or procedure. When the steps are called, input parameters send the necessary information. The logic in the step computes the results. Salesforce provides some functions, but you can extend and add new steps and new functions.

You can import and export pricing plans using DataPacks so that you can move pricing plans from one org to another.

At this time, there are no loops available in pricing plans. Also, conditional steps aren't supported. If you need conditional steps, you must include them inside a step in a function call.

You cannot reuse steps across pricing plans.

1. From the Vlocity Pricing Designer app, click the ![The down angle icon for the app navigation menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_nav_menu_icon_upc.png) menu button, and select **Pricing Plans**.
2. In the Pricing Plans list, click **New**.
3. In the New Pricing Plan dialog box, complete the following fields.
    
    - The **Pricing Plan Name** is the name of the pricing plan.
    - The **Code** is a unique code to identify the pricing plan.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
        
        Note
        
        Pricing plan codes are not case sensitive. For example, Cullen\_Plan is the same as CULLEN\_PLAN or cullen\_plan. Pricing plan codes must be unique. You cannot create two plans that use the same code.
    - The **Description** describes the pricing plan's purpose.
    - Select **Active** to activate the pricing plan.
    - In the **Effective From** boxes, enter the calendar date and time from which the pricing plan is effective. If you don't enter a date, the current date is set as the Effective Start Date. This field must have a set date.
    - In the **Effective Until** boxes, enter the calendar date and time at which the pricing plan is no longer effective. The end date can be empty, or you can select a date. The **Effective End Date** must be greater than or equal to **Effective Start Date**.
4. Click **Save**.
5. In the Pricing Plan Steps section, click **New** to add a step.
6. In the New Pricing Plan Step dialog box, enter the following fields.
    
    For example, the Default Pricing Plan uses DefaultPricingPlanImplementation and its methods, such as InitializePricingContext.
    
    - Name
    - Description
    - Implementation Name
    - Method Name
    - Sequence
    - Active
7. Complete the fields, and click **Save**.