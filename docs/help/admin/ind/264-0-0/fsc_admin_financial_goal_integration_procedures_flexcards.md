---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88658f019a4efbe297c45997431b4e257e83e24647db545fb40467cf077b69ce
title: Integration Procedures for Financial Goals FlexCards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_financial_goal_integration_procedures_flexcards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_financial_goal_integration_procedures_flexcards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba7f754baf24a35b46ce14dc725f222691d2866a45ed127c5a0a775e838c291c
description: The Financial Goals FlexCards depend on the following Integration Procedures.
products:
  - Financial Services
release: "264"
---
# Integration Procedures for Financial Goals FlexCards

The Financial Goals FlexCards depend on the following Integration Procedures.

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

## GetGoalsBasedOnAccountRecordType Integration Procedure

Retrieves all Financial Goal records related to the current Person Account or Household record.

Called By: FinancialGoals FlexCard

Calls:

- FSCGetRecordTypeOfAccount Data Mapper Extract
- fschousehold.FSCHouseholdService.getAllMembersOfAHousehold Apex class and method
- GetFinancialGoalsForAccount Integration Procedure
- FSCTransformPicklistValues Data Mapper Transform

## GetFinancialGoalsForAccount Integration Procedure

Retrieves all Financial Goal records related to the current Person Account or Household record.

Called By:

- FinancialGoals FlexCard, LoadMore action
- GetGoalsBasedOnAccountRecordType Integration Procedure

Calls:

- FSCGetFinancialGoals Data Mapper Extract
- GetActionsForGoals Integration Procedure
- FSCAddActionsToGoalObject Data Mapper Transform

## GetActionsForGoals Integration Procedure

Retrieves the Edit and Remove actions for each FinancialGoal FlexCard instance.

Called By: GetFinancialGoalsForAccount Integration Procedure

Calls:

- FSCGetActionsAccess Data Mapper Extract

## GetAllMembersForGoal Integration Procedure

Retrieves all the members of a financial goal and adds details to the list of members.

Called By: GoalMembers FlexCard

Calls:

- GetMembersOfGoal Integration Procedure
- FSCReturnMembersInfoList Data Mapper Transform

## GetMembersOfGoal Integration Procedure

Retrieves the members of a financial goal.

Called By:

- GetAllMembersForGoal Integration Procedure
- EditFinancialGoal OmniScript
- EditGoalMembers OmniScript

Calls:

- FSCGetGoalMembers Data Mapper Extract
- FSCCombineMembersInOneObject Data Mapper Transform

## GetFinancialAccountAndFinancialGoalDetails Integration Procedure

Retrieve financial account details and associated financial goals details.

Called By: FinancialGoalsFundingHeader FlexCard

Calls

- fschousehold.FSCFinancialAccountService Apex class, isFinancialAccountMgmtPrefEnabled method
- fschousehold.FSCGoalService Apex class, FinancialGoalPriority method
- FSCTransformPicklistValues Data Mapper Transform
- FSCAddAvailableBalance Data Mapper Transform
- FSCGetFinancialAccountDetail Data Mapper Extract
- FSCGetFinancialGoalsForFinancialAccounts Data Mapper Turbo
- FSCAddAvailableBalance2 Data Mapper Transform

## SaveFundingSource Integration Procedure

Save financial goal funding source and amount.

Called By: FinancialGoalsFundingHeader FlexCard

Calls:

- fschousehold.FSCFinancialAccountService Apex class, isFinancialAccountMgmtPrefEnabled method
- FSCSaveFinancialGoalFunding Data Mapper Load