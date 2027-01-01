---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c09b04d71c6abcf722ca6bc0ae3c3db5bd4f4b14de22121393c7718ef15623d8
title: Integration Procedures for Financial Plans FlexCards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_financial_plan_integration_procedure_flexcards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_financial_plan_integration_procedure_flexcards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7dc8e59a21b4fc459184a2559e0b572e91c39f159a827f903e179d096d76c41e
description: The Financial Plans FlexCards depend on the following Integration Procedures.
products:
  - Financial Services
release: "264"
---
# Integration Procedures for Financial Plans FlexCards

The Financial Plans FlexCards depend on the following Integration Procedures.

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

## GetFinancialPlansForAccount Integration Procedure

Retrieves all Financial Plan records related to the current PersonAccount, Household, or PartyRelationshipGroup record.

Called By: FSCFinancialPlanDetails FlexCard

Calls:

- FSCReturnIdIfPartyRelationshipGroup Omnistudio Data Mapper Extract
- fschousehold.FSCPlanService Apex class, FinancialPlanStatus method
- fschousehold.FSCPlanService Apex class, FinancialPlanType method
- FSCGetFinancialPlansForAccount Data Mapper Extract

## GetGoalsForPlan Integration Procedure

Called By: FSCFinancialPlanFinancialGoals FlexCard

Calls:

- FSCGetFinancialGoalsForPlan Data Mapper Extract
- fschousehold.FSCGoalService Apex class, FinancialGoalPriority method
- fschousehold.FSCGoalService Apex class, FinancialGoalStatus method
- fschousehold.FSCGoalService Apex class, FinancialGoalFrequency method
- FSCFinancialGoalsTransform Data Mapper Transform