---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7b116459c9b7efefd990ad23f0364aa839eabfb4a35edf924ac62d796a2b4a1
title: Financial Plans FlexCards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_financial_plan_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_financial_plan_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe407e4ac52c25ab379f840f1d5bf25c2e233bb5892569578e0f6a0d093f845b
description: The Financial Plans FlexCards display financial plans for a person account or household.
products:
  - Financial Services
release: "264"
---
# Financial Plans FlexCards

The Financial Plans FlexCards display financial plans for a person account or household.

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

Note To access Financial Plans FlexCards, users need the Financial Services Cloud Extension and OmniStudio User permission sets.

## FSCFinancialPlanDetails FlexCard

Displays the financial plans associated with an account. Add to a PersonAccount, Household, or PartyRelationshipGroup record page.

Data Source: GetFinancialPlansForAccount Integration Procedure

Child FlexCard: FSCFinancialPlanFinancialGoals

Calls: FSCGetFinancialPlanFromList Omnistudio Data Mapper Transform (via changeselectedplan Event Listener Action)

## FSCFinancialPlanFinancialGoals FlexCard

Shows financial goals associated with a plan. Retrieves goals associated with a plan from the integration procedure and passes the data to the child FlexCard FSCFinancialPlanGoal. Acts as a container to the goal cards.

Data Source: GetGoalsForPlan Integration Procedure

Parent FlexCard: FSCFinancialPlanDetails

Child FlexCard: FSCFinancialPlanGoal

Calls: FSCFinancialGoalRemoveDuplicateGoal Data Mapper Transform (via loadmoredata Event Listener Actions)

## FSCFinancialPlanGoal FlexCard

Show financial goal information associated with a financial plan.

Data Source: Same as parent

Parent FlexCard: FSCFinancialPlanFinancialGoals