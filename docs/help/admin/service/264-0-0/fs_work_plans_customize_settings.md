---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fe523753a87e855fa67624de2909fb7e6758c056d4923ff2db85547fabfdbc5
title: Customizing Work Plans Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_work_plans_customize_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_work_plans_customize_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec938e5d6a730fdb83fb7c110de4da3a38c4b0b21d2f58be10c2de487e2cc7b0
description: Adjust work plans settings to accommodate your needs.
products:
  - Field Service
release: "264"
---
# Customizing Work Plans Settings

Adjust work plans settings to accommodate your needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

- Display the Work Plans Lightning web component on the work order or work order line item record page.
    
    - Add the related lists for your work steps and work plans to the page layout of the work order or work order line item.
    - Use the Lightning App Builder to add the component to the layout of the work order or work order line item record page.
    - Activate the record page to make it available to your Lightning Experience and mobile users by using the Activation function in the Lightning App Builder.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note
    
    If you haven’t already customized the work order or work order line item record page, the Work Plans component is added to the record page layout by default.
    
    The Work Plans component is also available for Experience Builder sites. To learn how to add it to your site’s page, see [Edit Pages and Components in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_edit_pages.htm&type=5&language=en_US).
- For the Work Plans Lightning web component and mobile app, create custom actions to display on the action menu of the work plan and work step records.
    
    - In Object Manager, go to Buttons, Links, and Actions and [create a new action](https://help.salesforce.com/s/articleView?id=platform.creating_object_specific_actions.htm&type=5&language=en_US) for the work plan or work step object.
    - Add the action to the page layout of the work plan or work step record. For the mobile app, add the action to Quick Actions in the Salesforce Classic Publisher.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note
    
    For an optimal experience with the Work Plans component, we recommend that you customize the action menu to display the Complete and Not Applicable actions first.
    
    The mobile app doesn’t support custom actions that are associated with mobile flows and lightning actions.
- Customize the fields displayed on the work plan and work step records. In the page layout of the work plans and work steps’ related lists, select the fields to display.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)
    
    Note For the information to appear properly on the Work Plans Lightning Web Component, we recommend that you first include these fields in the layout:
    
    - For work plans: Execution Order, Name, and Work Order Line Item
    - For work steps: Execution Order, Name, and Status
- In Object Manager, edit page layouts for the work plan template object. To display the standard New Work Plan Selection Rule screen to users, select the **New** button to show in the layout of the work plan selection rule related list. To display the enhanced New Work Plan Selection Rule screen, select the **New Rule** button.
- Adjust service reports to include work plans and work steps information. To do that, adjust your [service report template](https://help.salesforce.com/s/articleView?id=service.fs_customer_reports_settings.htm&release=264.0.0&type=5 "In Field Service, a service report summarizes a work order or service appointment in a PDF that your customers and team members can sign. To control what appears in your service reports, create service report templates.") to include work plans and work steps related lists information in reports. By default, work steps are grouped by work plan.

## Considerations for Work Plans

- Only standard fields are supported for work plan selection rules.
- When the user clicks the **Complete** button for a work step and the step is completed successfully, we assign the first status value from the Completed status category. If the work step gets paused, we assign the first status value from the Paused status category.
- In Process Builder, if you want to use objects related to work plans, enter w in the picklist to show them. Otherwise, Process Builder doesn’t list them.
- In work steps, predefined and custom global quick actions, custom object-specific actions defined on work order and work step objects, and field service mobile flows are supported.
    - For the mobile app, we support Create, Update, and Flow quick actions.
    - If a quick action or mobile flow fails to load for a work step, an error icon appears next to the step’s status icon. For actions showing errors, confirm that the action still exists and that it works on mobile. For flows showing errors, confirm that the user has Flow permissions.
- For the mobile app, we recommend that you create a page layout specific for mobile profiles when using work plans.
- If you have customizations such as validation rules or lookup filters that prevent the creation of a work step connected to a work plan, that work plan doesn’t auto-generate.
- Work plans can’t be auto-generated if the following two conditions are true:
    
    - The work orders are created and updated to set the Owner to be a Queue during Create by a Flow, Workflow, or similar automation.
    - The work plan template has an associated work plan template and work step.
    
    The Work Step object has a child relationship to Work Plans. Work Step doesn't have an Owner ID field and is derived only from the associated work plan. The auto-generation process validates the work step owner, checks if it can be assigned to a queue (which it can’t), and silently fails in the background. As a result, the work order is created without the work plan.

#### See Also

- [Introducing Lightning Web Components](https://developer.salesforce.com/docs/component-library/documentation/en/lwc)
- [Quick Actions](https://help.salesforce.com/articleView?id=platform.actions_overview.htm&type=5&language=en_US)
- [Flows](https://help.salesforce.com/articleView?id=platform.flow.htm&type=5&language=en_US)
- [Activate Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&type=5&language=en_US)
- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)
- [Manage Service Reports](https://help.salesforce.com/articleView?id=service.fs_set_up_customer_reports.htm&type=5&language=en_US)
- [Customize Related Lists](https://help.salesforce.com/articleView?id=platform.customizing_related_lists.htm&type=5&language=en_US)
- [Set Up and Manage Experience Cloud Sites](https://help.salesforce.com/articleView?id=experience.networks_overview.htm&type=5&language=en_US)