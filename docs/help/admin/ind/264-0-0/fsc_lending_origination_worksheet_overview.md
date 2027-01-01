---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3a557e96b9db28519278c788f9c24b4fdfeb896feae0e1be27112b92484747a
title: Origination Worksheet for Digital Origination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_origination_worksheet_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_origination_worksheet_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e5fd1a8b6d40ae26a12bf42204d41a86b6de4c958576c26e2f7fbc49044d3d7
description: Calculate and analyze financial data such as income, expenses, liabilities, and cash flow directly on a record. Your relationship managers, together with underwriters, credit analysts, or credit officers, can price and evaluate loan applications without leaving Salesforce.
products:
  - Financial Services
release: "264"
---
# Origination Worksheet for Digital Origination

Calculate and analyze financial data such as income, expenses, liabilities, and cash flow directly on a record. Your relationship managers, together with underwriters, credit analysts, or credit officers, can price and evaluate loan applications without leaving Salesforce.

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
    </table>

## Calculate and Analyze Financial Data in One Place

Origination Worksheet brings pricing calculations and financial analysis together on a single record page. Your relationship managers can use it to calculate pricing for a loan. Your reviewers and operations teams, together with underwriters, credit analysts, or credit officers, use it to analyze a borrower's financial stability, cash flow, and tradeline data. Instead of switching between systems or building manual spreadsheets, your team works from a single worksheet that pulls data directly from Salesforce records.

You create and manage worksheet definitions that determine what data appears and how it's calculated. After you set up a worksheet definition, add it to a record page so your team can use it during origination without knowing how to configure worksheets.

## Worksheet Definitions, Rows, and Cells

A worksheet definition is the configuration that determines what a worksheet displays and calculates. Each worksheet definition includes rows and cells.

Rows pull data from Salesforce records, such as income, expense, or liability records, and can aggregate that data. For example, a row can sum income amounts over the last 6 months. Rows can also apply conditions to filter which records are included.

Cells calculate values by using formulas that reference other rows and cells. For example, a net income cell calculates gross income minus total expenses minus total liabilities. Because cells can reference other cells, you can build multi-step calculations, such as a debt-to-income ratio that depends on other calculated values.

Worksheet definitions support versioning, so you can save and maintain multiple versions of the same worksheet definition as your business rules change.

## Snapshots and Scenario Comparison

Your relationship managers, together with underwriters, credit analysts, or credit officers, can edit worksheet values to model different scenarios, such as adjusting a loan term to see its effect on affordability. They can save these edits as snapshots and compare snapshots side by side to evaluate different financial pictures for the applicant. These snapshots help your team explore options and document their analysis without losing the original data.

## Financial Analysis Worksheet Template

Origination Worksheet ships with a financial analysis worksheet template that you can use as a starting point instead of building a worksheet definition from scratch. The template includes common rows and cell formulas for financial calculations, such as income, expense, and liability aggregations. You can use the template as-is or customize it to match your lending business rules.

- **[Turn On Origination Worksheet](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_origination_worksheet_turn_on.htm&release=264.0.0&type=5)**  
    Build reusable calculations and business logic for origination products. Define dynamic, configurable calculations one time and apply them across multiple origination scenarios.
- **[Set Up Origination Worksheet](https://help.salesforce.com/s/articleView?id=ind.fsc_lending_origination_worksheet_setup.htm&release=264.0.0&type=5)**  
    Create a worksheet definition and configure rows, cells, and formulas to support your lending business rules. Then add the worksheet to a record page so your relationship managers, together with underwriters, credit analysts, or credit officers, can use it.