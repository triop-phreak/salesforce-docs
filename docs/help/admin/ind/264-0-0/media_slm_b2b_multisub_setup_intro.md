---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 843ac2c208df57dc7931244f54e30c13bacbe601a9b47cd90eaf5469560557f1
title: Set Up Multi-Subscribers in Subscriber Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_slm_b2b_multisub_setup_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_slm_b2b_multisub_setup_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6a38438b9d83001b088bef1affe27573cc4f3c894634704e166808d7b620273
description: Manage quotes and orders across multiple subscribers or subscriber groups with Multi-Subscribers in subscriber lifecycle management. Assign permission sets, enable org settings, and add the Subscribers tab to a quote or order record page.
products:
  - Media
release: "264"
---
# Set Up Multi-Subscribers in Subscriber Lifecycle Management

Manage quotes and orders across multiple subscribers or subscriber groups with Multi-Subscribers in subscriber lifecycle management. Assign permission sets, enable org settings, and add the Subscribers tab to a quote or order record page.

## Assign Permission Sets

Assign the CME Sales Features permission sets to the standard users to use multi-subscribers feature.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d88544e70">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88544e70 ">To assign permission set:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88544e70 ">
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
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d88544e138">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88544e138 ">To turn on org settings:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88544e138 ">CME Sales Features</td>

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
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d88544e221">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88544e221 ">To add the Subscribers tab:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88544e221 ">CME Sales Features</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88544e221 ">To configure and organize column fields:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88544e221 ">Customize Application</td>

              </tr>
            </tbody>
          </table>

1. Go to a quote or order record page.
2. From the Setup menu, select **Edit Page**.
    
    The record page opens in the Lightning App Builder.
3. Add the Subscriber tab.
    1. Click the **Tab** component.
    2. Click **Add Tab** in the Tabs component properties.
    3. Select tab label as **Custom**, and enter Subscribers as the label.![Add Subscribers Tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/resources-product/images/cme/add_subscribers_tab.png)
4. Assign the Recipient Wrapper component.
    1. Select the **Subscribers** tab.
    2. From the Components list, search for Recipient Wrapper.
    3. Drag the Recipient Wrapper component to the Subscribers tab.
    4. Select the **Recipient Wrapper** component on the canvas.
    5. Select **Subscriber** for the recipient type in the Recipient Wrapper component properties.![Assign Recipient Wrapper Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/resources-product/images/cme/assign_recipient_wrapper_to_subscriber.png)
5. Configure the column fields.
    1. Select the **Recipient Wrapper** component on the Subscribers tab.
    2. Under Display Fields, click **Select...** in the component properties.
    3. Move the fields to the **Selected** section to show on the Subscribers tab, and arrange them in your preferred order.
6. Organize the column fields.
    1. Select the **Recipient Wrapper** component on the Subscribers tab.
    2. Under Organise Fields, click **Select...** in the component properties.
    3. Move the fields to the **Selected** section to show in the View By Predefined Type menu and arrange them in your preferred order.
7. Save your changes and activate the record page.