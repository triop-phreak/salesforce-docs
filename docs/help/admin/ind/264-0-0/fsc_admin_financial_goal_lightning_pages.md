---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 812f65749a4416f39c197c7585530d057f7105236f2d9ec2900e858e5e0f50c9
title: Customize Lightning Pages to View Financial Goals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_financial_goal_lightning_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_financial_goal_lightning_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82b4ffe006606abb98a65c6ec8b268ada18ff832a0c0bc716ce0ae642d99e91c
description: Stay on top of your client’s financial goals by adding components to the person account, household, and financial goal record pages.
products:
  - Financial Services
release: "264"
---
# Customize Lightning Pages to View Financial Goals

Stay on top of your client’s financial goals by adding components to the person account, household, and financial goal record pages.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d236763e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d236763e69 ">To use financial plans and goals, OmniScript, Data Mappers, FlexCards, and Integration
              Procedures:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d236763e69 ">
              <p dir="ltr">Financial Services Cloud Extensions OR FSC Sales</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User OR OmniStudio Admin permissions set</p>
            </td>

          </tr>
        </tbody>
      </table>

- Add the FinancialGoals FlexCard to the person account and household record pages.
- Add the GoalMembers FlexCard to the financial goal record page.
- Add the FSCFinancialPlanDetails FlexCard to the household and person account record pages.
- Add the FinancialGoalsFundingHeader FlexCard to the financial account record page.

1. To add the component to the person account and household record page, follow these steps:
    1. On the person account record page, go to Lightning App Builder.
    2. Drag the FlexCard component from the Components panel into position on the record page.
    3. In the Properties pane, select the **FinancialGoals** FlexCard component in the FlexCard Name field.
    4. Save your changes.
    5. If your page is new, activate the page.
    6. Repeat these steps for a household record page.
2. To add the component to the financial goal record page, follow these steps:
    
    1. On the financial goal record page, go to Lightning App Builder.
    2. Drag the FlexCard component from the Components panel into position on the record page.
    3. In the Properties pane, select the component in the **GoalMembers** FlexCard Name field.
    4. Save your changes.
    
    1. If your page is new, activate the page.
3. To add the component to the household and person account record page, follow these steps:
    
    1. On the household record page, go to Lightning App Builder.
    2. Drag the FlexCard component from the Components panel into position on the record page.
    3. In the Properties pane, select the component in the **FSCFinancialPlanDetails** FlexCard Name field.
    4. Save your changes.
    
    1. If your page is new, activate the page.
4. To add the component to the financial account record page, follow these steps:
    
    1. On the financial account record page, go to Lightning App Builder.
    2. Drag the FlexCard component from the Components panel into position on the record page.
    3. In the Properties pane, select the component in the **FinancialGoalsFundingHeader** FlexCard Name field.
    4. Save your changes.
    
    1. If your page is new, activate the page.