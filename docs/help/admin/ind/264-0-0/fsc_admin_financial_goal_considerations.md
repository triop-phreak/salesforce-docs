---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2207b270dd0c1906df8a6066a86b39284492629a54ec8b8b5cff9cd138a088d9
title: Considerations and Limitations Financial Plans and Goals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_financial_goal_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_financial_goal_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a3bf6d6f316856a87e3e8fe6cb6acaeb3f8558ebfffa14f74bb61c28448753e
description: Keep these points in mind when using financial plans and goals.
products:
  - Financial Services
release: "264"
---
# Considerations and Limitations Financial Plans and Goals

Keep these points in mind when using financial plans and goals.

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
    </table>

- If you don’t add a member to a financial goal when you create it, navigate to the financial goal record page to add a member.
- To show a goal on a household record page, one of the goal members must be a member of the household.
- There’s no limit on the number of members that you can add to a goal.
- When you create a goal from a household record, be sure to add a member of that household as a goal member so the goal shows on the household record.
- One financial account can fund one or more financial goals.
- One financial goal can be funded by only one financial account.
- To show the financial account associated with a goal, the account must be associated with the person account or household that’s associated with the goal.
- Don’t edit, delete, or deactivate the Goal Category default values of Expenditure and Capital (values are case-sensitive) on the Financial Goal object. The FSCFinancialPlanGoal FlexCard uses these two default values to show plans and goals.
- The FinancialGoals, GoalMembers, FSCFinancialPlanDetails, and FinancialGoalsFundingHeader FlexCards and their child FlexCards display details only on the Person Account and Household record page.