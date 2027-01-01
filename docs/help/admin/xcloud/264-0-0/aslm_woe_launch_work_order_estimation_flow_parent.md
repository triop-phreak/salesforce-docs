---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0366d747255989dca22c8753c89c7ebaf347270dc8eb7c3ce886a7618f02256
title: Launch Work Order Estimation Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_woe_launch_work_order_estimation_flow_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_launch_work_order_estimation_flow_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3bd8c6f7e5fc9d41dad5685a9fb15d3fecd5e6fa551edd91a84919e17f7afaf
description: You can launch the Work Order Estimation flow from various places in your org, such as an account, an asset, a work type group, a quote, or a work order.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Launch Work Order Estimation Flow

You can launch the Work Order Estimation flow from various places in your org, such as an account, an asset, a work type group, a quote, or a work order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6437e65">REQUIRED USER PERMISSIONS</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6437e68">&nbsp;</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="REQUIRED USER PERMISSIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d6437e65 ">To create and update custom quote:</td>

              <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d6437e68 ">
                <p>Omnistudio Admin</p>
                <p>AND</p>
                <p>Salesforce Pricing Admin</p>
                <p>AND</p>
                <p>Salesforce Pricing Manager</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Salesforce Pricing Design Time User</p>
              </td>

            </tr>
          </tbody>
        </table>

There are many ways to launch a flow to suit your requirements. Here are a few methods to launch the Work Order Estimation flow:

