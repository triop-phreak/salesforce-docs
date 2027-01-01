---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5423eefbf25975953548f26fe99df37a819823dc4e675cceb870bfdfdb2e7308
title: Process and Review Attached Documents Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_task_example_record_triggered_attachment_hitl.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_task_example_record_triggered_attachment_hitl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d2b4a069a685f4291769a5eb1c578a2f5db5b6a9eaf8a81e5f0590da2a943df9
description: This example walks through a record-triggered flow that runs when a user attaches a document to a record. The flow extracts data, routes to an approval action and flow orchestration, then to a screen flow where the user reviews and corrects extracted values before the flow updates the record.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Process and Review Attached Documents Example

This example walks through a record-triggered flow that runs when a user attaches a document to a record. The flow extracts data, routes to an approval action and flow orchestration, then to a screen flow where the user reviews and corrects extracted values before the flow updates the record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the MuleSoft for Flow: IDP add-on. <strong>Professional</strong> Edition requires the API access add-on. To purchase, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Document processing features require <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&amp;type=5&amp;language=en_US" target="_blank">Einstein generative AI</a> turned on in Setup.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">MuleSoft for Flow: IDP features used with Agentforce require the Foundations or Agentforce 1 edition. To purchase these editions, contact your Salesforce account executive.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d364940e90">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d364940e90 ">To create, read, edit, and delete document processing
              configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d364940e90 ">Manage Document Processing Configurations</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d364940e90 ">To open, edit, or create an orchestration in Flow
              Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d364940e90 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d364940e90 ">To create screen flows for human review
              interfaces:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d364940e90 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

This example uses a record-triggered flow, an approval action, and a flow orchestration. Extraction runs in the parent flow; the review screen runs in a separate screen flow invoked by the orchestration. Because extraction and review are on different paths, you must create variables at each stage to pass data (for example, content document ID and extraction output into the orchestration and screen flow, and the reviewed data back to the parent flow). The user sees the review screen in the Approvals experience when they open the approval request.

For a simpler pattern where extraction and review are on the same flow path and variables auto-populate, see [Review Contract Data and Update Records Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_task_example_contract_review_hitl.htm&release=264.0.0&type=5 "This example walks through a screen flow where a sales operations analyst reviews extracted contract data, corrects low-confidence values, then updates Contract and Opportunity records.").

Before you build this example:

- Create a document processing configuration for the type of document users will attach. See [Define What Data to Extract from Your Documents](https://help.salesforce.com/s/articleView?id=platform.automate_flow_task_define_data_extraction.htm&release=264.0.0&type=5 "Document Processing Configurations define the structure and rules for extracting data from your documents. By creating these configurations, you define what information to look for and how to organize the extracted data. This step is essential before you can process documents in your flows or set up review workflows.").
- Choose a record type that supports file attachments (or that creates content documents you can reference) and that you want to update with extracted or reviewed data.
- Understand the two ways to structure human review. See [Extracting Data from Digital and Scanned Documents](https://help.salesforce.com/s/articleView?id=platform.automate_flow_concepts_document_processing.htm&release=264.0.0&type=5 "Extract structured data from invoices, purchase orders, forms, and other unstructured or semi-structured documents using AI-powered analysis in Flow. Automate data entry and processing workflows by converting document content into structured information that can be used in your business processes. Use human review workflows to validate extracted data and ensure accuracy for critical business decisions.").

1. Create a record-triggered flow that runs when a file is attached to your chosen record type (or when a content document is created or updated in the context you need).
    
    Configure the start element to fire on the object and conditions that match your scenario. Ensure you can access the Content Document ID (or equivalent) from the trigger so you can pass it to the Extract Data from Document action.
2. Add the Extract Data from Document action and set the document and document processing configuration inputs from the trigger or from variables you create.
    
    Store the action output in a variable so you can pass it to the orchestration and screen flow. You will use this variable when you set up the approval action and orchestration inputs.
3. Add a decision element to route to human review when your conditions are met (for example, when the confidence score for any extracted value is below your threshold).
    
    On the outcome that requires review, connect to an approval action. On the other outcome, you can update the record directly with the extracted data if no review is needed.
4. Add an approval action that calls a flow orchestration.
    
    Configure the approval action to invoke your flow orchestration. Map the values the orchestration needs from the parent flow (for example, content document ID, document processing configuration ID, and the extraction action output) into the orchestration input variables you define in the next step.
5. In the flow orchestration, create input variables to receive the values passed from the parent flow (for example, content document ID and extraction output).
    
    Define variables that match the data you need to pass into the screen flow. Create output variables to hold the result returned from the screen flow (for example, modified or approved data) so you can map them back to the parent flow.
6. In the orchestration, add a subflow element that calls the screen flow. Pass the orchestration input variables into the screen flow inputs as required by your screen flow.
    
    Map the content document ID, document processing configuration ID, and extracted data (or the values the screen flow expects) from the orchestration variables to the screen flow input parameters. If passing the extraction action output causes a data type incompatibility in the Review Extracted Data component, pass individual values instead (for example, using display text or other supported types) as a workaround.
7. In the screen flow, add the File Preview component and the Review Extracted Data component. Configure them to use the values passed from the orchestration (content document ID, document processing configuration ID, and extracted data or individual values).
    
    Reviewers see the attached document and the extracted values, can correct low-confidence or incorrect values, and submit. The screen flow should output the reviewed or modified data so you can assign it to an output variable and pass it back to the orchestration.
8. In the orchestration, assign the screen flow output to the orchestration output variables, then map those outputs back to the parent flow in the approval action configuration.
    
    The parent flow receives the orchestration output (for example, the reviewed data). Use it in subsequent elements to update the record or related records.
9. In the parent flow, add elements to update the record (or related records) with the reviewed data returned from the orchestration.
    
    Use the output from the approval action (orchestration output) to set field values on the triggered record or related records. Save and activate the flow, then test by attaching a document to a record and completing the approval to run the review screen.