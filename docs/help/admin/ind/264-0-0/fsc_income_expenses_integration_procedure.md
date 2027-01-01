---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb0e376b2aff18dc6298193d0470eb0ad9c24b7a4ddcd6628c318beffff6996e
title: Integration Procedures for Cash Flow Income FlexCards and OmniScripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_income_expenses_integration_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_income_expenses_integration_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d5c4265317155b6c2d31b4daffa07f037f73fc109a9a7788817fbd86624ff54
description: The Cash Flow FlexCards depend on these Integration Procedures.
products:
  - Financial Services
release: "264"
---
# Integration Procedures for Cash Flow Income FlexCards and OmniScripts

The Cash Flow FlexCards depend on these Integration Procedures.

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

## FSCCashFlow\_SavePartyIncome Integration Procedure

Save party income.

Called By:

- FSCCashFlowEditIncome FlexCard
- FSCCashFlowAddPartyIncome OmniScript

Calls:

- fsccashflow.FSCCashFlowUtil Apex Class, PerformIncomeValidation Method
- fsccashflow.FSCCashFlowUtil Apex Class, HandleUpsertError method
- FSCCashFlowSavePartyIncome Data Mapper Post

## FSCCashFlow\_RetrieveIncome Integration Procedure

Retrieve the party income for a person account or household.

Called By: FSCCashFlowIncomeListView FlexCard

Calls:

- FSCCashFlow\_RetrieveMembers
- FSCCashFlowRetrievePartyIncome Data Mapper Extract
- fsccashflow.FSCCashflowUtil Apex Class, GetPartyIncomeFrequencyLabel Method
- fsccashflow.FSCCashflowUtil Apex Class, GetPartyIncomeTypeLabel Method
- fsccashflow.FSCCashflowUtil Apex Class, GetPartyIncomeStatusLabel Method
- FSCCashFlowTransformIncome Data Mapper Transform
- fsccashflow.FSCCashflowUtil Apex Class, CheckCrudOnIncome Method

## FSCCashFlow\_DeleteIncomeRecord Integration Procedure

Delete party income record.

Called By: FSCCashFlowDeleteIncome FlexCard

## FSCCashFlow\_RetrieveExpenseForRecordID Integration Procedure

Retrieve party expenses associated with the record ID.

Called By: FSCCashFlowExpenseListView FlexCard

Calls:

- FSCCashFlow\_RetrieveMembers Integration Procedure
- FSCCashFlowRetrievePartyExpense Data Mapper Extract
- fsccashflow.FSCCashflowUtil Apex Class, GetPartyExpenseFrequencyLabel Method
- fsccashflow.FSCCashflowUtil Apex Class, GetPartyExpenseTypeLabel Method
- fsccashflow.FSCCashflowUtil Apex Class, GetPartyExpenseStatusLabel Method
- FSCCashFlowTransformExpenseRecord Data Mapper Transform
- fsccashflow.FSCCashflowUtil Apex Class, CheckCrudOnExpense Method

## FSCCashFlow\_SavePartyExpense Integration Procedure

Save party expense.

Called By:

- FSCCashFlowEditExpense FlexCard
- FSCCashFlowAddPartyExpense OmniScript

Calls:

- fsccashflow.FSCCashFlowUtil Apex Class, PerformExpenseValidation Method
- FSCCashFlowSaveExpense Data Mapper Post
- fsccashflow.FSCCashFlowUtil Apex Class, HandleUpsertError Method

## FSCCashFlow\_DeleteExpense Integration Procedure

Delete party expense record.

Called By: FSCCashFlowDeleteExpense FlexCard

Calls:

- FSCCashFlowRetrieveAccountRecordType Data Mapper Extract
- FSCCashFlowRetrievePartyRelationshipGroupMembers Data Mapper Transform

## FSCCashFlow\_RetrieveMembers Integration Procedure

Retrieve members of a household.

Called By:

- FSCCashFlow\_RetrieveIncome Integration Procedure
- FSCCashFlow\_RetrieveExpenseForRecordID Integration
- FSCCashFlow\_CalculateIncomeExpenseSummary Integration Procedure
- FSCD

Calls:

- fsccashflow.FSCCashFlowUtil Apex Class, CheckReadAccess Method
- FSCCashFlowRetrieveAccountRecordType Data Mapper Extract
- FSCCashFlowRetrieveMembersOnHouseholdAccount Data Mapper Extract
- FSCCashFlowRetrievePartyRelationshipGroupMembers Data Mapper Extract

## FSCCashFlow\_CalculateIncomeExpenseSummary Integration Procedure

Calculate a summary of party income and party expense for a household or a person account.

Called By: FSCCashFlow FlexCard

Calls:

- FSCCashFlow\_RetrieveMembers Integration Procedure
- fsccashflow.FSCCashFlowUtil Apex Class, GetDurationDateRange Method
- FSCCashFlowRetrieveIncomeSelectedTimeFrame Data Mapper Turbo
- FSCCashFlowRetrieveExpenseSelectedTimeFrame Data Mapper Extract
- fsccashflow.FSCCashFlowUtil Apex Class, calculateIncomeExpenseSummary Method