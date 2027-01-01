---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56b2b046c68283f97a990c65bfc0c178d964077800e3a7650396e967112c1042
title: Data Mappers for Income and Expense FlexCards and OmniScripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_income_expenses_data_mapper.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_income_expenses_data_mapper.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf036357711b5d19e5bcf5720cd6c702ec120a04351a1fa4d273827f96984b67
description: The Cash Flow FlexCards and OmniScripts depend on these Data Mappers.
products:
  - Financial Services
release: "264"
---
# Data Mappers for Income and Expense FlexCards and OmniScripts

The Cash Flow FlexCards and OmniScripts depend on these Data Mappers.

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

## FSCCashFlowTransformIncome Data Mapper Transform

Transform party income.

Called By: FSCCashFlow\_RetrieveIncome Integration Procedure

## FSCCashFlowRetrievePartyIncome Data Mapper Extract

Retrieve party income for a list of accounts.

Called By: FSCCashFlow\_RetrieveIncome Integration Procedure

## FSCCashFlowSavePartyIncome Data Mapper Load

Save party income.

Called By: FSCCashFlow\_SavePartyIncome Integration Procedure

## FSCCashFlowAddExpense Data Mapper Transform

Add income to income list.

Called By: FSCCashFlowAddPartyExpense OmniScript

## FSCCashFlowAddIncome Data Mapper Transform

Add income to income list.

Called By: FSCCashFlowAddPartyIncome OmniScript

## FSCCashFlowRetrievePartyExpense Data Mapper Extract

Retrieve party expenses for a list of accounts.

Called By: FSCCashFlow\_RetrieveExpenseForRecordID Integration Procedure

## FSCCashFlowSaveExpense Data Mapper Load

Save party expense records.

Called By: FSCCashFlow\_SavePartyExpense Integration Procedure

## FSCCashFlowTransformExpenseRecord Data Mapepr Transform

Transform party expense records to include Recurrence Interval and Type values.

Called By: FSCCashFlow\_RetrieveExpenseForRecordID Integration Procedure

## FSCCashFlowRemoveDuplicateIncomeExpenseRecords Data Mapper Transform

Remove duplicate income and expense records.

Called By: FSCCashFlow\_RetrieveExpenseForRecordID Integration Procedure

## FSCCashFlowRetrieveMembersOnHouseholdAccount Data Mapper Extract

Retrieve members associated with a household account.

Called By: FSCCashFlow\_RetrieveMembers Integration Procedure

## FSCCashFlowRetrieveAccountRecordType Data Mapper Extract

Retrieve account record type.

Called By: FSCCashFlow\_DeleteExpense Integration Procedure

## FSCCashFlowRetrievePartyRelationshipGroupMembers Data Mapper Transform

Retrieve members on the Party Relationship Group record.

Called By: FSCCashFlow\_DeleteExpense Integration Procedure

## FSCCashFlowRetrieveIncomeSelectedTimeFrame Data Mapper Turbo Extract

Retrieve the time frame of the income.

Called By: FSCCashFlow\_CalculateIncomeExpenseSummary Integration Procedure

## FSCCashFlowRetrieveExpenseSelectedTimeFrame Data Mapper Extract

Retrieve the time frame of the expense.

Called By: FSCCashFlow\_CalculateIncomeExpenseSummary Integration Procedure