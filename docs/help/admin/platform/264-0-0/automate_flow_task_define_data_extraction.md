---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b74212aaf5b33dd61ec360c6ba8cd8766714506171975125925c1797292e28bf
title: Define What Data to Extract from Your Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_task_define_data_extraction.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_task_define_data_extraction.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c04fa55926639a49b773d0230456900f3d9173d051aae00db8b3cec14a20d32a
description: Document Processing Configurations define the structure and rules for extracting data from your documents. By creating these configurations, you define what information to look for and how to organize the extracted data. This step is essential before you can process documents in your flows or set up review workflows.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Define What Data to Extract from Your Documents

Document Processing Configurations define the structure and rules for extracting data from your documents. By creating these configurations, you define what information to look for and how to organize the extracted data. This step is essential before you can process documents in your flows or set up review workflows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the MuleSoft for Flow: IDP add-on. <strong>Professional</strong> Edition requires the API access add-on. To purchase, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Document processing features require <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&amp;type=5&amp;language=en_US" target="_blank">Einstein generative AI</a> turned on in Setup.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">MuleSoft for Flow: IDP features used with Agentforce require the Foundations or Agentforce 1 edition. To purchase these editions, contact your Salesforce account executive.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d315075e93">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d315075e93 ">To create, read, edit, and delete document processing
              configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d315075e93 ">Manage Document Processing Configurations</td>

          </tr>
        </tbody>
      </table>

Before you define what data to extract from your documents, ensure you have:

- Sample documents of the type you want to process (PDFs, images, or scanned documents)
- A list of the specific data fields you want to extract from your documents
- Knowledge of the data types for each field (Text, Number, Currency, or Date)
- Understanding of the document structure and layout you want to process

Create Document Processing Configurations in the Automation App to define the instructions and output structure for each type of document to process. You can upload documents and test the extraction process while creating the Document Processing Configuration.

If you plan to use the Only when needed option in Human Review Settings, a review is created only when one or more extracted fields or table rows fall below the confidence threshold. Use the confidence scores in the test results to judge which fields are likely to need review. See [Flow Core Action: Extract Data from Document](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_extract_data_from_document.htm&release=264.0.0&type=5 "Extract structured data from documents using AI-powered analysis, with optional human review before the flow continues.").

1. In the Automation app, select the **Document Processing**tab.
2. Click **New Document Processing Configuration**.
3. Click **Upload Files** and select an example document to use as a basis for creating a Document Processing configuration.
    
    Click **Done** when the upload finishes.
4. Click **Using Auto-Extraction** to automatically add fields and tables based on the uploaded document.
    
    This is the recommended approach as it scans the sample document and automatically identifies and extract all found fields.
5. **Optional:** If needed, manually add additional fields and tables to the configuration.
    
    1. In the Outputs panel, click **Fields** and click **Add Field**.
    2. Provide Name, Field Type (string, number, boolean), and optionally Prompt Instructions with additional details for Einstein to consider during the extraction process.
    3. Click **Add**.
    4. Continue adding fields as necessary.
    5. To add tables, in the Outputs panel, select the **Tables** tab.
    6. Click **Add Table**.
    7. Provide Name, optionally Prompt Instructions, and click **Add**.
    8. Click the table name and select the **Columns** tab.
    9. Click **Add Column**.
    10. Provide Name, Field Type, optionally Prompt Instructions, and click **Add**.
    
    You can add fields and tables manually after auto-extraction or choose to create the configuration entirely manually by clicking **Create Manually** instead of **Using Auto-Extraction**.
6. Click **Test** to analyze your uploaded document and see the extracted table data.
    
    The test results show extracted values for each field and table, along with confidence scores indicating the accuracy of the extraction.
    
    Reviewers see the same confidence percentage for each field in the Document Review window when a flow requires human review.
7. After you finish creating the configuration, provide a name for your Document Processing Configuration and click **Save**.

Your Document Processing Configuration is now saved and ready to use. The configuration defines all the fields and data types to extract from your documents. You can verify the configuration is complete by checking that:

- All required fields are defined with appropriate data types
- The test analysis shows accurate extraction results
- Confidence scores are acceptable for your use case

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example

Here's an example of field configurations for processing invoices:

   
| Field Name | API Name | Field Type | Prompt Instruction |
| --- | --- | --- | --- |
| Company Name | CompanyName | Text | Extract the vendor or company name from the invoice header |
| Order Number | OrderNumber | Text | Find the invoice or order number, usually near the top of the document |
| Purchaser Name | PurchaserName | Text | Extract the customer or purchaser name from the billing section |
| Total | TotalAmount | Currency | Find the total amount due, usually at the bottom of the invoice |
| Tax | TaxAmount | Currency | Extract the tax amount if listed separately |

This example shows how to structure field definitions for common invoice data. The prompt instructions help Einstein understand where to look for each piece of information in the document.

After you define what data to extract from your documents, add the Extract Data from Document action to your flow and set up routing to human review with Human Review Settings. See [Set Up Document Extraction and Routing to Human Review](https://help.salesforce.com/s/articleView?id=platform.automate_flow_task_setup_document_extraction_routing.htm&release=264.0.0&type=5 "Add the Extract Data from Document action to your flow, configure the document and configuration inputs, store the output, and route the extracted data to human review.").