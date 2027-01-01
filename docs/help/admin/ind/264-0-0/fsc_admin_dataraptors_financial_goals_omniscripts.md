---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d2b45bf2f1a50152ce0e1e4f79bdd0b296cd50fa676c5825d7ddced11af9f34
title: Omnistudio Data Mappers for Financial Goals OmniScripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_dataraptors_financial_goals_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_dataraptors_financial_goals_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2129aee6ab2e2577cd8d2d2bfda5aad10c191ef5ac55d5745a71a434b677410d
description: The Financial Goals OmniScripts depend on the following Data Mappers.
products:
  - Financial Services
release: "264"
---
# Omnistudio Data Mappers for Financial Goals OmniScripts

The Financial Goals OmniScripts depend on the following Data Mappers.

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

## FSCSearchFinancialGoalMembers Data Mapper Extract

Lets users search for Person Accounts to add to the financial goal member list.

Called By:

- FinancialGoalMembers OmniScript

## FSCGetGoalDetails Data Mapper Extract

Retrieves a financial goal and its members.

Called By:

- GetGoalDetails Integration Procedure

## FSCGetMemberInfo Data Mapper Extract

Retrieves name, household, and contact details for a member.

Called By:

- GetMemberDetails Integration Procedure

## FSCConvertObjectToList Data Mapper Transform

Converts a single object to a single list item.

Called By:

- GetNewMember Integration Procedure

## FSCSaveGoal Data Mapper Load

Saves a new or edited financial goal.

Called By:

- SaveFinancialGoalsAndGoalParties Integration Procedure

## FSCSaveGoalParty Data Mapper Load

Saves a financial goal’s reference to a member. (The Integration Procedure calls this Data Mapper once for each member.)

Called By:

- SaveFinancialGoalsAndGoalParties Integration Procedure
- SaveGoalPartyChanges Integration Procedure

## FSCGetGoalPartyId Data Mapper Extract

Retrieves the ID of a removed member so its reference can be deleted. (The Integration Procedure calls this Data Mapper once for each removed member.)

Called By:

- SaveFinancialGoalsAndGoalParties Integration Procedure
- SaveGoalPartyChanges Integration Procedure

## FSCCreateGoalFundingList Data Mapper Transform

Formats the list of Financial Accounts related to the Financial Goal.

Called By:

- CreateFinancialGoal OmniScript
- EditFinancialGoal OmniScript

## FSCSaveFinancialAccount Data Mapper Transform

Transforms Financial Account data to a format in which it can be saved.

Called By:

- FinancialAccount FlexCard

## FSCGetAllFinancialAccounts Data Mapper Turbo

Retrieves all custom Financial Account objects.

Called By:

- GetActiveFinancialAccounts Integration Procedure

## FSCTransformBalanceToCurrency Data Mapper Transform

Transforms a Financial Account balance from a number data type to a currency data type.

Called By:

- GetActiveFinancialAccounts Integration Procedure

## FSCGetFinancialAccountsForFinancialGoals Data Mapper Turbo

Retrieves custom Financial Account objects related to selected Financial Goals.

Called By:

- GetActiveFinancialAccounts Integration Procedure
- SaveFinancialGoalFunding Integration Procedure

## FSCGetFinancialAccountOwners Data Mapper Turbo

Retrieves the owner of a custom Financial Account object.

Called By:

- GetGoalDetailsForFinancialAccount Integration Procedure