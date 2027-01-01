---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63e25ae49fda1c0faca235121fdccc627d7b278229fc520d44144f3182653329
title: Configure Care Limit Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_care_limit_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_care_limit_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ab0521d52bcbcec78b4b3526cc927a8861001fef6c390ba5a78b965566b5f50
description: To determine the financial assistance that's available to a care program enrollee, define care limit types such as copay, co-insurance, and total out-of-pocket expenses. If you have configured Benefits Verification on your org, the copay care limit type is created already.
products:
  - Life Sciences
release: "264"
---
# Configure Care Limit Type

To determine the financial assistance that's available to a care program enrollee, define care limit types such as copay, co-insurance, and total out-of-pocket expenses. If you have configured Benefits Verification on your org, the copay care limit type is created already.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d208649e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d208649e66 ">To create a care limit type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d208649e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Starter permission set OR Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Care Limit Type, and then under Benefits Verification, select **Care Limit Type**.
2. Verify that copay is present in the Care Limit Type list. If copay isn’t present, proceed to the next step.
3. Click **New Care Limit Type**.
4. Enter CoPay for the label and the name.
5. Enter copay as the limit type.
6. In Metric Type, select the unit by which the benefit limit is measured. You can select Money or Amount.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Select **Money** if the limit is on the amount that is billed. If the limit can’t be measured in terms of money, time, or amount, select **Text** so that the user can type a description.
7. Save the changes.