---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61666c90d2b40e33a8e02c94082b63119ff246b641dbdd79eea7a1e8e027f1b4
title: Set Up Multi-Subscribers in Revenue Cloud for Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_multi_subscribers_in_revenue_cloud_for_communications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_multi_subscribers_in_revenue_cloud_for_communications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5dacc13bf934ca1680205b8b80f80656226905e695bcb7df13c3a8e0f3bbd63
description: Manage quotes and orders across multiple subscribers or subscriber groups with Multi-Subscribers in Revenue Cloud for Communications. Assign permission sets, enable org settings, and add the Subscribers tab to a quote or order record page.
products:
  - Communications
release: "264"
---
# Set Up Multi-Subscribers in Revenue Cloud for Communications

Manage quotes and orders across multiple subscribers or subscriber groups with Multi-Subscribers in Revenue Cloud for Communications. Assign permission sets, enable org settings, and add the Subscribers tab to a quote or order record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud Advanced</td></tr></tbody></table>

## Assign Permission Sets

Assign the CME Sales Features permission sets to the standard users to use multi-subscribers feature.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20742e105">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20742e105 ">To assign permission set:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20742e105 ">
                <p>Assign Permission Sets</p>
                <p>AND</p>
                <p style="margin-bottom:0;">View Setup and Configuration</p>
              </td>

            </tr>
          </tbody>
        </table>

See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).

## Turn On Subscriber Based Quoting and Ordering

Give your users access to create and manage subscriber-based quotes and orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d20742e173">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20742e173 ">To turn on org settings:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20742e173 ">CME Sales Features</td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter Revenue Cloud for Communications, and then select **Revenue Cloud for Communications Settings**.
2. Turn on **Subscriber Based Quoting and Ordering**.

## Add and Customize Subscribers Tab on a Quote or Order Record Page

Help sales reps build subscriber-based deals by adding the Subscribers tab to a quote or order record pages by using Lightning App Builder. Customize the column fields that display on the Subscribers tab of a quote or order record page. Organize the columns that show in the View By Predefined Type menu on the Subscribers tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d20742e256">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20742e256 ">To add the Subscribers tab:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20742e256 ">CME Sales Features</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20742e256 ">To configure and organize column fields:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20742e256 ">Customize Application</td>

              </tr>
            </tbody>
          </table>

1. Go to a quote or order record page.
2. From the Setup menu, select **Edit Page**.
    
    The record page opens in the Lightning App Builder.
3. Add the Subscriber tab.
    1. Click the **Tab** component.
    2. Click **Add Tab** in the Tabs component properties.
    3. Select tab label as **Custom**, and enter Subscribers as the label.![Add Subscribers Tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/cme/add_subscribers_tab.png)
4. Assign the Recipient Wrapper component.
    1. Select the **Subscribers** tab.
    2. From the Components list, search for Recipient Wrapper.
    3. Drag the Recipient Wrapper component to the Subscribers tab.
    4. Select the **Recipient Wrapper** component on the canvas.
    5. Select **Subscriber** for the recipient type in the Recipient Wrapper component properties.![Assign Recipient Wrapper Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/resources-product/images/cme/assign_recipient_wrapper_to_subscriber.png)
5. Configure the column fields.
    1. Select the **Recipient Wrapper** component on the Subscribers tab.
    2. Under Display Fields, click **Select...** in the component properties.
    3. Move the fields to the **Selected** section to show on the Subscribers tab, and arrange them in your preferred order.
6. Organize the column fields.
    1. Select the **Recipient Wrapper** component on the Subscribers tab.
    2. Under Organise Fields, click **Select...** in the component properties.
    3. Move the fields to the **Selected** section to show in the View By Predefined Type menu and arrange them in your preferred order.
7. Save your changes and activate the record page.

#### See Also

- [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&language=en_US)
- [Activate Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&language=en_US)
- [Manage Multi-Subscribers in Revenue Cloud for Communications](https://help.salesforce.com/s/articleView?id=ind.comms_manage_multi_subscribers_in_revenue_cloud_for_communications.htm&language=en_US)