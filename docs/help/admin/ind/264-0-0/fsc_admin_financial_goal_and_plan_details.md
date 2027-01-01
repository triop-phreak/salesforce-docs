---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f69d3b19de722d2f95d12e72d7ca182a69c73864520af56c6c2163bb869ec56
title: View a Financial Plan and Goals on a Household Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_financial_goal_and_plan_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_financial_goal_and_plan_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4061560ff1a7d210b092b2ae7d5c21575f6873ff14c6ff0a42b7d40fa32b570
description: View a person account or household’s financial plan and its related financial goals in the FSCFinancialPlanDetails FlexCard.
products:
  - Financial Services
release: "264"
---
# View a Financial Plan and Goals on a Household Record

View a person account or household’s financial plan and its related financial goals in the FSCFinancialPlanDetails FlexCard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d241694e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241694e69 ">To use financial plans and goals, OmniScript, Data Mappers, FlexCards, and Integration
              Procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241694e69 ">
              <p dir="ltr">Financial Services Cloud Extensions OR FSC Sales</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User OR OmniStudio Admin permissions set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Click a person account or household account record.
2. On the FSCFinancialPlanDetails FlexCard, view these financial plan details:
    
    - Name
    - Type
    - Status
    - Start Date
    - Last Updated
    - Estimated Success Percent
3. On the FSCFinancialPlanFinancialGoals FlexCard, view these details about each financial goal related to a financial plan:
    
    - Goal Name
    - Target Amount
    - Payment Frequency
    - Probability
    - Target Date
    - Start Date
    - Priority
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note To use your company’s financial planning tool, your Salesforce admin must configure the Open Planning Tool button.