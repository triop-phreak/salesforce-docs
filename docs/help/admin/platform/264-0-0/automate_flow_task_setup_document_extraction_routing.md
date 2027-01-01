---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d87a2ff484d7d5461582c0253072443aa0aa0f3807aa69d53fece22981c1bcab
title: Set Up Document Extraction and Routing to Human Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_task_setup_document_extraction_routing.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_task_setup_document_extraction_routing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2998c3f2b905d9af52a9052ab3c52a073dba1c70a321fb9e93c6ba4ce298a91
description: Add the Extract Data from Document action to your flow, configure the document and configuration inputs, store the output, and route the extracted data to human review.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Set Up Document Extraction and Routing to Human Review

Add the Extract Data from Document action to your flow, configure the document and configuration inputs, store the output, and route the extracted data to human review.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the MuleSoft for Flow: IDP add-on. <strong>Professional</strong> Edition requires the API access add-on. To purchase, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Document processing features require <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&amp;type=5&amp;language=en_US" target="_blank">Einstein generative AI</a> turned on in Setup.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">MuleSoft for Flow: IDP features used with Agentforce require the Foundations or Agentforce 1 edition. To purchase these editions, contact your Salesforce account executive.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35667e93">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35667e93 ">To create, read, edit, and delete document processing
              configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35667e93 ">Manage Document Processing Configurations</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35667e93 ">To open, edit, or create an orchestration in Flow
              Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35667e93 ">Manage Flow</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35667e93 ">To create screen flows for human review
              interfaces:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35667e93 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Before you set up document extraction and routing, ensure you have:

- A document processing configuration that extracts the data you want to review
- Experience creating flows and orchestrations in Flow Builder
- Business rules that define when human review applies

Choose a record-triggered, schedule-triggered, platform event-triggered, or autolaunched flow based on when the process runs. You can use the Extract Data from Document action in any of these flow types. To process multiple documents, add a Loop element and place the action inside it.

To require human review, turn on Human Review Settings in the Extract Data from Document action. The flow pauses when a review is created and resumes automatically when the reviewer submits. See [Flow Core Action: Extract Data from Document](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_extract_data_from_document.htm&release=264.0.0&type=5 "Extract structured data from documents using AI-powered analysis, with optional human review before the flow continues.").

1. Create a flow to manage the document processing workflow, or open an existing flow.
2. Add a flow element to start the process when relevant conditions are met.
3. Click **add element** after Start and select the **Extract Data from Document** invocable action from the Document Processing category.
4. Specify the Content Document ID of the document record to analyze.
    
    Get this ID from a record-triggered flow when a document is uploaded, from a File Upload screen component, or from a previous flow element that creates or references content documents.
5. Select a Document Processing Configuration to use for the extraction.
    1. If you don't see any configurations, create one in the Automation App first.
    2. Choose the configuration that best matches the type of document you're processing.
6. Configure the output variable to store the extracted data.
    
    Store the extracted data in a variable so you can use it later in the flow. The variable holds a dynamic Apex class with all extracted fields and values. Use the **extractedData** output in subsequent elements or in a Transform element to map data to your output structure.
7. To require human review, in the Human Review Settings section of the action, select an option for **Let a human review extracted data**.
    
    - **Never**: The extracted data goes straight to the next element without a review.
    - **Only when needed**: A review is created only when one or more extracted fields or table rows fall below the confidence threshold.
    - **Always**: A review is created for every document.
8. For **Assigned To**, select the user who reviews the extracted data.
    
    If you leave Assigned To blank, the review is created without an assigned reviewer.
9. Connect the **Completed** path to the elements that use the reviewed data, such as a Create Records element that uses the **Extracted Data** output.
    
    When a review is created, the flow pauses at the action. A reviewer completes the review from the Human Reviews tab of the Automation app. When the reviewer submits, the flow resumes on the Completed path with the reviewed values.

Save and activate the flow. When the flow creates a review, reviewers validate and correct the extracted data in the Human Reviews tab of the Automation app. See [Review Extracted Document Data](https://help.salesforce.com/s/articleView?id=platform.automate_flow_task_build_review_interface.htm&release=264.0.0&type=5 "Open a review that a flow created, compare the extracted data with the original document, correct any values, and submit the review so the flow resumes.").

#### See Also

- [Build an Orchestration](https://help.salesforce.com/s/articleView?id=platform.orchestrator_build.htm&release=264.0.0&type=5 "Use Flow Orchestration to build sophisticated business processes by combining and coordinating flows.")
- [Extract Data from Document Action](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_extract_data_from_document.htm&release=264.0.0&type=5 "Extract structured data from documents using AI-powered analysis, with optional human review before the flow continues.")
- [Decision Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_decision.htm&release=264.0.0&type=5 "Evaluate a set of conditions, and route users through the flow based on the outcomes of those conditions. This element performs the equivalent of an if-then statement.")