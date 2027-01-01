---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52f7837822e91c89263b8d1c29775e0ccab6469ba019e0e6756f6ca1f808de8e
title: Update Assets to Reflect Changes by Using Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_assetize_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_assetize_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b0aebe3a3255ede2d0726f42e3ee5a02aea9eaf2645b359b49b94f4ae09129d
description: Update your assets after completing amendment, renewal, or cancellation changes to your quotes or orders. This process ensures that your assets accurately reflect modifications made to the asset lifecycle.
products:
  - Revenue Cloud
release: "264"
---
# Update Assets to Reflect Changes by Using Flows

Update your assets after completing amendment, renewal, or cancellation changes to your quotes or orders. This process ensures that your assets accurately reflect modifications made to the asset lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d210317e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210317e69 ">To amend, renew or cancel assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210317e69 ">
              <p>InitiateAmendment API, InitiateRenewal API, and InitiateCancellation API permission sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Sales Rep persona permissions</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210317e69 ">To open, edit, or create a flow in Flow Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210317e69 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210317e69 ">To activate object state definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210317e69 ">Assetize Order permission set</td>

          </tr>
        </tbody>
      </table>

Trigger the same flow you created and activated in [Automate the Creation and Update of Assets from Orders by Using Flows](https://help.salesforce.com/s/articleView?id=ind.qocal_automate_creation_and_update_of_assets.htm&type=5&language=en_US) to update your assets. Running this flow synchronizes your asset records with the final changes from your amendment, renewal, or cancellation transactions.