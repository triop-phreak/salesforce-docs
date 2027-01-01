---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0099c967e6380bc65a3a4558aa150c2e467b924431c73c29d5e555449c71508
title: Tabular Agent in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_ai_agent_tabular.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_tabular.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd93c179a3a347f9e948a098cf96653f19acb04e6a5329660c709833effb7bc3
description: Use the Tabular agent to work with tables, line items, and spreadsheets in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Tabular Agent in Regrello

Use the Tabular agent to work with tables, line items, and spreadsheets in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d22609e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d22609e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## When to Use the Tabular Agent

Use for tasks that require more complex calculations or reasoning. The Tabular Agent is an expert at manipulating tabular data. It writes and runs SQL queries, which makes it powerful and flexible for filtering, joining, aggregating, and comparing tables.

For tasks that use Excel spreadsheet formulas to process data, use the Excel Agent instead. See [Excel Agent (Beta) in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_excel.htm&release=264.0.0&type=5 "Use the Excel Agent (beta) as an automation engine in Regrello. Upload a spreadsheet to drive formula-based calculations, or pass CSV files for row-level operations across tabular data."). For tasks that require Python-based calculations, use the Generalist Agent instead. See [Generalist Agent (Beta) in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_generalist.htm&release=264.0.0&type=5 "Use the Generalist Agent (beta) to automate a broad range of tasks in Regrello. Supported tasks include routing decisions, calculations, data source queries, table operations, and document processing.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note The Tabular Agent can't create tables from scratch. To create or extract a table, create another task that uses the appropriate agent, for example, the Document Agent or the Regrello Agent, and then pass the table to the Tabular Agent.

## Capabilities

  
| Capability | Description | Example |
| --- | --- | --- |
| Filter tables | Select rows based on one or more conditions. | Find parts where the country of origin isn’t USA. |
| Add calculated columns | Create a column by applying formulas to existing columns. | Add a `Total` column that use `Total = Quantity * Unit Price`. |
| Sum up columns | Compute totals or subtotals for numeric columns. | Calculate subtotal by summing the Total column from line items. |
| Combine tables | Merge two or more tables that use SQL joins on shared keys. | Join Item list and Tariff rates on `hs_code` to add a `tariff_rate` column to each item row. |
| Compare tables | Identify differences across two versions or related tables. | Find rows where invoice price doesn't match contract price by Product ID. |
| Aggregate data | Group rows and perform aggregate calculations. | Group by Category and compute the total Amount for each category. |