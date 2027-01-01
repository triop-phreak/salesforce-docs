---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8f5b521035c2af654c5d9650c3bd405fa6802b9cdc83755c1ef1217a860b056
title: Integration Procedures for Data 360 for Financial Services Cloud Flexcards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_flexcard_integration_procedure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_flexcard_integration_procedure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 536d9992362946bf1209388b6a04f06ab384c9177f23c26c3c9b9d3656773ee3
description: The Data 360 for Financial Services Cloud Flexcards depend on these Integration Procedures.
products:
  - Financial Services
release: "264"
---
# Integration Procedures for Data 360 for Financial Services Cloud Flexcards

The Data 360 for Financial Services Cloud Flexcards depend on these Integration Procedures.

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

## FSCDataCloud\_RetrieveIncomeExpenseData Integration Procedure

Retrieve calculated insight data to show on the FSCDataCloudShowIncomeExpenses Flexcard.

Called By: FSCDataCloudShowIncomeExpenses Flexcard

Calls:

- industriespersonalizedfinance.CDPQuery Apex class, hasRecordAccess method
- industriespersonalizedfinance.CDPQuery Apex class, hasPersonAccount method
- industriespersonalizedfinance.CDPQuery Apex class, getCalculatedInsight
- FSCDataCloudTransformIncomeExpenseData Data Mapper Transform
- FSCDataCloudRetrieveHouseholdMemberDetails Data Mapper Extract
- FSCDataCloudRetrieveFinancialAccounts Data Mapper Extract
- FSCDataCloud\_RetrieveCashFlowSummaryForAllMembers Integration Procedure
- FSCDataCloud\_RetrieveCashFlowSummaryForPersonAccount Integration Procedure

## FSCDataCloud\_RetrieveCashFlowByCategoryData Integration Procedure

Retrieve calculated insight data to show on the FSCDataCloudCashFlowByCategory Flexcard.

Called By: FSCDataCloudCashFlowByCategory Flexcard

Calls:

- industriespersonalizedfinance.CDPQuery Apex class, hasRecordAccess method
- industriespersonalizedfinance.FSCPersonalizedFinanceUtil Apex Class, getIncomeExpenseCategories method
- getCalculatedInsight.CDPQuery Apex Class, hasPersonAccount method
- FSCDataCloud\_RetrieveCashFlowByCategoryDataForAllMembers Integration Procedure
- FSCDataCloud\_RetrieveCashFlowByCategoryDataForPersonAccount Integration Procedure

## FSCDataCloud\_RetrieveCashFlowByCategoryDataForAllMembers Integration Procedure

Retrieve calculated insight data to show cash flow by category for all members of a household account.

Called By: FSCDataCloudRetrieveCashFlowByCategoryData Integration Procedure

Calls:

- industriespersonalizedfinance.CDPQuery Apex class, getCalculatedInsightForAllFAsinMonth method
- industriespersonalizedfinance.FSCPersonalizedFinanceUtil Apex class, getIncomeExpenseCategories method

## FSCDataCloud\_RetrieveCashFlowByCategoryDataForPersonAccount Integration Procedure

Retrieve calculated insight data to show cash flow by category for a person account.

Called By: FSCDataCloudRetrieveCashFlowByCategoryData Integration Procedure

Calls:

- industriespersonalizedfinance.CDPQuery Apex class, getCalculatedInsight method
- industriespersonalizedfinance.FSCPersonalizedFinanceUtil Apex class, getIncomeExpenseCategories method

## FSCDataCloud\_RetrieveCashFlowSummaryForPersonAccount Integration Procedure

Retrieve Data 360 cash flow summary data for a person account.

Called By: FSCDataCloud\_RetrieveIncomeExpenseData Integration Procedure

Calls:

- industriespersonalizedfinance.CDPQuery Apex class, getCalculatedInsight method
- industriespersonalizedfinance.FSCPersonalizedFinanceUtil Apex class, computeIncomeForAllMembers method
- industriespersonalizedfinance.FSCPersonalizedFinanceUtil Apex class, computeExpenseForAllMembers method
- FSCDataCloudTransformIncomeExpenseData Data Mapper
- industriespersonalizedfinance.FSCPersonalizedFinanceUtil Apex class, processMonthlyIncomeExpense method

## FSCDataCloud\_RetrieveCashFlowSummaryForAllMembers Integration Procedure

Retrieve Data 360 cash flow summary data for all members of a household account.

Called By: FSCDataCloud\_RetrieveIncomeExpenseData Integration Procedure

Calls:

- industriespersonalizedfinance.CDPQuery Apex class, getCalculatedInsightForAllFAs method
- industriespersonalizedfinance.FSCPersonalizedFinanceUtil Apex class, computeIncomeForAllMembers method
- industriespersonalizedfinance.FSCPersonalizedFinanceUtil Apex class, computeExpenseForAllMembers method
- FSCDataCloudTransformIncomeExpenseData Data Mapper
- industriespersonalizedfinance.FSCPersonalizedFinanceUtil Apex class, processMonthlyIncomeExpense method