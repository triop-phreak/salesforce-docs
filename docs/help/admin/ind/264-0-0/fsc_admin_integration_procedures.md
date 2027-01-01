---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39f7315d503303b13b1634819fcd3fad5f9b6a0698647385289ebd75c7f018cf
title: Integration Procedures for Financial Goals OmniScripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e8d9e4e9233bb9a27b7102d44ec0719b55a9754354cdaaea59249f0be5199ac
description: The Financial Goals OmniScripts depend on the following Integration Procedures.
products:
  - Financial Services
release: "264"
---
# Integration Procedures for Financial Goals OmniScripts

The Financial Goals OmniScripts depend on the following Integration Procedures.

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

## GetGoalDetails Integration Procedure

Retrieves financial goal details.

Called By:

- EditFinancialGoal OmniScript

Calles:

- FSCGetGoalDetails Omnistudio Data Mapper Extract

## GetMemberDetails Integration Procedure

Retrieves financial goal member details.

Called By:

- CreateFinancialGoal OmniScript

Calls:

- FSCGetMemberInfo Data Mapper Extract

## GetNewMember Integration Procedure

Retrieves a new financial goal member.

Called By:

- FinancialGoalMembers OmniScript

Calls:

- FSCConvertObjectToList Data Mapper Transform

## GetAddedAndDeletedMembers Integration Procedure

Compiles two lists of members: one to be added to the financial goal and another to be deleted from it.

Called By:

- FinancialGoalMembers OmniScript

Calls:

- Nothing

## GetAccountIds Integration Procedure

Retrieves Financial Account IDs from a list of goal members.

Called By:

- FinancialGoalFunding OmniScript

Calls:

- Nothing

## GetActiveFinancialAccounts Integration Procedure

Filters the Financial Account list for active accounts.

Called By:

- FinancialGoalFunding OmniScript

Calls:

- fschousehold.FSCFinancialAccountService Apex class, isFinancialAccountMgmtPrefEnabled method
- FSCTransformBalanceToCurrency Data Mapper Transform
- FSCGetAllFinancialAccounts Data Mapper Turbo
- FSCGetFinancialAccountsForFinancialGoals Data Mapperr Turbo

## GetGoalDetailsForFinancialAccount Integration Procedure

Retrieves Financial Goal details for a Financial Account.

Called By:

- FSCFinancialAccountDetails FlexCard

Calls:

- fschousehold.FSCFinancialAccountService Apex class, isFinancialAccountMgmtPrefEnabled method
- FSCAddAvailableBalance Data Mapper Transform
- FSCGetFinancialGoalsForFinancialAccounts Data Mapper Turbo
- FSCGetFinancialAccountDetail Data Mapper Extract
- FSCGetFinancialAccountOwners Data Mapper Turbo

## SaveFinancialGoalsAndGoalParties Integration Procedure

Creates a financial goal and references to members.

Called By:

- CreateFinancialGoal OmniScript
- EditFinancialGoal OmniScript

Calls:

- FSCSaveGoal Data Mapper Load
- FSCGetGoalPartyId Data Mapper Extract
- FSCSaveGoalParty Data Mapper Load

## SaveFinancialGoalFunding Integration Procedure

Creates references between the Financial Goal and the Financial Accounts that fund it.

Called By:

- CreateFinancialGoal OmniScript
- EditFinancialGoal OmniScript

Calls:

- fschousehold.FSCFinancialAccountService Apex class, isFinancialAccountMgmtPrefEnabled method
- FSCGetFinancialAccountsForFinancialGoals Data Mapper Turbo\\
- FSCSaveFinancialGoalFunding Data Mapper Load

## SaveGoalPartyChanges Integration Procedure

Saves goal members after editing.

Called By:

- EditGoalMembers OmniScript

Calls:

- FSCGetGoalPartyId Data Mapper Extract
- FSCSaveGoalParty Data Mapper Load