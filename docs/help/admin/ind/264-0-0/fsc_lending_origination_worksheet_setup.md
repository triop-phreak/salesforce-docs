---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f82d8dc2b9812ffb088921b2ff411bf9b7953a1c341e95d488f604600101bf96
title: Set Up Origination Worksheet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_origination_worksheet_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_origination_worksheet_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6aa413c09a72a00b6a059ceb3b0cebd43d19a7506be642c72c9223b66c59dd29
description: Create a worksheet definition and configure rows, cells, and formulas to support your lending business rules. Then add the worksheet to a record page so your relationship managers, together with underwriters, credit analysts, or credit officers, can use it.
products:
  - Financial Services
release: "264"
---
# Set Up Origination Worksheet

Create a worksheet definition and configure rows, cells, and formulas to support your lending business rules. Then add the worksheet to a record page so your relationship managers, together with underwriters, credit analysts, or credit officers, can use it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Digital
                Lending</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d104745e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d104745e66 ">To set up Origination Worksheet for Lending:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d104745e66 ">Digital Lending permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin, turn on the feature as described in [Turn On Origination Worksheet](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_origination_worksheet_turn_on.htm&release=264.0.0&type=5 "Build reusable calculations and business logic for origination products. Define dynamic, configurable calculations one time and apply them across multiple origination scenarios."). For background on worksheet definitions and calculations, see [Origination Worksheet](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_origination_worksheet_overview.htm&release=264.0.0&type=5 "Calculate and analyze financial data such as income, expenses, liabilities, and cash flow directly on a record. Your relationship managers, together with underwriters, credit analysts, or credit officers, can price and evaluate loan applications without leaving Salesforce.").

1. From Setup, go to the **Origination Worksheet Definition** page and create a worksheet definition.
    
    Start from a blank worksheet definition or from the financial calculations worksheet template that ships with Origination Worksheet.
2. Define the data sources for the worksheet definition, such as the Salesforce objects and fields that supply income, expense, and liability data.
3. Configure the rows for the worksheet grid.
    
    For each row, map the columns to show, such as the last 6 months. Select the field and aggregation to show, such as the sum of an income amount. Add conditions where needed. For example, limit a row to expense records that have an associated party financial liability record.
4. Configure cell formulas that calculate values from other rows and cells.
    
    For example, define a net income cell as gross income minus total expenses minus total liabilities.
5. Save the worksheet definition.
    
    Worksheet definitions support versioning, so you can save and maintain multiple versions of the same worksheet definition.
6. In Lightning App Builder, open the record page where you want the worksheet to appear and drag the **Origination Worksheet** component to the page.
7. On the **Origination Worksheet** component, select the worksheet definition to display.
8. Save the record page.

After you add the Origination Worksheet to a record page, your relationship managers, with credit analysts, or underwriters, can review the worksheet's financial data. They can edit values to model scenarios and save snapshots to compare different versions of the data. For details, see [Snapshots and Scenario Comparison](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_origination_worksheet_overview.htm&release=264.0.0&type=5).