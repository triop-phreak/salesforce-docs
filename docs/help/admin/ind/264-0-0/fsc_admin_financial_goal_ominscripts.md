---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3307860ac3555b34fb44bb72c74b3df9d76841d9686c96c3c605c0d412f2511
title: Financial Goals OmniScripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_financial_goal_ominscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_financial_goal_ominscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8501750f45e7c3f743a88afd080b4766140463c2afce91fe1123f0d7d8b58509
description: The Financial Goals OmniScripts implement the Add Goal button on the FinancialGoals FlexCard, the edit and delete items on the Goal FlexCard instances, and the Edit button on the GoalMembers FlexCard.
products:
  - Financial Services
release: "264"
---
# Financial Goals OmniScripts

The Financial Goals OmniScripts implement the Add Goal button on the FinancialGoals FlexCard, the edit and delete items on the Goal FlexCard instances, and the Edit button on the GoalMembers FlexCard.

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

## CreateFinancialGoal OmniScript

Diplays a three-page process for creating a financial goal. Prompts for financial goal details, prompts for members and lets you search for them, then saves the goal details and member list.

Called By: FinancialGoals FlexCard, Create action

Calls:

- FinancialGoalDetails OmniScript
- FinancialGoalMembers OmniScript
- FinancialGoalFunding OmniScript
- SaveFinancialGoalsAndGoalParties Integration Procedure
- FSCCreateGoalFundingList Data Mapper Transform
- SaveFinancialGoalFunding Integration Procedure

## EditFinancialGoal OmniScript

Displays a three-page process for editing a financial goal. Retrieves the goal details and member list, presents the details for editing, presents the member list for editing, then saves the goal details and member list.

Called By: Goal FlexCard, Edit action

Calls:

- GetGoalDetails Integration Procedure
- GetMembersOfGoal Integration Procedure (see Integration Procedures for Financial Goals FlexCards)
- FinancialGoalDetails OmniScript
- FinancialGoalMembers OmniScript
- FinancialGoalFunding OmniScript
- SaveFinancialGoalsAndGoalParties Integration Procedure
- FSCCreateGoalFundingList Data Mapper Transform
- SaveFinancialGoalFunding Integration Procedure

## EditGoalMembers OmniScript

Presents a one-page process for editing financial goal members. Retrieves the member list, presents the member list for editing, then saves the edited member list.

Called By: GoalMembers FlexCard, Action action

Calls:

- GetMembersOfGoal Integration Procedure (see Integration Procedures for Financial Goals FlexCards)
- FinancialGoalMembers OmniScript
- SaveGoalPartyChanges Integration Procedure

## FinancialGoalDetails OmniScript

Displays key Financial Goal fields and lets users enter or edit them.

Called By:

- CreateFinancialGoal OmniScript
- EditFinancialGoal OmniScript

Calls:

- fschousehold.FSCGoalService.FinancialGoalPriority Apex class and method
- fschousehold.FSCGoalService.FinancialGoalStatus Apex class and method

## FinancialGoalMembers OmniScript

Lets users search for Person Accounts to add as members and displays any existing members. Also lets users remove members.

Called By:

- CreateFinancialGoal OmniScript
- EditFinancialGoal OmniScript
- EditGoalMembers OmniScript

Embeds:

- FSCMembersTableHeader FlexCard
- FSCMembersTableBody FlexCard

Calls:

- FSCSearchFinancialGoalMembers Data Mapper Extract
- GetNewMember Integration Procedure
- GetAddedAndDeletedMembers Integration Procedure

## FinancialGoalFunding OmniScript

Associate a financial goal to a financial account.

Called By:

- CreateFinancialGoal OmniScript
- EditFinancialGoal OmniScript

Embeds: FinancialAccount FlexCard

Calls:

- GetAccountIds Integration Procedure
- GetActiveFinancialAccounts Integration Procedure

## DeleteFinancialGoal OmniScript

Presents a confirmation prompt, then removes the financial goal using a Delete Action within the OmniScript.

Called By:

- Goal FlexCard, Remove action