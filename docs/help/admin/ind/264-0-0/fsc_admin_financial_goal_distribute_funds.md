---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6dd5eca9965c039e60b2c0cad221732018f070abd42a6caa0d797ab5cea72ef
title: View and Distribute Funds from the Financial Account to Financial Goals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_financial_goal_distribute_funds.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_financial_goal_distribute_funds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49aa36115ae81fd2dd4561ad464d7d890890beb7866305bc1d2c8588d94f1d10
description: View a list of the financial goals that are funded by a financial account using the FinancialGoalsFundingHeader FlexCard. You can also distribute funds from the financial account to the goals.
products:
  - Financial Services
release: "264"
---
# View and Distribute Funds from the Financial Account to Financial Goals

View a list of the financial goals that are funded by a financial account using the FinancialGoalsFundingHeader FlexCard. You can also distribute funds from the financial account to the goals.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d165782e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165782e72 ">To use financial plans and goals, OmniScripts, Data Mappers, FlexCards, and
              Integration Procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165782e72 ">
              <p dir="ltr">Financial Services Cloud Extensions OR FSC Sales</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User OR OmniStudio Admin permissions set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Click a Financial Account record.
2. On the FinancialGoalsFundingHeader FlexCard, view these financial goal details:
    
    - Goal Name
    - Target Value
    - Priority
    - Amount
3. Funding Available for Goals shows the remaining balance of the financial account after funds have been distributed to the associated goals.
4. To update the amount, click a goal amount.