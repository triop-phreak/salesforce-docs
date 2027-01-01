---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3afdab67570f3fc58843c7113ccc61162d3b7717079e227a30be80b56673167c
title: Customize the Page Layouts with Source System ID for Transaction Dispute Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_customize_the_page_layouts_with_source_system_id.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_customize_the_page_layouts_with_source_system_id.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17a83b9ae4792ffbdfddb29d1126ec5b992b27694b4e40b5514a584333a9d07c
description: Add the Source System ID field to the Financial Account and Account page layouts. This field shows the ID of the record in the core banking system. The ID determines which account to pull data from in the core banking system.
products:
  - Financial Services
release: "264"
---
# Customize the Page Layouts with Source System ID for Transaction Dispute Management

Add the Source System ID field to the Financial Account and Account page layouts. This field shows the ID of the record in the core banking system. The ID determines which account to pull data from in the core banking system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d292486e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d292486e69 ">To create and edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d292486e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

The Financial Services Cloud managed package must be installed in Salesforce before you can complete these steps.

1. Update the page layouts.
    1. In Setup, go to **Object Manager**.
    2. In the Quick Find box, enter Financial Account, then select **Financial Account**.
    3. In Page Layouts, click **Financial Account (Banking) Layout**.
    4. In the Quick Find box, enter Source System ID.
    5. Drag the Source System ID field to the Information pane.
    6. Save your changes.
    7. Complete steps b through f for other Account and Financial Account page layouts.
2. Update the Source System ID field.
    1. From the App Launcher, find and select **Retail Banking**.
    2. From the Retail Banking app menu, click **Financial Accounts**.
    3. Update the Source System ID field for the financial accounts with your core banking system ID.