---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2839625ccfe4772a0d46da2aa3775505723085e6e69ca3cda277b66a68988375
title: Client Cash Flow by Category Flexcards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_cloud_flexcard_cash_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_cloud_flexcard_cash_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a2e027f3f5d16dfa3dcd0e1f3d5a6f7910f2491174b435e7e6d0702b760153d
description: Data 360 for Financial Services Cloud Flexcard.
products:
  - Financial Services
release: "264"
---
# Client Cash Flow by Category Flexcards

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

## FSCDataCloudCashFlowByCategory Flexcard

Shows the client’s income and expenses for the last month grouped by category. This is the top-level Flexcard, which can be added to a Person Account record page.

Data Source: FSCDataCloud\_RetrieveCashFlowByCategoryData Integration Procedure

Child Flexcard: FSCDataCloudCashFlowByCategoryPicChart

Calls: FSCDataCloud\_RetrieveCashFlowByCategoryData Integration Procedure

## FSCDataCloudCashFlowByCategoryPieChart Flexcard

Shows the client’s income and expenses for the last month grouped by category. This is the top-level Flexcard, which can be added to a Person Account record page.

Data Source: Same as parent.

Parent Flexcard: FSCDataCloudCashFlowByCategoryPieChart