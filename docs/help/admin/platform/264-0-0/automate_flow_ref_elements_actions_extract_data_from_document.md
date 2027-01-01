---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1007a8fab986ae751da8eb71cabd4c83febb483d9a847caba91a48afc9032bc9
title: Extract Data from Document Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_actions_extract_data_from_document.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_extract_data_from_document.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4eb9798bb78b51b6d01e9d77723e7fa8a880afbd73818e92e11f557d4b34fefa
description: Extract structured data from documents using AI-powered analysis, with optional human review before the flow continues.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Extract Data from Document Action

Extract structured data from documents using AI-powered analysis, with optional human review before the flow continues.

In Flow Builder, add an Action element to your flow. In the field to search actions, enter Extract Data from Document, and select **Extract Data from Document**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the Extract Data from Document action.

 
| Input Parameter | Description |
| --- | --- |
| Content Document ID | The ID of the content document record to analyze. |
| Document Processing Configuration ID | The API name of the document processing configuration used to get data from the document. |

## Configure Human Review Settings

Use the Human Review Settings section to have a person validate or correct extracted data before the flow continues. When review is required, the flow pauses until the reviewer submits or rejects the review.

Human Review Settings requires [Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US) to be provisioned and enabled in your org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.006802721088434%">
          <col style="width:82.99319727891157%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d154474e115">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d154474e118">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d154474e115 "> Let a human review extracted data </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d154474e118 ">
              <p>Determines when a review task is created. Valid values are: </p>
              <ul>
                <li><strong class="uicontrol">Never</strong> — Skip review and return extracted data directly.
                  This value is the default.</li>

                <li><strong class="uicontrol">Only when needed</strong> — Create a review task only for
                  extractions where one or more fields fall below the confidence threshold.</li>

                <li><strong class="uicontrol">Always</strong> — Create a review task for every extraction,
                  regardless of confidence score.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d154474e115 "> Assigned To </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d154474e118 ">The user who reviews the task.</td>

          </tr>
        </tbody>
      </table>

## Store Output Values

To use the extracted data later in the flow, store it in a variable. The values are assigned when the document is processed.

 
| Output Parameter | Description |
| --- | --- |
| Content Document ID | The ID of the Content Document that was processed. This value returns the input Content Document ID. |
| Document Processing Configuration ID | The ID of the IDP configuration used to process the document. |
| Extracted Data | An Apex class containing the extracted data from the document. The class name is determined by the IDP configuration. |
| Extracted Data JSON | A JSON string representation of the extracted data from the document. This output includes an injected `needsManualReview` flag that indicates whether the extraction confidence score fell below the confidence threshold configured for that field in the document processing configuration. |

## How Human Review Works

When a review task is created, the flow pauses. Reviewers complete the review in the Human Reviews tab of the Automation app. After the reviewer submits or rejects the task, the flow resumes with the validated or corrected data, or follows the fault path if rejected.