---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffb27d413b11add55425d4b79c3a07e7ee4a387ebc41409a3f48c348c284eb2a
title: "Prerequisites: Ramp Deals for Groups"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_set_up_ramp_deals_for_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_ramp_deals_for_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b2ea021c6e22e715a264608f922b8135726f571afa17cb5c087f546fd68b304
description: Complete these essential setup steps before configuring your highly recommended group-based ramp deals.
products:
  - Revenue Cloud
release: "264"
---
# Prerequisites: Ramp Deals for Groups

Complete these essential setup steps before configuring your highly recommended group-based ramp deals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license, the Revenue Cloud Advanced license, or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d192565e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d192565e79 ">To turn on the Ramp Deal for Groups in Quotes and Orders setting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d192565e79 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Revenue Settings**. Turn on both the Enable Groups in Quotes and Orders and the Clone Quotes and Orders settings.
2. Update your custom flows.
    - If you created a custom Product Discovery flow before Winter '25, clone the latest prebuilt Discover Products flow and customize it.
    - If you customized the Transaction Management pricing procedure before Winter '25, clone the latest prebuilt Revenue Cloud Default Pricing Procedure and customize it.
    - If you customized Product Configurator flows before Winter '25, clone the Default Product Configurator Flow and customize it.
3. In Setup, find and select **Revenue Settings**. Turn on Ramp Deals for Groups in Quotes and Orders.
4. Turn on Multiple Ramp Schedules Per Transaction.
    
    Sales reps can create up to 10 separate ramp schedules within a single quote or order. If you turn on this setting after ramp deals for groups are active, Transaction Management can't activate orders created between the two activations. Use a migration script to resolve those orders.
5. If your org uses a custom Discover Products flow and you want to enable upgraded group ramp support, complete these steps.
    1. From Setup, in the Quick Find box, enter Flows and select it.
    2. Open the custom Discover Products flow.
    3. Rearrange the nodes in the Discover Products flow.
        
        In your custom Discover Products flow, move the Ramped Group node so that it appears after the catalog selection node, and before the Product List node.
6. Configure the Select Ramp Segments node.
    1. Click the **Select Ramp Segments** node.
    2. Click the node again to open its settings.
    3. In Advanced, set the **Discover Products context** output variable.
    4. Save the node.
7. Update the **Product List** node settings.
    
    1. Click the **Product List** node.
    2. In Advanced, locate the **Revisited Screen Values** field.
    3. Change the value from **Use values from when the user last visited this screen** to **Refresh inputs to incorporate changes elsewhere in the flow**.
    4. Save the node.
    
    For instructions, see [Override Flow for Product Discovery](https://help.salesforce.com/s/articleView?id=ind.product_catalog_example_create_custom_flow_for_browsing_and_adding_products.htm&language=en_US).
8. [Add the Sales Transaction Line Editor component to quote and order page layouts](https://help.salesforce.com/s/articleView?id=ind.qocal_customize_transaction_line_editor.htm&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note The legacy Transaction Line Editor component doesn't support ramp deals for groups. Use the Sales Transaction Line Editor.

Configure the Sales Transaction Line Editor to show these fields:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d192565e300">Record type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d192565e303">Fields to show</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Record type" class="slds-cell-wrap" style="vertical-align:top;" headers="d192565e300 ">Quote line items and order products</td>

            <td data-label="Fields to show" class="slds-cell-wrap" style="vertical-align:top;" headers="d192565e303 ">
              <ul>
                <li>Start Date</li>

                <li>End Date</li>

                <li>Segment Type</li>

              </ul>
              <p>To identify ramped lines during testing, also show:</p>
              <ul>
                <li>Ramp Identifier</li>

                <li>Segment Identifier</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record type" class="slds-cell-wrap" style="vertical-align:top;" headers="d192565e300 ">Quote line groups and order product groups</td>

            <td data-label="Fields to show" class="slds-cell-wrap" style="vertical-align:top;" headers="d192565e303 ">
              <ul>
                <li>Start Date</li>

                <li>End Date</li>

                <li>Segment Type</li>

                <li>Is Ramped</li>

                <li>Quote Line Group Name or Order Product Group Name</li>

              </ul>
              <p style="margin-bottom:0;">Product and group name fields appear in the first column.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record type" class="slds-cell-wrap" style="vertical-align:top;" headers="d192565e300 ">Uplifts (optional)</td>

            <td data-label="Fields to show" class="slds-cell-wrap" style="vertical-align:top;" headers="d192565e303 ">Add Unit Price Uplift </td>

          </tr>
          <tr class="">
            <td data-label="Record type" class="slds-cell-wrap" style="vertical-align:top;" headers="d192565e300 ">Edit Ramp Schedule and View Ramp Details windows (optional)</td>

            <td data-label="Fields to show" class="slds-cell-wrap" style="vertical-align:top;" headers="d192565e303 ">Configure which fields appear in these windows.</td>

          </tr>
          <tr class="">
            <td data-label="Record type" class="slds-cell-wrap" style="vertical-align:top;" headers="d192565e300 ">During debugging or setup </td>

            <td data-label="Fields to show" class="slds-cell-wrap" style="vertical-align:top;" headers="d192565e303 ">
              <p>Add the <strong class="uicontrol">Ramp Identifier</strong> column to make debugging
                easier. </p>
              <p style="margin-bottom:0;">You can remove this field once you move to production.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Don't rename the Uplift formula-based pricing component. Renaming it causes the system to apply the uplift without showing the value in the price waterfall.