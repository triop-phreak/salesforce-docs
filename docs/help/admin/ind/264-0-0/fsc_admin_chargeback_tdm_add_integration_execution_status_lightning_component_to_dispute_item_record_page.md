---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a229127f9e6b2a42012bc5aa68cbe836656111c5ddecb5ee1d7245d554437a2
title: Add the Integration Execution Status Lightning Component to the Dispute Item Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_chargeback_tdm_add_integration_execution_status_lightning_component_to_dispute_item_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_add_integration_execution_status_lightning_component_to_dispute_item_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7810480f0e6e0036d7b65dfed40d02327d8c10cfa4e823f2186f8291b3d8de05
description: Show your dispute case owners the execution status of integration callouts. These callouts are added in the stage management plan to initiate chargeback and to review second presentment.
products:
  - Financial Services
release: "264"
---
# Add the Integration Execution Status Lightning Component to the Dispute Item Record Page

Show your dispute case owners the execution status of integration callouts. These callouts are added in the stage management plan to initiate chargeback and to review second presentment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d334962e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d334962e69 ">To view the Integration Execution Status lightning component in the Lightning App
              Builder, and to add the lightning component to the dispute item record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d334962e69 ">
              <p>Customize Application</p>
              <p>AND </p>
              <p>View Setup and
                Configuration</p>
              <p>AND</p>
              <p>Stage Management Design User</p>
              <p>AND </p>
              <p style="margin-bottom:0;">Financial
                Services Cloud Standard OR FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d334962e69 ">To access the Integration Execution Status lightning component on the dispute item
              record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d334962e69 ">
              <p>Stage Management User</p>
              <p>AND </p>
              <p style="margin-bottom:0;">Financial Services Cloud Standard OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for Dispute Item, go to Lightning Record Pages.
2. Select **Dispute Item Record Page**.
3. Click **Edit**.
4. On the Components tab, locate the Integration Execution Status component and drag it onto the record page canvas.
5. Save your changes, and then activate the page, if necessary.
    
    The Integration Execution Status component shows the status of each integration callout that’s defined in the chargeback process.