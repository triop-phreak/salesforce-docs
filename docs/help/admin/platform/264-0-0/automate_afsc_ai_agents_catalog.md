---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ec9721315453429cba1b55484f7dd723b19be1ec35cb90e5fdd20cd99d2474c
title: AI Agents Catalog for Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_ai_agents_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd9d68e8a9ca8665a9a3f5ecdf927f8cf52dffc4d39f10d6b615f99661dea226
description: Use this catalog to select the right AI agent for each type of task in Regrello.
products:
  - Cross Cloud
release: "264"
---
# AI Agents Catalog for Regrello

Use this catalog to select the right AI agent for each type of task in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d25049e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d25049e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## How to Choose an Agent

Choose the agent whose purpose aligns with the expected output and required source data. If a task spans multiple domains, break it into separate tasks and assign each to the most appropriate agent.

## Agent Comparison

Use this table to compare agents and find the right one for your task.

   
| Agent | Best For | Key Capabilities | Learn More |
| --- | --- | --- | --- |
| Generalist (Beta) | Complex, multi-step tasks that span multiple domains | Logic-based routing, rule-based decisions, document classification and generation, table operations, calculations, and data source queries. Uses Python for accuracy with large datasets. | [Generalist Agent (Beta)](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_generalist.htm&release=264.0.0&type=5 "Use the Generalist Agent (beta) to automate a broad range of tasks in Regrello. Supported tasks include routing decisions, calculations, data source queries, table operations, and document processing.") |
| Flash | Quick, simple decision-making tasks optimized for speed | Rules-based routing, document classification, task approval or rejection, data extraction from text fields, and large form prefill. | [Flash Agent](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_flash.htm&release=264.0.0&type=5 "Use the Regrello Flash Agent to route and triage work, approve or reject tasks, extract simple information from documents, and fill out forms.") |
| Document | Document generation, summarization, comparison, and structured extraction | Extract data from PDFs, images, CSV, .docx, .pptx, and .xlsx files. Summarize documents, fill .docx templates, compare .docx files, and extract tables from consistently formatted files. | [Document Agent](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_document.htm&release=264.0.0&type=5 "Use the Document Agent to extract more complicated information from documents, such as images and tables, in Regrello.") |
| Document Reader (Beta) | Extracting fields and tables from unstructured or variable-format documents | Field value extraction with keyword search, per-field instructions, multi-value support, and tabular data extraction from PDFs and images. | [Document Reader Agent (Beta)](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_document_reader.htm&release=264.0.0&type=5 "Understand the capabilities, inputs, and limitations of the Document Reader agent (Beta) in Regrello.") |
| Tabular | Manipulating tables, line items, and spreadsheet data by using SQL | Filter tables, add calculated columns, sum columns, combine tables with joins, compare tables, and aggregate data by groups. | [Tabular Agent](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_tabular.htm&release=264.0.0&type=5 "Use the Tabular agent to work with tables, line items, and spreadsheets in Regrello.") |
| Excel (Beta) | Tasks that use existing Excel spreadsheets or CSV files | Run Excel spreadsheet formulas on task data (formula-based), or process CSV files with row-level filtering and calculated columns (tabular data). Generates an audit workbook. | [Excel Agent (Beta)](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_excel.htm&release=264.0.0&type=5 "Use the Excel Agent (beta) as an automation engine in Regrello. Upload a spreadsheet to drive formula-based calculations, or pass CSV files for row-level operations across tabular data.") |
| Regrello | General tasks including data source searches and calculations | Data source search by column or keyword, simple multi-step calculations, date difference calculations, and date offset calculations. | [Regrello Agent](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_regrello.htm&release=264.0.0&type=5 "Use the Regrello Agent to search for information and perform calculations in Regrello.") |

To learn more, explore these links.

- **[Excel Agent (Beta) in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_excel.htm&release=264.0.0&type=5)**  
    Use the Excel Agent (beta) as an automation engine in Regrello. Upload a spreadsheet to drive formula-based calculations, or pass CSV files for row-level operations across tabular data.
- **[Generalist Agent (Beta) in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_generalist.htm&release=264.0.0&type=5)**  
    Use the Generalist Agent (beta) to automate a broad range of tasks in Regrello. Supported tasks include routing decisions, calculations, data source queries, table operations, and document processing.
- **[Flash Agent in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_flash.htm&release=264.0.0&type=5)**  
    Use the Regrello Flash Agent to route and triage work, approve or reject tasks, extract simple information from documents, and fill out forms.
- **[Document Agents in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_document_compare.htm&release=264.0.0&type=5)**  
    Regrello has two document agents. Understand the differences to choose the right one for your task.
- **[Tabular Agent in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_tabular.htm&release=264.0.0&type=5)**  
    Use the Tabular agent to work with tables, line items, and spreadsheets in Regrello.
- **[Regrello Agent in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_regrello.htm&release=264.0.0&type=5)**  
    Use the Regrello Agent to search for information and perform calculations in Regrello.

#### See Also

- [AI Agent Limits and Considerations in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_limits.htm&release=264.0.0&type=5 "Review AI agent limitations and considerations before assigning a task to an agent.")
- [Assign a Task to an AI Agent in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_assign_task_to_ai_agent.htm&release=264.0.0&type=5 "Assign a task to an AI agent in Regrello and provide the inputs needed for reliable completion.")