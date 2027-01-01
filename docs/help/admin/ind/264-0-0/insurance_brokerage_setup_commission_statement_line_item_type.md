---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 268b8511abc5189c76afa824ad743d4eed2ad3157474aaf6553f75353f983e19
title: Configure Commission Statement Line Item Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_setup_commission_statement_line_item_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_setup_commission_statement_line_item_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5251664367bbcc73737fb8577f47839ba7c26c77c332e4599f162958bcee578
description: Calculate producer commissions by mapping the commission statement line item commission type to the producer split arrangement line item split arrangement type.
products:
  - Insurance
release: "264"
---
# Configure Commission Statement Line Item Type

Calculate producer commissions by mapping the commission statement line item commission type to the producer split arrangement line item split arrangement type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Expereince</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d308810e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d308810e71 ">To set up brokerage:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d308810e71 ">Insurance Brokerage User</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Brokerage**. Then, select **Commissions Management**.
2. In the Commission Statement Line Type Configuration section, click **Add**.
3. Specify values for Commission Statement Line Item Commission Type, Producer Split Arrangement Split Type, and Broker Revenue Split Arrangement Type.
    
    To receive the Book of Business revenue credit for a commission type, select a relevant value for Broker Revenue Split Arrangement Type.
4. Save your work.
5. To update the configuration, click the action menu for the respective record and click **Edit**. Update the values and save your changes.