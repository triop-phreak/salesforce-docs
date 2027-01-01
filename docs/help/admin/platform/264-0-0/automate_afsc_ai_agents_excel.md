---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 602b82d6c82874c219541e378d36add7d14e7427da35d800a89d87d32c0347df
title: Excel Agent (Beta) in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_ai_agents_excel.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_excel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a541e6a0609064a9336f48df03154672c95830d9e9845d306ee475b1b85c99f
description: Use the Excel Agent (beta) as an automation engine in Regrello. Upload a spreadsheet to drive formula-based calculations, or pass CSV files for row-level operations across tabular data.
products:
  - Cross Cloud
release: "264"
---
# Excel Agent (Beta) in Regrello

Use the Excel Agent (beta) as an automation engine in Regrello. Upload a spreadsheet to drive formula-based calculations, or pass CSV files for row-level operations across tabular data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d17907e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d17907e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note This feature is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## What the Excel Agent Does

The Excel Agent supports two types of tasks: formula-based calculations by using Excel spreadsheets, and row-level operations on tabular data from CSV files. For both task types, the agent generates a calculation audit workbook (.xlsx) that documents how it completed the task.

For formula-based tasks, the agent runs the task's **Share information** field values through Excel spreadsheet formulas. It extracts the results into the task's **Request information** fields.

For tabular-data tasks, the agent processes the CSV file from an upstream task through the Excel Agent task's **Share information** fields. Operations can include filtering rows or adding calculated columns. The agent stores tabular results as a **Request information** document field. It can also store individual values in single-value fields.

## When to Use the Excel Agent

The Excel Agent is best when your task already involves Excel spreadsheets or CSV files. Assign a task to the Excel Agent to apply existing spreadsheet logic or process CSV files without rewriting that work as task instructions.

Configure a formula-based task when you have an Excel spreadsheet with formulas that do the calculation work. For example, if you have a supplier risk scoring spreadsheet with weighted formulas, upload it and let the Excel Agent handle the math.

Use the tabular-data approach when an upstream task produces a CSV file that requires row-level processing. For example, filter a list of purchase orders or add a calculated total column. The Excel Agent stores the results as a new CSV file. It can also store individual values in single-value fields.

## Limitations

- For formula-based tasks that use an uploaded Excel file, only .xlsx files are supported in the **Documents** field. The .xls, .numbers, and .csv formats are not supported.
- For formula-based tasks, upload the Excel file directly to the task's **Documents** field. You can't pass a dynamic Excel file through a **Share information** field.
- The agent can't insert documents, signatures, or data sources into the Excel file.

- **[Formula-Based Tasks with the Excel Agent (Beta)](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_excel_formula_based_tasks.htm&release=264.0.0&type=5)**  
    In formula-based tasks, the Excel Agent uses an existing or generated Excel file to calculate results from stored field values of upstream tasks. The agent stores the results in the task's output fields when Regrello runs a workflow based on the blueprint.
- **[Tabular Data Tasks with the Excel Agent (Beta)](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_excel_tabular_data_tasks.htm&release=264.0.0&type=5)**  
    In tabular-data tasks, the Excel Agent processes a CSV file from an upstream task and stores tabular results as a CSV file. It can also store individual values, such as a total or count, in single-value fields.