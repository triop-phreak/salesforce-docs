---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5bdd2c8fc98728ac13f8f7149a872aea9d8db70f4374c0558e44963e614bf5b
title: Create Lightning Page Tabs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/creating_flexipage_tabs.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.creating_flexipage_tabs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 566cad50befc0b48d3af0128158b062f5c16111f144a8bc57b0b7ef64c064135
description: Before you can include a Lightning app page in the Salesforce mobile app or in a Lightning app, you must create a custom tab for it.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create Lightning Page Tabs

Before you can include a Lightning app page in the Salesforce mobile app or in a Lightning app, you must create a custom tab for it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d128760e63">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d128760e63 ">To create and edit custom tabs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d128760e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

When you first activate an app page in the Lightning App Builder, a tab is created for the page as part of the activation process. You can also create a tab for the page manually in Setup before you activate it.

You can create a custom tab only for an App Page type of Lightning page.

1. From Setup, enter Tabs in the Quick Find box, then select **Tabs**.
2. Click **New** in the Lightning Page Tabs related list.
3. Choose a Lightning page for the tab.
4. Enter a label.
    
    This text is used as the display name for the Lightning page.
5. Select a tab style to set a color scheme and icon for the Lightning page tab.
6. Enter a description of the tab, if desired, and click **Next**.
7. Choose the user profiles the new custom tab is available for. In Salesforce Classic, the Default On and Default Off options for Lightning page tabs don’t work the same way as for other custom tabs. The Lightning page menu item appears for the selected profiles in Salesforce for Android and Salesforce for iOS whether you choose Default On or Default Off. Select the **Tab Hidden** option to hide the Lightning page for the selected profiles.
8. Click **Save**.

When creating a custom icon for your Lightning page tab, follow these image guidelines. The icon should:

- Be less than 10k in size
- Be 120 x 120 pixels
- Be a PNG with a transparent background
- Have a resolution of 72 dpi
- Not include a color background
- Not include outer shadows on the inner icon graphic