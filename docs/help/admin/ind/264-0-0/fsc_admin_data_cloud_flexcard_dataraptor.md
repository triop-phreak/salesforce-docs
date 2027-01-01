---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94209ef8b429fd21bfffc58c9ec64639bfb1c28adbf53e4a5913ff8e460d91f9
title: Omnistudio Data Mapper for Data 360 for Financial Services Cloud Flexcards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_flexcard_dataraptor.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_flexcard_dataraptor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd96b98f1e449110dff2057fb9d63300d4b0dd81a0c91e8658d4cacaa8c530f7
description: The Data 360 for Financial Services Cloud Flexcards depend on these Data Mappers.
products:
  - Financial Services
release: "264"
---
# Omnistudio Data Mapper for Data 360 for Financial Services Cloud Flexcards

The Data 360 for Financial Services Cloud Flexcards depend on these Data Mappers.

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

## FSCDataCloudTransformIncomeExpenseData Data Mapper Transform

Transform the calculated insight data to show on the FSCDataCloudShowIncomeExpenses Flexcard.

Called By:

- FSCDataCloud\_RetrieveIncomeExpenseData Integration Procedure
- FSCDataCloud\_RetrieveCashFlowSummaryForPersonAccount Integration Procedure
- FSCDataCloud\_RetrieveCashFlowSummaryForAllMembers Integration Procedure

## FSCDataCloudRetrieveFinancialAccounts Data Mapper Extract

Retrieve all financial accounts associated with an account.

Called By:

- FSCDataCloud\_RetrieveIncomeExpenseData Integration Procedure

## FSCDataCloudRetrieveHouseholdMemberDetails Data Mapper Extract

Retrieve all members and member details associated with a household account.

Called By:

- FSCDataCloud\_RetrieveIncomeExpenseData Integration Procedure