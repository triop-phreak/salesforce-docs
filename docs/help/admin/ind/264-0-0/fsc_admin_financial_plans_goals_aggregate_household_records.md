---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d52c99a4923f1f14870c99351f65488cb8c22d22ba1b88bbe9911b09d648e9e2
title: Aggregate Household Records on the Financial Plans Details Flexcard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_financial_plans_goals_aggregate_household_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_financial_plans_goals_aggregate_household_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88bbf37acc23bb1cafdcbb11385ab9bbd8e6d6f8743bc982a80e33d6b9c7e171
description: To see household details during financial planning meetings, create a household API definition that retrieves household details and related records for a client. Then, add it to the Financial Plans Details Flexcard.
products:
  - Financial Services
release: "264"
---
# Aggregate Household Records on the Financial Plans Details Flexcard

To see household details during financial planning meetings, create a household API definition that retrieves household details and related records for a client. Then, add it to the Financial Plans Details Flexcard.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122450e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122450e71 ">To aggregate household records on the Financial Plans Details Flexcard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122450e71 ">
              <p dir="ltr">Financial Services Cloud Extensions OR FSC Sales</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Omnistudio User OR Omnistudio Admin permissions set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Create an API record aggregation using rollup definitions](https://help.salesforce.com/s/articleView?id=ind.fsc_household_api_setup_rollup_definitions.htm&type=5&language=en_US).
2. To sync records in near real-time on the Flexcard, set up On-Demand Record Rollups.
3. Add the household API definition to the Financial Plans Details Flexcard.
    1. Edit a record page.
    2. Add the Flexcard component to the record page.
    3. Select the Financial Plans Details Flexcard.
    4. Enter the household API definition name in the Household API Definition Name field.
    5. Save your changes.