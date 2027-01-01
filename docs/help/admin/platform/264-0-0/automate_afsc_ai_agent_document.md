---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2c930a6ba9b49a52aa8ee61d9f17b65c709da5be47e89f29c39670a699ca71c
title: Document Agent in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_ai_agent_document.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_document.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bed650d337eb07931fd388e2edeac023ebdbb55a98db6f0a29328415683ac4a
description: Use the Document Agent to extract more complicated information from documents, such as images and tables, in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Document Agent in Regrello

Use the Document Agent to extract more complicated information from documents, such as images and tables, in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d9605e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d9605e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## When to Use the Document Agent

Use the Document Agent to generate or summarize a document, compare documents, or extract tables from a CSV or Excel file where the format of the table is identical every time the workflow runs. To use the Document Agent to extract tables, don't add any special formatting to the file, and put the column labels in the first row of the file.

There are two different document agents. Learn more in [Document Agents in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agents_document_compare.htm&release=264.0.0&type=5 "Regrello has two document agents. Understand the differences to choose the right one for your task.")

## Capabilities

  
| Capability | Description | Example |
| --- | --- | --- |
| Basic data extraction | Extract information from PDFs, images, CSV, .docx, .pptx, and .xlsx files. | Get the expiration date from a provided certificate. |
| Tabular data extraction | Get tables from PDFs or CSV files. Best for smaller tables and simpler layouts. | Extract invoice line items and create `line_items.csv`. |
| Document summary | Summarize one or more documents. | Summarize the intellectual property clause of a contract. |
| .docx template filling | Fill Word templates that use variables in the format `{{ variable_name }}`. | Pre-populate a contract template by mapping fields to variables, such as `{{ customer_name }}`, `{{ contract_start_date }}`, and `{{ contract_end_date }}`. |
| .docx difference checker | Compare two .docx files and return differences in content and comments. | Find all contract changes made in the latest negotiation round. |
| PDF generation | Create a PDF with rich text and tables. | Generate a supplier scoring report with summary, scores, and rationale. |