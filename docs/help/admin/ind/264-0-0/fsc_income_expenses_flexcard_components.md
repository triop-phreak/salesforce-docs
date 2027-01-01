---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fb56b988df519c9aa8bed909fd3e92632880598297a3843bbc4b2d2aaa8b2e3
title: Cash Flow Party Income and Expense FlexCards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_income_expenses_flexcard_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_income_expenses_flexcard_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c1ce6160f6aa906e07faf8191306b08f32305f81673a330d35f503d02aa14bd
description: The cash flow FlexCards show cash flow summary, graph, and income and expenses.
products:
  - Financial Services
release: "264"
---
# Cash Flow Party Income and Expense FlexCards

The cash flow FlexCards show cash flow summary, graph, and income and expenses.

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

## FSCCashFlow FlexCard

The FSCCashFlow FlexCard shows a cash flow summary, graph, and income and expenses. This is the top-level FlexCard that you can add to a Household or Account record page.

Data Source: FSCCashFlow\_CalculateIncomeExpenseSummary Integration Procedure

Child FlexCards:

- FSCCashFlowIncomeExpenseCards
- FSCCashFlowIncomeListView
- FSCCashFlowExpenseListView

Calls:

- FSCCashFlow\_CalculateIncomeExpenseSummary Integration Procedure

## FSCCashFlowIncomeExpenseCards FlexCard

Display income and expense summary for the selected time frame.

Data Source: Same as parent.

Parent FlexCard: FSCCashFlow

## FSCCashFlowIncomeListView FlexCard

Display party income records associated with a person account, household account, or party relationship group.

Data Source: FSCCashFlow\_RetrieveIncome Integration Procedure

Parent FlexCards: FSCCashFlow

Child FlexCard: FSCCashFlowIncomeListRow

Calls:

- FSCCashFlow\_RetrieveIncome Integration Procedure
- FSCCashFlowRemoveDuplicateIncomeExpenseRecords Data Mapper
- FSCCashFlowAddPartyIncome OmniScript

## FSCCashFlowAddPartyIncome FlexCard

Add party income.

Data Source: Same as parent.

Parent FlexCard: FSCCashFlow

Child FlexCards:

- FSCCashFlowDisplayPartyIncomeHeaders
- FSCCashFlowDisplayPartyIncomeRows

## FSCCashFlowDisplayPartyIncomeHeaders FlexCard

Display party income column header. 

Data Source: Same as parent.

Parent FlexCard: FSCCashFlowAddPartyIncome

## FSCCashFlowIncomeListRow FlexCard

Display income record values.

Data Source: Same as parent.

Parent FlexCard: FSCCashFlowIncomeListView

## FSCCashFlowDeleteIncome FlexCard

Delete party income record.

Data Source: Same as parent.

Parent FlexCard: FSCCashFlowIncomeListView FlexCard

Calls:

- FSCCashFlow\_DeleteIncomeRecord Integration Procedure

## FSCCashFlowEditIncome FlexCard

Edit party income record.

Data Source: Same as parent.

Parent FlexCard: FSCCashFlowIncomeListView

Calls:

- FSCCashFlow\_SavePartyIncome Integration Procedure

## FSCCashFlowDisplayPartyIncomeRows FlexCard

Display party income rows.

Data Source: Same as parent.

Parent FlexCard: FSCCashFlowAddPartyIncome

## FSCCashFlowExpenseListView FlexCard

Display party expense records associated with a person account, household account, or party relationship group.

Data Source: FSCCashFlow\_RetrieveExpenseForRecordId Integration Procedure

Parent FlexCard: FSCCashFlow

Calls:

- FSCCashFlow\_RetrieveExpenseForRecordId Integration Procedure
- FSCCashFlowRemoveDuplicateIncomeExpenseRecords Data Mapper

## FSCCashFlowAddPartyExpense FlexCard

Display party expense fields.

Data Source: Same as parent.

Parent FlexCard: FSCCashFlowIncomeExpenseCards FlexCard

Child FlexCard:

- FSCCashFlowDisplayPartyExpenseHeaders
- FSCDisplayPartyExpenseRows

Calls:

- FSCCashFlowAddPartyExpense OmniScript

## FSCCashFlowDisplayPartyExpenseHeader FlexCard

Display party expense column header.

Data Source: Same as parent.

Parent FlexCard(s): FSCCashFlowAddPartyExpense

## FSCCashFlowExpenseListRow FlexCard

Display expense record values.

Data Source: Same as parent.

Parent FlexCard: FSCCashFlowExpenseListView

## FSCCashFlowDeleteExpense FlexCard

Delete expense record.

Data Source: Same as parent.

Parent FlexCard: FSCCashFlowExpenseListView FlexCard

Calls:

- FSCCashFlow\_DeleteExpense Integration Procedure

## FSCCashFlowEditExpense FlexCard

Edit expense record.

Data Source: Same as parent.

Parent FlexCard: FSCCashFlowExpenseListView FlexCard

Calls:

- FSCCashFlow\_SavePartyExpense Integration Procedure

## FSCCashFlowDisplayPartyExpenseRows FlexCard

Display party expense rows.

Data Source: Same as parent.

Parent FlexCard: FSCDisplayPartyExpenseRows