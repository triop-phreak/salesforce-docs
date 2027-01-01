---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb946630eaae1ec751acefa9c38219710e652944a695db8d772f44943b2cc7c1
title: Add the Record Stage Overview Lightning Component to the Dispute Item Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_chargeback_tdm_add_record_stage_overview_lightning_component_to_dispute_item_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_chargeback_tdm_add_record_stage_overview_lightning_component_to_dispute_item_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5806acfdc38cbc01f264993857118cdbbd55192aaeddde3916159767f739bea
description: Give your dispute case owners a comprehensive view of the stages and the steps to be performed in the chargeback and second presentment processes.
products:
  - Financial Services
release: "264"
---
# Add the Record Stage Overview Lightning Component to the Dispute Item Record Page

Give your dispute case owners a comprehensive view of the stages and the steps to be performed in the chargeback and second presentment processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29802e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29802e69 ">To view the Record Stage Overview lightning component in the Lightning App Builder,
              and to add the lightning component to the dispute item record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29802e69 ">
              <p>Customize Application AND View Setup and Configuration</p>
              <p>AND</p>
              <p>Stage Management Design User</p>
              <p>AND</p>
              <p>Financial Services Cloud Standard</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29802e69 ">To access the Record Stage Overview lightning component on the dispute item record
              page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29802e69 ">
              <p>Stage Management User</p>
              <p>AND </p>
              <p>Financial Services Cloud Standard</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Financial Services Cloud Extension OR FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for Dispute Item, go to Lightning Record Pages.
2. Select **Dispute Item Record Page**.
3. Click **Edit**.
4. On the Components tab, locate the Record Stage Overview component and drag it onto the record page canvas.
5. Save your changes, and then activate the page, if necessary.
    
    The Record Stage Overview component shows a kanban view of the stages and the steps to be performed at each stage of the chargeback process.