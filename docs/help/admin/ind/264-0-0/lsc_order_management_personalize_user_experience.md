---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7797582feef48efdbe164ff5c04adb5dfcaef1116884bd100df5057f4af14ab1
title: Personalize User Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_personalize_user_experience.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_personalize_user_experience.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f011a04d4890e11f1e5da19d7c37d47164f0c0dbc870d0e93d00853b3df8de06
description: To create an intuitive field rep experience, customize Order Management's visual elements and actions.
products:
  - Life Sciences
release: "264"
---
# Personalize User Experience

To create an intuitive field rep experience, customize Order Management's visual elements and actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d80730e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d80730e66 ">To personalize the user experience:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d80730e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. To help field reps access the Quotes tab in iPad, add the Quote Tab in Life Sciences Commercial mobile app configuration. See [How to Enable User Tab Personalization](https://help.salesforce.com/s/articleView?id=000386841&type=1&language=en_US).
2. To show a quote's transaction summary, add the Transaction Summary component on the Quote record page. See [Customize Transaction Summary](https://help.salesforce.com/s/articleView?id=ind.qocal_customize_transaction_summary.htm&type=5&language=en_US).
3. To help field reps create quotes from the Account record page, create an action on the Account record page. See [Create a Lightning Component Action](https://help.salesforce.com/s/articleView?id=platform.lightning_component_actions_create.htm&type=5&language=en_US).
4. To help field reps create quotes from lists and filters, create a quick action. See [Set Up and Manage Quick Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management_setup.htm&type=5&language=en_US).
5. To help field reps create quoted orders without leaving the Transaction Line Editor, configure action buttons. See [Configure Action Buttons in Transaction Line Editor](https://help.salesforce.com/s/articleView?id=ind.qocal_configure_placement_of_action_buttons.htm&type=5&language=en_US).
6. To help field reps view and manage quote line items, add the Transaction Line Editor or Sales Transaction Line Editor to the page layout and customize the fields that the editor shows.
    
    To add pricing elements, such as Manual Line Discount or Header-Level Discount Distribution, as quote line items, configure the pricing element and then customize the quote line items. See [Pricing Elements](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_pricing_elements.htm&release=264.0.0&type=5 "Pricing elements are the fundamental building blocks used to construct a pricing procedure. Use these elements to define how Salesforce calculates and applies prices for quoted orders."). For example, for field reps to add free goods manually during quote creation and negotiation, add the Additional Free Item Quantity field in the Quote Line Item object. See [Add and Customize the Transaction Line Editor or Sales Transaction Line Editor](https://help.salesforce.com/s/articleView?id=ind.qocal_customize_transaction_line_editor.htm&type=5&language=en_US).
    
    Quote Line Group isn't supported on iPad. If you add a quote line group in the Transaction Line Editor or Sales Transaction Line Editor, the grouping isn't preserved or usable in iPads.
7. To give field reps quick access to quoted order data from the records they use most, configure your page layouts.
    
    1. In the Account page layout, add the Quotes related list.
    2. In the Visit page layout, add the Quotes related list.
    
    See [Add a Related List to an Object](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_add_related_list.htm&language=en_US&type=5).
8. Create open component actions for viewing quote line item, adding quote Line item, and generating PDF. See [Configure Life Sciences Workflow Actions](https://help.salesforce.com/s/articleView?id=ind.lsc_workflow_configure_actions.htm&type=5&language=en_US)
9. To make sure that field reps can see the fields they need, add relevant fields in Compact Layout for the Quote object. For example, give field reps the option to select currency when creating a quoted order by adding the Currency field in the Compact Layout. Make the fields that are required for your business as mandatory. See [Create Compact Layouts](https://help.salesforce.com/s/articleView?id=platform.compact_layout_create.htm&type=5&language=en_US).