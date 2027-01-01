---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f907079d14d91ba86447d5bce5a9b18a3c600808486699194b267c71ca7ea32d
title: Configure Product Discovery Settings for Multisite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_configure_product_discovery_multisite.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_configure_product_discovery_multisite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b08290242580add9f1c53d0127bb634e9b625f44fef447daf04e0d8f05c15642
description: Update the Product Discovery settings to define the context definition and pricing procedures used during product selection.
products:
  - Energy and Utilities
release: "264"
---
# Configure Product Discovery Settings for Multisite

Update the Product Discovery settings to define the context definition and pricing procedures used during product selection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90570e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90570e70 ">To create user profiles and users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90570e70 ">Energy &amp; Utilities Cloud Features</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Product Discovery Settings, and then select **Product Discovery Settings**.
2. In the **Select Context Definition** section, select **MultiRecipientProductDiscovery** from the dropdown list.
3. In the **Select Pricing Procedure** section, select **Product Discovery Pricing Procedure** from the dropdown list.
4. In the **Select a Custom Flow for Browsing and Adding Products in Revenue Cloud** section, select the **MultiRecipient Product Discovery** flow.