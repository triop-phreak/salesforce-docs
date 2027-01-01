---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82a3133476cb30ef666a19401ffbea5551fdbd7e33fc7af804c02e35bb90fc40
title: Configure Matching Criteria for an Insurance Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_setup_matching_criteria.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_setup_matching_criteria.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f27a074937463d03bc0becf0be43d543348694e59fc84ba972f81bb72b6f41d
description: Identify the policy IDs for commission processing by mapping the insurance policy fields with the commission statement line item fields.
products:
  - Insurance
release: "264"
---
# Configure Matching Criteria for an Insurance Policy

Identify the policy IDs for commission processing by mapping the insurance policy fields with the commission statement line item fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d235276e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d235276e71 ">To set up brokerage:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d235276e71 ">Insurance Brokerage User</td>

          </tr>
        </tbody>
      </table>

1. In Setup, find and select **Brokerage**. Then, select **Commissions Management.**
2. In the Matching Criteria field, specify the criteria to be used to identify the policy ID.
3. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Specify the criteria in <Commission Statement line Item field>:<Insurance Policy field> format. For example, to search the InsPolField1, InsPolField2, and InsPolField3 fields of the insurance policy, specify the criteria as CSLIField1:InsPolField1, CSLIField2:InsPolField2 AND CSLIField3:InsPolField3.
    
    Save your changes.