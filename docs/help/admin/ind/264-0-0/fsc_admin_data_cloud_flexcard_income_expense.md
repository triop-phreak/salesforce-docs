---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3dc6cc719fd7493f5017406a3d5dcb50915c539bfb1c81df06939d6814e32a3
title: Client Income and Expenses Flexcards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_flexcard_income_expense.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_flexcard_income_expense.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d69a7c860015617ceecf384ed418f0a6f8d0187d66b6d60733a1fab3af7ed65
description: Data 360 for Financial Services Cloud Flexcard.
products:
  - Financial Services
release: "264"
---
# Client Income and Expenses Flexcards

Data 360 for Financial Services Cloud Flexcard.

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

## FSCDataCloudShowIncomeExpenses Flexcard

Show monthly income and expenses for the selected time frame and a summary of the income and expenses for the selected time frame. This is the top-level Flexcard, which can be added to a Person Account record page.

Data Source: FSCDataCloud\_RetrieveIncomeExpenseData Integration Procedure

Child Flexcard: FSCDataCloudIncomeExpenseGraph

Calls: FSCDataCloud\_RetrieveIncomeExpenseData Integration Procedure

## FSCDataCloudIncomeExpenseGraph FlexCard

Show monthly income and expenses in a bar graph for the selected time frame.

Data Source: Same as parent.

Parent Flexcard: FSCDataCloudShowIncomeExpenses

## FSCDataCloudIncomeExpenseCards Flexcard

Show income and expense cards for the selected timeframe. .

Data Source: Same as parent.

Parent Flexcard: FSCDataCloudShowIncomeExpenses