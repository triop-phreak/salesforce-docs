---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c78d75bcd35236f7e2e51ddbaabacd0db8b5cee65ff72cc02e73bc4d97c861d
title: Configure Pricing Procedure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_slm_multilocation_configure_pricing_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_slm_multilocation_configure_pricing_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21d1394f2e433f554dd9663d04a56d02a67a40bc351798972fe4f4711150ed32
description: Update the context definition for your pricing procedure to make sure that it references the correct data structure for multi-recipient product discovery.
products:
  - Media
release: "264"
---
# Configure Pricing Procedure

Update the context definition for your pricing procedure to make sure that it references the correct data structure for multi-recipient product discovery.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56093e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56093e62 ">To create, update, and delete pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56093e62 ">Salesforce Pricing Design Time User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56093e62 ">To use pricing procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56093e62 ">Salesforce Pricing Run Time User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Pricing Procedures**.
2. Open **Product Discovery Pricing Procedure**.
3. Save the procedure with a new name.
4. Click **Edit**, and from the list of context definitions, select **MultiRecipientProductDiscovery**.
5. Activate the pricing procedure.