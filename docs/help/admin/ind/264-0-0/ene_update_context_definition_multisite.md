---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44ccec4fb03a1733fa5faac581174d838d3f650b827cf3bb769b535df0d56fa1
title: Update Product Discovery Pricing Procedure for Multisite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ene_update_context_definition_multisite.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ene_update_context_definition_multisite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f3ea43bb1dd0ce7ab24139fa8c0831ffe3732aaa52821603b3f89da44316a39
description: Update the product discovery pricing procedure to ensure it references the correct data structure for multi-recipient product discovery.
products:
  - Energy and Utilities
release: "264"
---
# Update Product Discovery Pricing Procedure for Multisite

Update the product discovery pricing procedure to ensure it references the correct data structure for multi-recipient product discovery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97554e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97554e70 ">To create user profiles and users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97554e70 ">Energy &amp; Utilities Cloud Features</td>

          </tr>
        </tbody>
      </table>

1. From the **App Launcher**, find and select **Pricing Procedures**.
2. Select **Product Discovery Pricing Procedure**.
3. Deactivate the pricing procedure.
4. Edit the procedure settings.
    1. Click **Edit**.
    2. From the list of context definitions, select **MultiRecipientProductDiscovery**.
5. Activate the pricing procedure.
    1. In the **Pricing Procedure Versions** section, click the version name you want to activate.
    2. Click **Save**.
    3. Activate the pricing procedure.