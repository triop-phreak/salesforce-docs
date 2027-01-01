---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7aeeda392c64589668fcb696baf0a15987abc2b11b7ee9175cb43d1b8a1d60f7
title: Add an Einstein Summary to a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_an_einstein_summary_to_a_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_an_einstein_summary_to_a_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 411e6c098e41d2e3ff52eaa6bb10b4eb283765fc87eb4000764221d1876613d1
description: Enable your customer service representatives (CSRs) or captive agents to quickly generate a summary of the information stored in Account or Claim records by using Einstein Summary. To use Einstein Summary, add the Einstein Summary component to an Account or Claim record page.
products:
  - Insurance
release: "264"
---
# Add an Einstein Summary to a Record Page

Enable your customer service representatives (CSRs) or captive agents to quickly generate a summary of the information stored in Account or Claim records by using Einstein Summary. To use Einstein Summary, add the Einstein Summary component to an Account or Claim record page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong class="uicontrol">REQUIRED EDITIONS</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Performance</strong>, and <strong class="uicontrol">Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_einstein_summary_add_ons_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users leverage Einstein generative AI in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">
              <strong class="uicontrol">USER PERMISSIONS
                NEEDED</strong>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To create and manage
              prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Prompt Template User
              permission set</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">To use Einstein
              Summary component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Einstein for Service
              Innovations permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. Select the record page that you want to modify and click **Edit**.
3. Drag the Einstein Summary component to the record page.
4. Under Prompt Template Type, click **Select**.
5. From the Available column, drag the **Record Summary** prompt template type to the Selected column.
6. Click **OK**.
7. On Prompt Template Name, click **Select**.
8. From the Available column, drag the prompt template to the Selected column.
9. Click **OK**.
10. Save your changes, and then activate the page.