---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d52383c38e885916915f8a417268931e5fb0aae03b2f49ed68d95a131fa75f63
title: Omnistudio Data Mappers for Financial Goals FlexCards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_dataraptors_financial_goals_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_dataraptors_financial_goals_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4503036acb9198a7518551146c08e719cee7b312d677cd5588a22a80c7316887
description: The Financial Goals FlexCards depend on the following Data Mappers.
products:
  - Financial Services
release: "264"
---
# Omnistudio Data Mappers for Financial Goals FlexCards

The Financial Goals FlexCards depend on the following Data Mappers.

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

Note To learn more about Party Relationship Group, check out [Manage Party Relationship Group in Public Sector Solutions](https://help.salesforce.com/s/articleView?id=ind.psc_household.htm&language=en_US).

## FSCGetRecordTypeOfAccount Data Mapper Extract

Determines whether the type of the financial account is Person Account or Household.

Called By:

- GetGoalsBasedOnAccountRecordType Integration Procedure

## FSCTransformPicklistValues Data Mapper Transform

Transforms the Status and Priority picklist values for display.

Called By:

- GetGoalsBasedOnAccountRecordType Integration Procedure
- GetFinancialAccountAndFinancialGoalDetails Integration Procedure

## FSCGetFinancialGoals Data Mapper Extract

Retrieves all Financial Goal records related to the current Person Account or Household record.

Called By:

- GetFinancialGoalsForAccount Integration Procedure

## FSCAddActionsToGoalObject Data Mapper Transform

Adds the Edit and Remove actions to each Financial Goal record for use in the Goal FlexCard instances.

Called By:

- GetFinancialGoalsForAccount Integration Procedure

## FSCGetActionsAccess Data Mapper Extract

Checks whether the user has access to edit or delete actions for FinancialGoal and FinancialGoalParty objects.

Called By:

- GetActionsForGoals Integration Procedure

## FSCReturnMembersInfoList Data Mapper Transform

Transforms member data into a list.

Called By:

- GetAllMembersForGoal Integration Procedure

## FSCGetGoalMembers Data Mapper Turbo

Retrieves the members of a financial goal.

Called By:

- GetMembersOfGoal Integration Procedure

## FSCCombineMembersInOneObject Data Mapper Transform

Combines member information into a single JSON object.

Called By:

- GetMembersOfGoal Integration Procedure

## FSCGetFinancialAccountDetail Data Mapper Extract

Retrieves details from a custom Financial Account object.

Called By:

- GetFinancialAccountAndFinancialGoalDetails Integration Procedure
- GetGoalDetailsForFinancialAccount Integration Procedure

## FSCGetFinancialGoalsForFinancialAccounts Data Mapper Turbo

Retrieves Financial Goals related to custom Financial Account objects..

Called By:

- GetFinancialAccountAndFinancialGoalDetails Integration Procedure
- GetGoalDetailsForFinancialAccount Integration Procedure

## FSCAddAvailableBalance Data Mapper Transform

Calculate the available account balance for financial goal funding. Subtracting the amount used to fund goals from the amount in the financial account.

Called By:

- GetFinancialAccountAndFinancialGoalDetails Integration Procedure
- GetGoalDetailsForFinancialAccount Integration Procedure

## FSCSaveFinancialGoalFunding Data Mapper Load

Saves a custom Financial Account record related to the current Financial Goal record.

Called By:

- SaveFundingSource Integration Procedure
- SaveFinancialGoalFunding Integration Procedure

#### See Also

- [PartyRelationshipGroup](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_partyrelationshipgroup.htm)
- [Manage Party Relationship Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_household.htm&type=5&language=en_US)