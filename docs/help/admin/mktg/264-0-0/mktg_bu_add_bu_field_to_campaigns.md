---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5b75a5dc1015766ab34fd6c597c4469914488ac637333ab45509e805f9f07f1
title: Add the Business Unit Field to Your Campaign Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_bu_add_bu_field_to_campaigns.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_add_bu_field_to_campaigns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d64b5e50d9b7f9179b24e2a802c416e0a4d69b38ef90acd8f0fead474b8c54a
description: By default, the business unit field doesn’t appear on a campaign page. To see the business unit lookup field in the campaign page, add it to the page layout of the Campaign object.
products:
  - Marketing
release: "264"
---
# Add the Business Unit Field to Your Campaign Page

By default, the business unit field doesn’t appear on a campaign page. To see the business unit lookup field in the campaign page, add it to the page layout of the Campaign object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d84985e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84985e66 ">To create page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84985e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, select **Object Manager**.
2. Select the **Campaign** object.
3. Select Page Layouts and click **Campaign Layout**.
4. Drag the **Business Unit** lookup field to the **Campaign Information** section.
5. Save your changes.