---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06a70871b96390aad50add370de42caba9695b2cc21b755abf62f26add51731d
title: Financial Goals FlexCards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_financial_goal_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_financial_goal_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 881710db9b3901b68d0bbaa26b15e8394924d3daeac200cda57160f05da06c9c
description: The Financial Goals FlexCards display all the financial goals for a person account or household and let users create, edit, and delete these goals and their members.
products:
  - Financial Services
release: "264"
---
# Financial Goals FlexCards

The Financial Goals FlexCards display all the financial goals for a person account or household and let users create, edit, and delete these goals and their members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note To access Financial Goals FlexCards, users need the Financial Services Cloud Extension and OmniStudio User permission sets.

To assign members to goals, users must do either or both of these things:

- Add the FinancialGoals FlexCard to their person account or household record page.
- Add the GoalMembers FlexCard to their Financial Goal record page.

## FinancialGoals FlexCard

Displays the financial goals associated with an account. Add this FlexCard to a person account or household record page.

Data Source: GetGoalsBasedOnAccountRecordType Integration Procedure

Child FlexCard: Goal

Calls:

- Create action: CreateFinancialGoal OmniScript
- LoadMore action: GetFinancialGoalsForAccount Integration Procedure

## Goal FlexCard

Displays details for one Financial Goal, plus Edit and Remove actions in a dropdown.

Data Source: Same as parent

Parent FlexCard: FinancialGoals

Calls:

- Edit action: EditFinancialGoal OmniScript
- Remove action: DeleteFinancialGoal OmniScript

## GoalMembers FlexCard

Displays the number of members associated with a financial goal. Add this FlexCard to a financial goal record page.

Data Source: GetAllMembersForGoal Integration Procedure

Child FlexCard: GoalMemberList

Calls: Action: EditGoalMembers OmniScript

## GoalMemberList FlexCard

Displays a table of members associated with a financial goal.

Data Source: Same as parent

Parent FlexCard: FinancialGoalMemberContainer

## FinancialGoalsFundingHeader FlexCard

Display the header for financial goals that are funded by a financial account. Add this FlexCard to a Financial Account record.

Data Source: GetFinancialAccountAndFinancialGoalDetails Integration Procedure

Child FlexCard: FinancialGoalsFundingList

Calls: SaveFundingSource Integration Procedure (via saveupdatedlist Event Listener Action)

## FinancialGoalsFundingList FlexCard

Display a list of the financial goals that are funded by a financial account.

Data Source: Same as parent

Parent FlexCard: FinancialGoalsFundingHeader