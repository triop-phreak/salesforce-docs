---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93f4cad5238bd20be5f636bf106ed3948a230dc76e6e2ca1351570820f92fea5
title: Create a Purchaser Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_financial_assistance_program_create_purchaser_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_financial_assistance_program_create_purchaser_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72432c0043f6046752e94e44883564cf67b6802f5aecddb4222676488c4630c8
description: Create a purchaser plan that defines the plan dates and plan type, such as PPO, HMO, or Workers Comp, for the financial assistance program.
products:
  - Life Sciences
release: "264"
---
# Create a Purchaser Plan

Create a purchaser plan that defines the plan dates and plan type, such as PPO, HMO, or Workers Comp, for the financial assistance program.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92539e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92539e66 ">To create a purchaser plan:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92539e66 ">
              <p>Manage Financial Assistance Program permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud
                Starter permission set OR Health Cloud Foundation permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Purchaser Plans**.
2. Click **New**.
3. Enter the start date and the end date of the plan.
4. For the plan type, select PPO, HMO, or Workers Comp.
5. For the plan status, select **Active**.
6. Save the changes.