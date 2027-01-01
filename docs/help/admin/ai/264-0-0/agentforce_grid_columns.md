---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ba3d8425dddd48db43de5273ee3578254440ffdb1651c4a9e26b3081d72b5ca
title: Agentforce Grid Columns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agentforce_grid_columns.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agentforce_grid_columns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dc102571d199dce3895cf277202dd36f56b6eef1451108ca81c28ca7c26e194
description: Agentforce Grid uses data columns to connect your CRM and Data 360 data and action columns to do things with the data. The columns build on each other, from left to right.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Agentforce Grid Columns

Agentforce Grid uses data columns to connect your CRM and Data 360 data and action columns to do things with the data. The columns build on each other, from left to right.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

## Data Columns

 
| Column | Description |
| --- | --- |
| Data Model Object | Pulls data from Data 360 |
| Object | Pulls CRM data |

## Action Columns

 
| Column | Description |
| --- | --- |
| Agent | Brings in an existing Agentforce Agent |
| Agent Test | Batch-tests agents by using test utterances |
| AI | Creates inline prompts and uses LLMs to generate, summarize, or extract content |
| Evaluation | Contains evaluations and metrics for evaluating agents and prompt templates |
| Formula | Builds custom expressions by using Salesforce Expression Language |
| Invocable Action | Accesses standard and custom invocable actions |
| Lookup | Imports related records |
| Prompt Template | Adds an existing prompt template from Prompt Builder |
| Text | Creates a writable space to add your own text |
| Update Record | Writes values from the worksheet back to a field in CRM |
| Web Search | Uses an LLM to search the web for relevant content |

## Column Settings

Every column contains these fields:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215041e257">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d215041e260">description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d215041e257 ">Column Name</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215041e260 ">The name of the column. You can change the name by editing the column.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d215041e257 ">Run Settings</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215041e260 ">Options for running the column automatically when the worksheet updates and adding run
              conditions. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d215041e257 ">Apply Mode</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d215041e260 ">
              <p>Run Per Row: Use this mode when you’re referencing data in another column or when you
                want the same value replicated across all rows</p>
              <p style="margin-bottom:0;"> Import: Use this mode when you’re generating or querying a list of items and want the
                resulting list split into different rows.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Referencing Columns

Query against columns by referencing them. To reference a column, @ mention it or, if you’re working in SOQL, pass the values in as strings. For example:

```
SELECT Id, Subject, Status, Priority, ActivityDate, OwnerId, WhatId, CreatedDate
FROM Task
WHERE WhatId = '{Account.ID}'
ORDER BY CreatedDate DESC
```

Check that you have the correct syntax so you get the reference you want. For example, {columnName.field} points to a specific JSON key, and {columnName} passes the entire cell data.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_tip.png)

Tip

When working in SOQL and with some formulas, format your references as strings to preserve type consistency. For example: '{Account.Id}'.

## Column JSON

Many column types include a structured JSON view.

- Salesforce
- Data Model Object
- Lookup
- Prompt Template
- Agent
- Evaluation
- Invocable Action

To see the JSON, click a column cell to open a preview panel and click **JSON**. Use this interactive viewer to search for keys and values. You can also extract a value to a new column by clicking **+**.