| Method | Description |
| --- | --- |
| Embed in a Lightning Page | To easily make a flow available to Lightning Experience or Salesforce app users, embed it in a Lightning page. For more information, see [Add a Flow to a Lightning Page](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_internal_lab.htm&type=5&language=en_US). |
| Create a Quick Action (Button) | Quick actions allow you to launch workflows and perform a series of actions with just a few clicks. To quickly initiate the Work Order Estimation flow, create a quick action (button) on a record page. For more information, see [Create a Quick Action to Launch the Flow.](https://help.salesforce.com/s/articleView?id=platform.ls_create_flow_action.htm&type=5&language=en_US) |
| Create a button | You can launch the Work Order Estimation flow from a custom button. For more information, see [Run an Autolaunched Flow from a Custom Button](https://trailhead.salesforce.com/content/learn/modules/autolaunched-scheduled-flows/run-autolaunched-flow-from-custom-button) and [Distribute the Flow with a Custom Button](https://trailhead.salesforce.com/content/learn/projects/flow_calculate/flow_calculate_implement). |
| Launch from Lightning Web Component (LWC) | Embed the Work Order Estimation flow within any Lightning Web Component using the Lightning flow component. This allows you to launch the flow seamlessly within the context of a custom component. For more information, see [Flow](https://developer.salesforce.com/docs/component-library/bundle/lightning-flow/documentation). |
| Launch from a Related List | You can launch the Work Order Estimation flow from list buttons in list views or related lists. This method opens the flow in a window. For more information, see [Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=platform.customize_enterprise.htm&type=5&language=en_US) and [Customize Related Lists](https://help.salesforce.com/s/articleView?id=platform.customizing_related_lists.htm&type=5&language=en_US). |
| Launch from Utility Bar | Add the Work Order Estimation flow to the utility bar. This allows you to launch the flow from any page within Salesforce. For more information, see [Display a Flow on Every Page in Your Salesforce Org](https://help.salesforce.com/s/articleView?id=platform.customizing_related_lists.htm&type=5&language=en_US). |
| Trigger from an Apex class | You can start a flow from an Apex class using the Flow.Interview class. This class lets you control flows, launch them, and work with flow variables using methods like getVariableValue. For more information, see [Starting Flow Interviews](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/flow_interview_class.htm). |

- **[Example: Add a Quick Action for Work Order Estimation to an Order](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_launch_work_order_estimation_flow_parent.htm&release=264.0.0&type=5)**  
    Check out how to add a quick action button on the Order object to start the Work Order Estimation flow.
- **[Example: Add a Quick Action for Work Order Estimation to an Account](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_launch_work_order_estimation_flow_parent.htm&release=264.0.0&type=5)**  
    Add a quick action button on the Account object to start the Work Order Estimation flow.
- **[Example: Add a Quick Action for Work Order Estimation to a Quote](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_launch_work_order_estimation_flow_parent.htm&release=264.0.0&type=5)**  
    Learn how to add a quick action button on the Quote object to start the Work Order Estimation flow.
- **[Example: Add a Quick Action for Work Order Estimation to a Work Type Group](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_launch_work_order_estimation_flow_parent.htm&release=264.0.0&type=5)**  
    Add a quick action button on the Work Type Group object to start the Work Order Estimation flow.
- **[Example: Add a Quick Action for Work Order Estimation to a Work Order](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_launch_work_order_estimation_flow_parent.htm&release=264.0.0&type=5)**  
    Add a quick action button on the Work Order object to start the Work Order Estimation flow.
- **[Example: Add a Quick Action for Work Order Estimation to an Asset](https://help.salesforce.com/s/articleView?id=xcloud.aslm_woe_launch_work_order_estimation_flow_parent.htm&release=264.0.0&type=5)**  
    Add a quick action button on the Asset object to start the Work Order Estimation flow.

## Example: Add a Quick Action for Work Order Estimation to an Order

Check out how to add a quick action button on the Order object to start the Work Order Estimation flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note In addition to the method described here, you can launch work order estimation in many other ways.

1. Create the Work Order Estimation button on the Order object.
    1. From Object Manager, find and select **Order**.
    2. Go to Buttons, Links, and Actions, and click **New Button or Link**
    3. Enter a label.
        
        For example, Work Order Estimation.
    4. Enter a name.
        
        For example, Work\_Order\_Estimation.
    5. For Display Type, select **Detail Page Button**.
    6. From the Behavior picklist, select **Display in new window**.
    7. From the Content Source dropdown, select **URL**.
    8. In the URL, use the Lightning\_App link with the c\_\_recordId parameter as the button link. The URL must follow this format:
        
        /lightning/n/<lightning\_app\_name>?c\_\_recordId=<order\_id>
        
        <order\_id>: Replace with the Order ID, based on where the flow is being launched from.
        
        <lightning\_app\_name>: Replace with the label of the Lightning app page where you’ve embedded the Work Order Estimation flow.
    9. To validate the format and structure of the URL, click **Check Syntax**.
    10. Save your changes.
        
        The Work Order Estimation button is created and appears in the list of buttons.
2. Add Flow Quick Action to the Order page.
    
    1. From the object management settings for Order, go to **Page Layouts**.
    2. Click **Order Layout**.
    3. In the Order Layout section, click **Buttons**.
    4. Drag the Work Order Estimation button to the Custom Buttons section under Order Detail.
    5. Save your changes.
    
    Whenever you open an Order page, the Work Order Estimation button is shown.

## Example: Add a Quick Action for Work Order Estimation to an Account

Add a quick action button on the Account object to start the Work Order Estimation flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note In addition to the method described here, you can launch work order estimation in many other ways.

1. Create the Work Order Estimation button on the Account Object.
    
    1. From Object Manager, in the Quick Find box, enter Account, and then select **Account**.
    
    1. Go to Buttons, Links, and Actions, and click **New Button or Link**
    
    1. Enter a label.
        
        For example, Work Order Estimation.
    
    1. Enter a name.
        
        For example, Work\_Order\_Estimation.
    
    1. For Display Type, select **Detail Page Button**.
    
    1. In the Behavior picklist, select **Display in new window**.
    
    1. From the Content Source dropdown, select **URL**.
    
    1. In the URL, use the Lightning\_App link with the c\_\_recordId parameter as the button link. The URL must follow this format:
        
        /lightning/n/<lightning\_app\_name>?c\_\_recordId=<account\_id>
        
        <account\_id>: Replace with the Account ID, based on where the flow is being launched from.
        
        <lightning\_app\_name>: Replace with the label of the Lightning app page where you’ve embedded the Work Order Estimation flow.
    
    1. To validate the format and structure of the URL, click **Check Syntax**.
    
    1. Save your changes.
        
        The Work Order Estimation button is created and appears in the list of buttons.
2. Add Flow Quick Action to the Account page.
    
    1. From the object management settings for Account, go to **Page Layouts**.
    
    1. Click **Account Layout**.
    
    1. In the Account Layout section, click **Buttons**.
    
    1. Drag the Work Order Estimation button to the Custom Buttons section under Account Detail.
    
    1. Save your changes.
    
    Whenever you open an Account page, the Work Order Estimation button is shown.

## Example: Add a Quick Action for Work Order Estimation to a Quote

Learn how to add a quick action button on the Quote object to start the Work Order Estimation flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note In addition to the method described here, you can launch work order estimation in many other ways.

1. Create the Work Order Estimation button on the Quote object.
    1. From Object Manager, in the Quick Find box, enter Quote, and then select **Quote**.
    2. Go to Buttons, Links, and Actions, and click **New Button or Link**
    3. Enter a label.
        
        For example, Work Order Estimation.
    4. Enter a name.
        
        For example, Work\_Order\_Estimation.
    5. For Display Type, select **Detail Page Button**.
    6. From the Behavior picklist, select **Display in new window**.
    7. From the Content Source dropdown, select **URL**.
    8. In the URL, use the Lightning\_App link with the c\_\_recordId parameter as the button link. The URL must follow this format:
        
        /lightning/n/<lightning\_app\_name>?c\_\_recordId=<quote\_id>
        
        <quote\_id>: Replace with the Quote ID, based on where the flow is being launched from.
        
        <lightning\_app\_name>: Replace with the label of the Lightning app page where you’ve embedded the Work Order Estimation flow.
    9. To validate the format and structure of the URL, click **Check Syntax**.
    10. Save your changes.
        
        The Work Order Estimation button is created and appears in the list of buttons.
2. Add Flow Quick Action to the Quote page.
    
    1. From the object management settings for Quote, go to **Page Layouts**.
    2. Click **Quote Layout**.
    3. In the Quote Layout section, click **Buttons**.
    4. Drag the Work Order Estimation button to the Custom Buttons section under Quote Detail.
    5. Save your changes.
    
    Whenever you open a Quote page, the Work Order Estimation button is shown.

## Example: Add a Quick Action for Work Order Estimation to a Work Type Group

Add a quick action button on the Work Type Group object to start the Work Order Estimation flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note In addition to the method described here, you can launch work order estimation in many other ways.

1. Create the Work Order Estimation button on the Work Type Group object.
    1. From Object Manager, in the Quick Find box, enter Work Type Group, and then select **Work Type Group**.
    2. Go to Buttons, Links, and Actions, and click **New Button or Link**
    3. Enter a label.
        
        For example, Work Order Estimation.
    4. Enter a name.
        
        For example, Work\_Order\_Estimation.
    5. For Display Type, select **Detail Page Button**.
    6. From the Behavior picklist, select **Display in new window**.
    7. From the Content Source dropdown, select **URL**.
    8. In the URL, use the Lightning\_App link with the `c__recordId` parameter as the button link. The URL must follow this format:
        
        /lightning/n/<lightning\_app\_name>?c\_\_recordId=<Work Type Group\_id>
        
        <Work Type Group\_id>: Replace with the Work Type Group ID, based on where the flow is being launched from.
        
        <lightning\_app\_name>: Replace with the label of the Lightning app page where you’ve embedded the Work Order Estimation flow.
    9. To validate the format and structure of the URL, click **Check Syntax**.
    10. Save your changes.
        
        The Work Order Estimation button is created and appears in the list of buttons.
2. Add Flow Quick Action to the Work Type Group page.
    
    1. From the object management settings for Work Type Group, go to **Page Layouts**.
    2. Click **Work Type Group Layout**.
    3. In the Work Type Group Layout section, click **Buttons**.
    4. Drag the Work Order Estimation button to the Custom Buttons section under Work Type Group Detail.
    5. Save your changes.
    
    Whenever you open a Work Type Group page, the Work Order Estimation button is shown.

## Example: Add a Quick Action for Work Order Estimation to a Work Order

Add a quick action button on the Work Order object to start the Work Order Estimation flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note You can launch work order estimation in several ways.

1. Create the Work Order Estimation button on the Work Order object.
    1. From Object Manager, in the Quick Find box, enter Work Order, and then select **Work Order**.
    2. Go to Buttons, Links, and Actions, and click **New Button or Link**.
    3. Enter a label.
        
        For example, enter Work Order Estimation.
    4. Enter a name.
        
        For example, enter Work\_Order\_Estimation.
    5. Select**Detail Page Button**as the Display type
    6. From Behavior, select **Display in new window**.
    7. Select**URL**as the content source.
    8. In URL, use the Lightning\_App link with the `c__recordId` parameter as the button link. The URL must follow this format:
        
        /lightning/n/<lightning\_app\_name>?c\_\_recordId=<Work Order\_id>
        
        <Work Order\_id>: Replace with the Work Order ID, based on where the flow launched from.
        
        <lightning\_app\_name>: Replace with the label of the Lightning app page where you embedded the Work Order Estimation flow.
    9. To validate the format and structure of the URL, click **Check Syntax**.
    10. Save your changes.
        
        The Work Order Estimation button is created and appears in the list of buttons.
2. Add a Flow Quick Action to the Work Order page.
    
    1. From the object management settings for Work Order, go to **Page Layouts**.
    2. Click **Work Order Layout**.
    3. In the Work Order Layout section, click **Buttons**.
    4. Drag the Work Order Estimation button to the Custom Buttons section under Work Order Detail.
    5. Save your changes.
    
    The Work Order Estimation button is added to all Work Order pages.

## Example: Add a Quick Action for Work Order Estimation to an Asset

Add a quick action button on the Asset object to start the Work Order Estimation flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note You can launch work order estimation in several ways.

1. Create the Work Order Estimation button on the Asset object.
    1. From Object Manager, in the Quick Find box, enter Asset, and then select **Asset**.
    2. Go to Buttons, Links, and Actions, and click **New Button or Link**.
    3. Enter a label.
        
        For example, enter Work Order Estimation.
    4. Enter a name.
        
        For example, enter Work\_Order\_Estimation.
    5. Select **Detail Page Button**as the Display type.
    6. From Behavior, select **Display in new window**.
    7. Select**URL** as the content source.
    8. In URL, use the Lightning\_App link with the `c__recordId` parameter as the button link. The URL must follow this format:
        
        /lightning/n/<lightning\_app\_name>?c\_\_recordId=<asset\_id>
        
        <asset\_id>: Replace with the Asset ID, based on where the flow is launched from.
        
        <lightning\_app\_name>: Replace with the label of the Lightning app page where you embedded the Work Order Estimation flow.
    9. To validate the format and structure of the URL, click **Check Syntax**.
    10. Save your changes.
        
        The Work Order Estimation button is created and appears in the list of buttons.
2. Add Flow Quick Action to the Work Type Group page.
    
    1. From the object management settings for Work Type Group, go to **Page Layouts**.
    2. Click **Asset Layout**.
    3. In the Asset Layout section, click **Buttons**.
    4. Drag the Work Order Estimation button to the Custom Buttons section under Asset Detail.
    5. Save your changes.
    
    The Work Order Estimation button is added to all Asset pages.