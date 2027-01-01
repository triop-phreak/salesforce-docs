---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83ce9c55df830b2454fb74d7bead15aa134452e7215f4b0732504c63da5d89cf
title: Customize Financial Account and Account Layouts with Source System ID
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_ser_asst_customize_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_ser_asst_customize_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 907a6e56458e80115a06aa2551620008114647feaaa1e7d529bc0b0b4037bb2d
description: Update the Financial Account page layout to show the Source System ID field for records that exist in the core banking systems. This field shows the ID of the record and determines which account to pull data from in the core banking system. To help users quickly identify which core banking account the Salesforce record represents, add the Source System ID to the account search layout.
products:
  - Financial Services
release: "264"
---
# Customize Financial Account and Account Layouts with Source System ID

Update the Financial Account page layout to show the Source System ID field for records that exist in the core banking systems. This field shows the ID of the record and determines which account to pull data from in the core banking system. To help users quickly identify which core banking account the Salesforce record represents, add the Source System ID to the account search layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Financial Services add-on license or included in Agentforce 1 Financial Services Edition. Requires each user to have the Agentforce for Financial Services add-on to access the action.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d351142e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d351142e69 ">To create and edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d351142e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Customize the financial account page layout to show Source System ID.
    1. In Setup, go to **Object Manager**.
    2. In the Quick Find box, enter Financial Account, and then select **Financial Account**.
    3. In Page Layouts, click **Financial Account (Banking) Layout**
    4. In the Quick Find box, enter Source System ID.
    5. Drag the Source System ID field to the Information pane.
    6. Save your changes.
2. Customize the account search layout to show Source System ID in the search results list.
    1. In Setup, go to **Object Manager**.
    2. In the Quick Find box, enter Financial Account, and then select **Financial Account**.
    3. Select **Search Layouts**.
    4. To edit the layout, from the dropdown menu across from layout, select **Edit**.
    5. Move the **Source System ID**field from Available Fields to Selected Fields.
    6. Save your changes.