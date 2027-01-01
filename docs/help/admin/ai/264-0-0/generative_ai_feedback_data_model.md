---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 770a1dee9a0e571f04ab7ad32cd3404e5e90ef55ec1cbe9f8dbe8747e7247580
title: Data Model for Generative AI Audit and Feedback
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_feedback_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d9ec49f2836e16cfe8e1cec9d5494d4afa81646468e0410c6ba3bef6b24259a4
description: Understand and analyze your Einstein generative AI audit and feedback data by using the appropriate data model objects (DMOs). Einstein generative AI Audit and Feedback data is streamed to data lake objects (DLOs) in Data 360 and mapped to DMOs. Agent Analytics and other observability tools consume this data to provide insights into the behavior and performance of AI solutions.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Data Model for Generative AI Audit and Feedback

Understand and analyze your Einstein generative AI audit and feedback data by using the appropriate data model objects (DMOs). Einstein generative AI Audit and Feedback data is streamed to data lake objects (DLOs) in Data 360 and mapped to DMOs. Agent Analytics and other observability tools consume this data to provide insights into the behavior and performance of AI solutions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with an Einstein for Sales, Einstein for Platform, Einstein for Service, Einstein 1 Service, or Einstein GPT Service add-on. To purchase add-ons, contact your Salesforce account executive.</td></tr></tbody></table>

## Custom and Standard DMOs

Data 360 Data Lake Objects (DLOs) that contain generative AI audit and feedback data are mapped to custom DMOs (legacy) and standard DMOs.

