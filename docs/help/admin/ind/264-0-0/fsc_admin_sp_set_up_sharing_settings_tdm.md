---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 409d24588b2c9eb509d6b4fe6bd2ea7bb875bc4e8126623dff065f8f2d8755ae
title: Set Up Sharing Settings for Transaction Dispute Management Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_sp_set_up_sharing_settings_tdm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_sp_set_up_sharing_settings_tdm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a481b45508ff77e8736ed8a23e93527beb135af779c5ab0b6dd81b8338acb47
description: Give your users read access to the records that the dispute intake form uses, so that they can submit a dispute request and create a case.
products:
  - Financial Services
release: "264"
---
# Set Up Sharing Settings for Transaction Dispute Management Service Process

Give your users read access to the records that the dispute intake form uses, so that they can submit a dispute request and create a case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131209e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131209e75 ">To create or update sharing settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131209e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. In the Organization-Wide Defaults section, click **Edit**.
3. Set the Default Internal Access for these objects to **Public Read Only**.
    
    - Product
    - Catalog
    - Product Component Group
    - Product Component Group Override
    - Product Configuration Flow
    - Product Configuration Flow Parameter
    - Omni DataPack
    - Omni Data Transformation
    - Omni Process
    - OmniScript Saved Session
    - Omni UI Card
    - Omni Global Auto Number
    - Dispute
    - Sender Email Address
    - Service Catalog Request
4. Save your changes.