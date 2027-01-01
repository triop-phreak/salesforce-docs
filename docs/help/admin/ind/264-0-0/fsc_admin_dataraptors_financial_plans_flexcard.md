---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fecbf869a71edc9ceaac5646d8b7809636569373531e4bab56957e74b4a42fe3
title: Omnistudio Data Mappers for Financial Plans FlexCards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_dataraptors_financial_plans_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_dataraptors_financial_plans_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 933c64a4a81e7087bf6e3c8720fe3e5395f425088fb8d7333f4dd5b3efbc005f
description: The Financial Plans FlexCards depend on the following Data Mappers.
products:
  - Financial Services
release: "264"
---
# Omnistudio Data Mappers for Financial Plans FlexCards

The Financial Plans FlexCards depend on the following Data Mappers.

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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note To learn more about Party Relationship Group, check out [Manage Party Relationship Group in Public Sector Solutions](https://help.salesforce.com/s/articleView?id=ind.psc_household.htm&language=en_US).

## FSCGetFinancialPlanFromList Data Mapper Transform

Retrieve the Financial Plan with the specified ID from a list of Financial Plans.

Called By: FSCFinancialPlanDetails FlexCard

## FSCFinancialGoalRemoveDuplicateGoal Data Mapper Transform

Transforms the list of Financial Goals for a Financial Plan. Remove duplicate goals from the FSCFinancialPlanFinancialGoals FlexCard.

Called By: FSCFinancialPlanFinancialGoals FlexCard

## FSCReturnIdIfPartyRelationshipGroup Data Mapper Extract

Returns True if the current record page is for a PartyRelationshipGroup.

Called By: GetFinancialPlansForAccount Integration Procedure

## FSCGetFinancialPlansForAccount Data Mapper Extract

Retrieves Financial Plans associated with an Account.

Called By: GetFinancialPlansForAccount Integration Procedure

## FSCGetFinancialGoalsForPlan Data Mapper Extract

Retrieves Financial Goals related to a Financial Plan.

Called By: GetGoalsForPlan Integration Procedure

## FSCFinancialGoalsTransform Data Mapper Transform

Transforms Financial Goal data.

Called By: GetGoalsForPlan Integration Procedure

#### See Also

- [PartyRelationshipGroup](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_partyrelationshipgroup.htm)
- [Manage Party Relationship Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_household.htm&type=5&language=en_US)