Click [here](https://org62.my.salesforce.com/sfc/p/000000000062/a/ed000002k4KP/vkd6PB7vV4my_Ueave7PqaUiwxEPqv0SmYhnYdm0bm0) to view the entity relationship diagram (ERD) for the Generative AI Audit and Feedback data model.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Build dashboards, reports, and queries using the standard DMOs. Salesforce will implement future updates to Audit and Feedback schema in standard DMOs but not custom DMOs.

  
| DLO | Custom DMO (Legacy) | Standard DMO |
| --- | --- | --- |
| `GenAIAppGeneration` | `GenAIAppGeneration` | `Ai Response App Generation` |
| `GenAIContentCategory` | `GenAIContentCategory` | `Ai Content Quality Category` |
| `GenAIContentQuality` | `GenAIContentQuality` | `Ai Content Quality` |
| `GenAIFeedback` | `GenAIFeedback` | `Ai Feedback` |
| `GenAIFeedbackDetail` | `GenAIFeedbackDetail` | `Ai Feedback Additional Info` |
| `GenAIGatewayRequest` | `GenAIGatewayRequest` | `Ai Gateway Request` |
| `GenAIGatewayRequestTag` | `GenAIGatewayRequestTag` | `Ai Gateway Request Tag` |
| `GenAIGatewayResponse` | `GenAIGatewayResponse` | `Ai Gateway Response` |
| `GenAIGeneration` | `GenAIGeneration` | `Ai Response Generation` |
| `GenAIGtwyRequestMetadata` | `GenAIGtwyRequestMetadata` | `Ai Gateway Req Additional Info` |
| `GenAIGtwyRequestLLM` | `GenAIGtwyRequestLLM` | `Ai Gateway Request Model Diagnostic` |
| `GenAIGtwyObjRecord` | `GenAIGtwyObjRecord` | `Ai Gateway Request Object Record` |
| `GenAIGtwyObjRecCitation` | `GenAIGtwyObjRecCitation` | `Ai Gateway Req Object Record Citation` |

## Tips for Using the Audit and Feedback Data Model

- The system streams data to data lake objects (DLOs) in Data 360. Access the data via the standard data model objects (DMOs), which are mapped to the DLOs.
- In addition to Agent Analytics and other observability tools, you can access this data directly using Data 360 queries, reports, and dashboards.
- If you build custom reports, query the DMOs. Don't query the DLOs directly.
- In the default dataspace, the prefix for Field API Names is `ssot__`, such as `ssot__Id__c`. If your Salesforce org uses a custom dataspace, replace `ssot__` with your dataspace's prefix, such as `std__`.

## Einstein Generative AI App Generation DMO

A Data 360 DMO that captures feature-specific changes made to the original generated text. The corresponding standard DMO is [GenAiResponseAppGeneration](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genairesponseappgenerationdmo-dmo.html) (developer name: `GenAiResponseAppGenerationDmo`).

This DMO has these attributes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e426">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e429">Field API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e432">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e435">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e426 ">
              <code>Cloud</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e429 ">
              <code>cloud__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e432 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e435 ">
              <p>Cost cloud ID. </p>
              <p style="margin-bottom:0;">Example values: Service, Sales</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e426 ">
              <code>Feature</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e429 ">
              <code>feature__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e432 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e435 ">
              <p>The AI feature associated with the gateway request. </p>
              <p style="margin-bottom:0;">Example values: Service
                Replies, Sales Summaries</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e426 ">
              <code>Generation Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e429 ">
              <code>generationId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e432 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e435 ">Foreign key to the <code>GenAIGeneration</code> object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e426 ">
              <code>Generation Update</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e429 ">
              <code>generationUpdate__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e432 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e435 ">Response text generated by apps after receiving a generation.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e426 ">
              <code>Generation Update Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e429 ">
              <code>generationUpdateId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e432 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e435 ">Unique key submitted by app teams to identify app-specific mutations of a
              generation.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e426 ">
              <code>Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e429 ">
              <code>id__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e432 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e435 ">Primary key: The unique ID to the <code>GenAIAppGeneration</code>
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e426 ">
              <code>Org Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e429 ">
              <code>orgId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e432 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e435 ">Salesforce org ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e426 ">
              <code>Timestamp</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e429 ">
              <code>timestamp__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e432 ">Datetime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e435 ">Record creation timestamp.</td>

          </tr>
        </tbody>
      </table>

## Einstein Generative AI Content Category DMO

A Data 360 DMO that captures Einstein Trust Layer detector result values by detector type and sub-category. This DMO includes the safety and toxicity scores of output from the LLM. The corresponding standard DMO is [GenAiContentQualityCategory](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaicontentqualitycategorydmo-dmo.html) (developer name: `GenAiContentQualityCategoryDmo`).

This DMO has these attributes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e655">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e658">Field API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e661">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e664">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e655 ">
              <code>Category</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e658 ">
              <code>category__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e661 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e664 ">
              <p>Detection category. </p>
              <p>Example values for <code>PII</code> category: Name,
                Email, Credit Card Number.</p>
              <p>Example values for <code>Toxicity</code> category: Hate, Violence</p>
              <p>Example values for the Prompt Defense category: 0, 1</p>
              <p>Example values for <code>InstructionAdherence</code>: <code>HIGH</code>,
                <code>LOW</code>, <code>UNCERTAIN</code>
              </p>
              <p style="margin-bottom:0;">Example values for <code>TaskResolution</code> (Beta) Evaluation Result:
                <code>FULLY_RESOLVED</code>, <code>PARTIALLY_RESOLVED</code>,
                <code>UNRESOLVED</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e655 ">
              <code>Cloud</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e658 ">
              <code>cloud__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e661 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e664 ">
              <p>Cost cloud ID. </p>
              <p style="margin-bottom:0;">Example values: Service, Sales</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e655 ">
              <code>Detector Type</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e658 ">
              <code>detectorType__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e661 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e664 ">
              <p>The type of detector.</p>
              <p>Example values: </p>
              <p><code>PII</code>
              </p>
              <p><code>TOXICITY</code></p>
              <p><code>PROMPT_DEFENSE</code></p>
              <p><code>InstructionAdherence</code></p>
              <p style="margin-bottom:0;"><code>TaskResolution</code>
                (Beta)</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e655 ">
              <code>Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e658 ">
              <code>id__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e661 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e664 ">Primary key: The unique ID to the <code>GenAIContentCategory</code>
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e655 ">
              <code>Org Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e658 ">
              <code>orgId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e661 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e664 ">Salesforce org ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e655 ">
              <code>Parent</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e658 ">
              <code>parent__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e661 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e664 ">Foreign key to the <code>GenAIContentQuality</code> or
              <code>GenAIGeneration</code> object.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e655 ">
              <code>Timestamp</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e658 ">
              <code>timestamp__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e661 ">Datetime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e664 ">Record creation timestamp.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e655 ">
              <code>Value</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e658 ">
              <code>value__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e661 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e664 ">
              <p>Detector value. The value depends on the detector type. </p>
              <p>Example values:
              </p>
              <p>When the detector type is PII and the category is email, the value
                indicates the number of email addresses detected in the prompt. </p>
              <p>When the
                detector type is toxicity, and the category is hate, the value indicates the
                likelihood of hate content in the response.</p>
              <p style="margin-bottom:0;">When the detector type is
                <code>TaskResolution</code> (Beta), the value is the explanation text.
                Example: <code>User intent was to...</code>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Einstein Generative AI Content Quality DMO

A Data 360 DMO that captures whether a request or response is safe or unsafe. The corresponding standard DMO is [GenAiContentQuality](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaicontentqualitydmo-dmo.html) (developer name: `GenAiContentQualityDmo`).

This DMO has these attributes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e962">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e965">Field API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e968">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e971">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e962 ">
              <code>Cloud</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e965 ">
              <code>cloud__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e968 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e971 ">
              <p>Cost cloud ID. </p>
              <p style="margin-bottom:0;">Example values: Service, Sales</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e962 ">
              <code>Content Type</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e965 ">
              <code>contentType__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e968 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e971 ">
              <p>Identifies whether the content is input (prompt) to the LLM or output
                (response) from the LLM.</p>
              <p style="margin-bottom:0;">Values: INPUT or OUTPUT</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e962 ">
              <code>Feature</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e965 ">
              <code>feature__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e968 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e971 ">
              <p>The AI feature associated with the gateway request.</p>
              <p style="margin-bottom:0;">Example values: Service
                Replies, Sales Summaries</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e962 ">
              <code>Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e965 ">
              <code>id__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e968 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e971 ">Primary key: The unique ID to the <code>GenAIContentQuality</code>
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e962 ">
              <code>Is Toxicity Detected</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e965 ">
              <code>isToxicityDetected__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e968 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e971 ">
              <p>Detection of toxicity in the response. </p>
              <p style="margin-bottom:0;">Values: True or False</p>
            </td>

          </tr>

          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e962 ">
              <code>Org Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e965 ">
              <code>orgId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e968 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e971 ">Salesforce org ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e962 ">
              <code>Parent</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e965 ">
              <code>parent__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e968 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e971 ">Foreign key to the <code>GenAIGatewayRequest</code> or
              <code>GenAIAppGeneration</code> object.
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e962 ">
              <code>Timestamp</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e965 ">
              <code>timestamp__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e968 ">Datetime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e971 ">Record creation timestamp.</td>

          </tr>
        </tbody>
      </table>

## Einstein Generative AI Feedback DMO

A Data 360 DMO that captures feedback for a specific generation or part of a generation. The corresponding standard DMO is [GenAiFeedback](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaifeedbackdmo-dmo.html) (developer name: `GenAiFeedbackDmo`).

This DMO has these attributes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e1199">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e1202">Field API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e1205">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e1208">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1199 ">
              <code>Action</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1202 ">
              <code>action__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1205 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1208 ">
              <p>The action taken by the user.</p>
              <p style="margin-bottom:0;">Example values: generation-edit, reject,
                accept, thumbs-up, thumbs-down, regeneration.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1199 ">
              <code>App Type</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1202 ">
              <code>appType__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1205 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1208 ">
              <p> The application associated with the gateway request. Also known as the
                <code>TargetId</code>.
              </p>
              <p style="margin-bottom:0;">Example values: ReplyRecommendations</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1199 ">
              <code>Cloud</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1202 ">
              <code>cloud__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1205 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1208 ">
              <p>Cost cloud ID. </p>
              <p style="margin-bottom:0;">Example values: Service, Sales</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1199 ">
              <code>Feature</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1202 ">
              <code>feature__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1205 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1208 ">
              <p>The AI feature associated with the gateway request. </p>
              <p style="margin-bottom:0;">Example values: Service
                Replies, Sales Summaries</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1199 ">
              <code>Feedback</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1202 ">
              <code>feedback__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1205 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1208 ">
              <p>Feedback</p>
              <p>Values: <code>GOOD</code>, <code>BAD</code>, or
                <code>NULL</code>
              </p>
              <p style="margin-bottom:0;">The value for the feedback field can be
                <code>NULL</code> when the user provides a full verbatim feedback.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1199 ">
              <code>Feedback Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1202 ">
              <code>feedbackId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1205 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1208 ">Primary key: The unique ID of the <code>GenAIFeedback</code>
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1199 ">
              <code>Generation Group Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1202 ">
              <code>generationGroupId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1205 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1208 ">The generation group ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1199 ">
              <code>Generation Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1202 ">
              <code>generationId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1205 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1208 ">Foreign key to the <code>GenAIGeneration</code> object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1199 ">
              <code>Generation Update Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1202 ">
              <code>generationUpdateId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1205 ">Datetime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1208 ">Foreign key to the <code>GenAIAppGeneration</code> object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1199 ">
              <code>Org Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1202 ">
              <code>orgId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1205 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1208 ">Salesforce org ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1199 ">
              <code>Source</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1202 ">
              <code>source__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1205 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1208 ">
              <p>Source of the feedback. </p>
              <p style="margin-bottom:0;">Values: <code>HUMAN</code>,
                <code>SYSTEM</code>, or <code>NOT_PROVIDED</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1199 ">
              <code>Timestamp</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1202 ">
              <code>timestamp__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1205 ">Datetime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1208 ">Record creation timestamp.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1199 ">
              <code>User Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1202 ">
              <code>userId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1205 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1208 ">Salesforce user ID.</td>

          </tr>
        </tbody>
      </table>

## Einstein Generative AI Feedback Detail DMO

A Data 360 DMO for details of user feedback. This DMO can include sensitive user data. The corresponding standard DMO is [GenAiFeedbackAdditionalInfo](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaifeedbackadditionalinfodmo-dmo.html) (developer name: `GenAiFeedbackAdditionalInfoDmo`).

This DMO has these attributes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e1572">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e1575">Field API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e1578">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e1581">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1572 ">
              <code>App Feedback</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1575 ">
              <code>appFeedback__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1578 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1581 ">
              <p>Mapping of key-value pairs for context on the action taken by the user. The
                option and user selection are represented as key-value pairs. </p>
              <p style="margin-bottom:0;">Example values:
                Inaccurate-True, Incomplete-True </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1572 ">
              <code>Cloud</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1575 ">
              <code>cloud__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1578 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1581 ">
              <p>Cost cloud ID. </p>
              <p style="margin-bottom:0;">Example values: Service, Sales</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1572 ">
              <code>Feature</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1575 ">
              <code>feature__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1578 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1581 ">
              <p>The AI feature associated with the gateway request. </p>
              <p style="margin-bottom:0;">Example values: Service
                Replies, Sales Summaries</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1572 ">
              <code>Feedback Detail Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1575 ">
              <code>feedbackDetailId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1578 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1581 ">Primary key: The unique ID to the <code>FeedbackDetail</code>
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1572 ">
              <code>Feedback Text</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1575 ">
              <code>feedbackText__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1578 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1581 ">
              <p>The full verbatim feedback text provided by the user. </p>
              <p style="margin-bottom:0;">Example value:
                <code>This email didn't include all the relevant
                information.</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1572 ">
              <code>Org Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1575 ">
              <code>orgId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1578 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1581 ">Salesforce org ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1572 ">
              <code>Parent</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1575 ">
              <code>parent__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1578 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1581 ">Foreign key to the <code>GenAIFeedback</code> object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1572 ">
              <code>Timestamp</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1575 ">
              <code>timestamp__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1578 ">Datetime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1581 ">Record creation timestamp.</td>

          </tr>
        </tbody>
      </table>

## Einstein Generative AI Gateway Request DMO

A Data 360 DMO that captures prompt input, request parameters, and model details and parameters. This DMO can include sensitive data. The corresponding standard DMO is [GenAiGatewayRequest](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaigatewayrequestdmo-dmo.html) (developer name: GenAiGatewayRequestDmo).

This DMO has these attributes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e1805">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e1808">Field API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e1811">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e1814">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>App Type</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>appType__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">
              <p>The application associated with the gateway request. Also known as the
                <code>TargetId</code>.
              </p>
              <p style="margin-bottom:0;">Example values: Service Replies, Sales
                Summaries</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Bot Version Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>botVersionId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">Bots version ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Cloud</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>cloud__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">
              <p>Cost cloud ID. </p>
              <p style="margin-bottom:0;">Example values: Service, Sales</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Completion Tokens</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>completionTokens__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">
              <p>The number of tokens used to complete the response generation by the LLM. The
                LLM provider returns this metric. </p>
              <p style="margin-bottom:0;">Example values: 21, 13</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Enable Input Safety Scoring</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>enableInputSafetyScoring__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">
              <p>Flag to turn safety scoring for input on or off. </p>
              <p style="margin-bottom:0;">Values: TRUE or
                FALSE</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Enable Output Safety Scoring</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>enableOutputSafetyScoring__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">
              <p>Flag to turn safety scoring for output on or off. </p>
              <p style="margin-bottom:0;">Values: TRUE or
                FALSE</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Enable Pii Masking</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>enablePiiMasking__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">
              <p>Specifies whether to mask certain types of sensitive data such as personally
                identifiable information (PII). </p>
              <p style="margin-bottom:0;">If set to true, data masking is turned
                on.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Feature</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>feature__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">
              <p>The AI feature associated with the gateway request. </p>
              <p style="margin-bottom:0;">Example values: Service
                Replies, Sales Summaries</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Frequency Penalty</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>frequencyPenalty__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">
              <p>The penalty that's applied to the repetitiveness of generated tokens. The
                penalty applied uses the value provided and is proportional to the number of times
                the tokens have already appeared in the prompt or in prior generations. </p>
              <p style="margin-bottom:0;">The
                minimum value is <code>0.0</code>. The maximum value is
                <code>1.0</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Gateway Request Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>gatewayRequestId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">Primary key: The unique ID to the <code>GenAIGatewayRequest</code>
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Generation Group Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>generationGroupId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">The generation group ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Masked Prompt</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>maskedPrompt__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">
              <p>Masked prompt or input text. </p>
              <p style="margin-bottom:0;">Example: Generate an email to PERSON_0 inviting
                them to an event near them.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Model</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>model__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">
              <p>The name of the model associated with the request. </p>
              <p style="margin-bottom:0;">Example values:
                gpt-35-turbo, gpt-4</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Num Generations</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>numGenerations__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">
              <p>Number of expected generations. </p>
              <p style="margin-bottom:0;">Example values: 1, 2</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code> Org Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>orgId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">Salesforce ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Parameters</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>parameters__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">Mapping of key-value pairs of the request parameters. Request parameters
              specify the user-configured settings for the LLM to use when generating a
              response.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Planner Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>plannerId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">Bots planner ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Presence Penalty</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>presencePenalty__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">
              <p>Similar to <code>Frequency Penalty</code>, used to reduce the
                repetitiveness of generated tokens. However, the presence penalty is applied equally
                to all tokens that have already appeared, regardless of how many times they’ve
                appeared.</p>
              <p style="margin-bottom:0;">The minimum value is <code>0.0</code>. The maximum value is
                <code>1.0</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Prompt</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>prompt__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">The resolved version of the prompt text before data masking is applied to the
              text. If data masking is turned on, the actual prompt sent to the LLM has sensitive
              data masked. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Prompt Template Dev Name</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>promptTemplateDevName__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">The ID of the prompt template.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Prompt Template Version No</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>promptTemplateVersionNo__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">The version of the prompt template.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Prompt Tokens</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>promptTokens__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">The number of tokens used in the prompt.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Provider</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>provider__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">The name of the model provider. Example values: OpenAI, AzureOpenAI.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Session Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>sessionId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">Feature-specific session ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Stop Sequences</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>stopSequences__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">
              <p>An array or sequence of strings. The generated text is cut at the end of the
                earliest occurrence of a stop sequence. Stop sequences are useful to control the
                length and the structure of the response. </p>
              <p style="margin-bottom:0;">Example: “\n” to stop the generation
                with a new line.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Temperature</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>temperature__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">
              <p>The temperature used for the generation. Higher values indicated that the model
                takes more risks. Lower temperatures mean that generations are less random. </p>
              <p style="margin-bottom:0;">The
                minimum value is <code>0.0</code>. The maximum value is
                <code>1.0</code>.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Timestamp</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>timestamp__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 "> Datetime </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">Record creation timestamp.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>Total Tokens</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>totalTokens__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">
              <p>The total number of tokens used for the request. It’s the sum of the prompt and
                completion tokens. </p>
              <p style="margin-bottom:0;">Example values: 25, 35</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1805 ">
              <code>User Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1808 ">
              <code>userId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1811 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e1814 ">Salesforce User ID.</td>

          </tr>
        </tbody>
      </table>

## Einstein Generative AI Gateway Request Tag DMO

A Data 360 DMO that captures any custom data points as key-value pairs. The corresponding standard DMO is [GenAiGatewayRequestTag](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaigatewayrequesttagdmo-dmo.html) (developer name: `GenAiGatewayRequestTagDmo`).

This DMO has these attributes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e2525">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e2528">Field API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e2531">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e2534">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2525 ">
              <code>Cloud</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2528 ">
              <code>cloud__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2531 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2534 ">
              <p>Cost cloud ID. </p>
              <p style="margin-bottom:0;">Example values: Service, Sales</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2525 ">
              <code>Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2528 ">
              <code>id__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2531 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2534 ">Primary key: The unique ID to the <code>GenAIRequestTag</code>
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2525 ">
              <code>Org Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2528 ">
              <code>orgId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2531 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2534 ">Salesforce org ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2525 ">
              <code>Parent</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2528 ">
              <code>parent__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2531 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2534 ">Foreign key to the <code>GenAIGatewayRequest</code> object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2525 ">
              <code>Tag</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2528 ">
              <code>tag__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2531 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2534 ">The tag applied to the request for more context. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2525 ">
              <code>Tag Value</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2528 ">
              <code>tagValue__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2531 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2534 ">
              <p>The request tag value. </p>
              <p style="margin-bottom:0;">Example value: test</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2525 ">
              <code>Timestamp</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2528 ">
              <code>timestamp__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2531 ">Datetime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2534 ">Record creation timestamp.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note If you query GenAIRequestTag data for analytics, auditing, or debugging, Salesforce enforces a maximum number of individual rows written per LLM request. Salesforce stores tags that exceed the limit into a single **REMAINDER\_TAGS** row containing a JSON array. For more information, see “Tag Limits in the GenAIRequestTag DLO” in [Share Insights from Einstein Generative AI Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_analytics.htm&release=264.0.0&type=5 "Share insights from your org’s Einstein generative AI audit and feedback data with your team. Use pre-built dashboards and reports, running queries, and building Data 360 reports.").

## Einstein Generative AI Gateway Response DMO

A Data 360 DMO that enables joins between the GenAIRequest DMO and GenAIGenerations DMO. The corresponding standard DMO is [GenAiGatewayResponse](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaigatewayresponsedmo-dmo.html) (developer name: `GenAiGatewayResponseDmo`).

This DMO has these attributes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e2746">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e2749">Field API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e2752">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e2755">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2746 ">
              <code>Cloud</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2749 ">
              <code>cloud__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2752 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2755 ">
              <p>Cost cloud ID. </p>
              <p style="margin-bottom:0;">Example values: Service, Sales</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2746 ">
              <code>Generation Request Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2749 ">
              <code>generationRequestId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2752 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2755 ">Foreign key to the <code>GenAIGatewayRequest</code> object. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2746 ">
              <code>Generation Response Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2749 ">
              <code>generationResponseId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2752 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2755 ">Primary key: The unique ID to the <code>GenAIGatewayResponse</code>
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2746 ">
              <code>Org Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2749 ">
              <code>orgId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2752 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2755 ">Salesforce org ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2746 ">
              <code>Parameters</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2749 ">
              <code>parameters__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2752 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2755 ">Mapping of key-value pairs of the response parameters. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2746 ">
              <code>Timestamp</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2749 ">
              <code>timestamp__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2752 ">Datetime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2755 ">Record creation timestamp.</td>

          </tr>
        </tbody>
      </table>

## Einstein Generative AI Generation DMO

A Data 360 DMO that captures generated responses returned for generation requests. This DMO also includes masked prompts if masking is turned on and can also include sensitive user data. The corresponding standard DMO is [GenAiResponseGeneration](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genairesponsegenerationdmo-dmo.html) (developer name: `GenAiResponseGenerationDmo`).

This DMO has these attributes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e2933">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e2936">Field API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e2939">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e2942">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2933 ">
              <code>Cloud</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2936 ">
              <code>cloud__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2939 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2942 ">
              <p>Cost cloud ID. </p>
              <p style="margin-bottom:0;">Example values: Service, Sales</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2933 ">
              <code>Feature</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2936 ">
              <code>feature__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2939 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2942 ">
              <p>The AI feature associated with the gateway request. </p>
              <p style="margin-bottom:0;">Example values: Service
                Replies, Sales Summaries</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2933 ">
              <code>Generation Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2936 ">
              <code>generationId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2939 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2942 ">Primary key: The unique ID to the <code>GenAIGeneration</code>
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2933 ">
              <code>Generation Response Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2936 ">
              <code>generationResponseId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2939 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2942 ">Foreign key to the <code>AIGatewayResponse</code> object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2933 ">
              <code>Masked Response Text</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2936 ">
              <code>maskedResponseText__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2939 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2942 ">
              <p>The LLM-generated response. If masking is turned on, this attribute can contain
                placeholder text. </p>
              <p style="margin-bottom:0;">Example: <code>Hello Person_0, we would like to invite you to
                    an event near you.</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2933 ">
              <code>Org Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2936 ">
              <code>orgId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2939 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2942 ">Salesforce org ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2933 ">
              <code>Response Parameters</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2936 ">
              <code>responseParameters__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2939 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2942 ">Mapping of key-value pairs of the generation parameters. A response can have
              one or more generations. </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2933 ">
              <code>Response Text</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2936 ">
              <code>responseText__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2939 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2942 ">
              <p>The generated response after demasking. </p>
              <p style="margin-bottom:0;">Example: <code>Hello John, we
                    would like to invite you to an event near you.</code></p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2933 ">
              <code>Timestamp</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2936 ">
              <code>timestamp__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2939 ">Datetime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e2942 ">Record creation timestamp.</td>

          </tr>
        </tbody>
      </table>

## Einstein Generative AI Gateway Object Record DMO

A Data 360 DMO that captures the information about the Salesforce objects that are related to Generative AI requests. The corresponding standard DMO is [GenAiGatewayReqObjRec](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaigatewayreqobjrecdmo-dmo.html) (developer name: `GenAiGatewayReqObjRecDmo`).

This DMO has these attributes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e3190">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e3193">Field API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e3196">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e3199">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3190 ">
              <code>Cloud</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3193 ">
              <code>cloud__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3196 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3199 ">
              <p>Cost cloud ID. </p>
              <p style="margin-bottom:0;">Example values: Service, Sales</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3190 ">
              <code>Feature</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3193 ">
              <code>feature__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3196 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3199 ">
              <p>The AI feature associated with the gateway request.</p>
              <p style="margin-bottom:0;">Example values: Service
                Replies, Sales Summaries</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3190 ">
              <code>Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3193 ">
              <code>id__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3196 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3199 ">Primary key: The unique ID to the <code>GenAIGtwyobjRecord</code>
              object</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3190 "><code>Metadata</code></td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3193 ">metadata__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3196 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3199 ">
              <p>Additional information about the source. </p>
              <p style="margin-bottom:0;">Not populated for all features. For
                example, it can be <code>NOT_SET</code> for features like Service Replies and
                Work Summaries.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3190 "><code>Name</code></td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3193 ">name__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3196 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3199 ">
              <p>Name of the Salesforce object. For citations, this is the name of the source in
                your org.</p>
              <p>Example values: Article name, case label </p>
              <p style="margin-bottom:0;">Not populated for all
                features. For example, it can be <code>NOT_SET</code> for features like
                Service Replies and Work Summaries.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3190 ">
              <code>Org Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3193 ">
              <code>orgId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3196 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3199 ">Salesforce org ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3190 ">
              <code>Parent</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3193 ">
              <code>parent__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3196 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3199 ">Foreign key to the <code>GenAIGatewayRequest</code> object or
              <code>GenAIFeedback</code> object
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3190 "><code>Record Id</code></td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3193 ">recordid__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3196 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3199 ">Record ID of the Salesforce object. For citations, this value represents the
              record Id of the source int your org.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3190 ">
              <code>Timestamp</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3193 ">
              <code>timestamp__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3196 ">Datetime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3199 "> Timestamp of when the record was created</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3190 ">Type</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3193 ">type__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3196 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3199 ">
              <p>Type of Salesforce Object. For citations, this represents the type of
                source.</p>
              <p style="margin-bottom:0;">Example values: Knowledge article, Salesforce record, Web
                page</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3190 ">Value</td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3193 ">value__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3196 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3199 ">
              <p>URL or links to the source </p>
              <p>Example values: Links to Salesforce objects or
                URLs to web pages.</p>
              <p style="margin-bottom:0;">Not populated for all features. For example, it can be
                <code>NOT_SET</code> for features like Service Replies and Work
                Summaries.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Field population varies by feature. The `name__c`, `value__c`, and `metadata__c` fields aren’t populated for all AI features. For features like Service Replies and Work Summaries, and for app types including `ReplyRecommendations` and `EinsteinGPT`, these fields can appear as `NOT_SET`. This is expected behavior. Only `recordId__c` and `type__c` are required for the object context join.

To inspect the full object context for a request, query the GenAIGatewayRequestTag DMO for the same `gatewayRequestId__c`, filtering for `tag key = "entities"`. The `tagValue__c` field contains a JSON representation of the GenAIGtwyObjRecord record, including any available context fields.

## Einstein Generative AI Gateway Object Record Citation Reference DMO

A Data 360 DMO that captures additional information about the inline citations for the sources used to generate agent responses. The corresponding standard DMO is [GenAiGatewayReqObjRecCtn](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-genaigatewayreqobjrecctndmo-dmo.html) (developer name: `GenAiGatewayReqObjRecCtnDmo`).

This DMO has these attributes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e3519">Field Label</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e3522">Field API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e3525">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d183248e3528">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3519 ">
              <code>Cloud</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3522 ">
              <code>cloud__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3525 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3528 ">
              <p>Cost cloud ID. </p>
              <p style="margin-bottom:0;">Example values: Service, Sales</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3519 ">
              <code>Feature</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3522 ">
              <code>feature__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3525 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3528 ">
              <p>The AI feature associated with the gateway request.</p>
              <p style="margin-bottom:0;">Example values: Service
                Replies, Sales Summaries</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3519 ">
              <code>Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3522 ">
              <code>id__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3525 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3528 ">Primary key: The unique ID to the <code>GenAIGtwyobjRecord</code>
              object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3519 ">
              <code>Org Id</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3522 ">
              <code>orgId__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3525 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3528 ">Salesforce org ID.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3519 ">
              <code>Parent</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3522 ">
              <code>parent__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3525 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3528 ">Foreign key to the <code>GenAIGtwyObjRec</code> object.</td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3519 "><code>References</code></td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3522 ">references__c</td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3525 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3528 ">
              <p>Additional information about the citation is presented in a JSON format.
                Includes information such as:</p>
              <ul>
                <li>Claim: Explanation of the relevance of the citation to the generated response. </li>

                <li>Location: A list of locations where the links appear within the response.
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3519 ">
              <code>Timestamp</code>
            </td>

            <td data-label="Field API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3522 ">
              <code>timestamp__c</code>
            </td>

            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3525 ">Datetime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d183248e3528 ">Record creation timestamp.</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Data 360: Fully Qualified Keys](https://help.salesforce.com/s/articleView?id=data.c360_a_fully_qualified_keys.htm&type=5&language=en_US)
- [Model Data in Data 360](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_model_data.htm)
- [Data Governance in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_gov_capabilities.htm&type=5&language=en_US)