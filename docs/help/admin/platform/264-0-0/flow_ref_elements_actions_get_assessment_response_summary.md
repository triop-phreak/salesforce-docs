---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7891dedbffd6ff53017eecb3c99536d5964d1365abbc5071d74584599d7b7a4
title: Get Assessment Response Summary Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_get_assessment_response_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_get_assessment_response_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ecf1ae8f733c90aedee0a14406e3959c1add1814510288ea97a55359d0a0f151
description: Create a printable summary view of assessments taken. This action enables you to extract responses saved in an assessment and create a flow to generate a document.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Get Assessment Response Summary Action

Create a printable summary view of assessments taken. This action enables you to extract responses saved in an assessment and create a flow to generate a document.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

In Flow Builder, add an Action element to your flow. In the Action field, search for Get Assessment Response Summary invocable action to configure.

## Set Input Values

 
| Field | Description |
| --- | --- |
| **assessmentId** | Required. The ID of the assessment record for which to summarize responses. |

## Set Output Values

 
| Set Field | Description |
| --- | --- |
| **assessmentResponseSummary** | A JSON string containing the summary assessment question texts and responses for the specified assessment record. |

## Usage

Get Assessment Response Summary makes it easy to use a flow to trigger server-side document generation using Docgen. You can use this invocable action to pass assessment summary data to the downstream processes. This invocable action provides a summary JSON that can be consumed in Docgen workflows to generate documents.

The Get Assessment Response Summary invocable action takes assessment ID as the input to get the OmniProcess ID, which is used to retrieve the OmniProcess elements. The assessment ID also retrieves the assessment response and merges the response with the OmniProcess elements to create an assessment summary response in JSON.

## DocGen Limitations

OmniScript doesn’t provide a modification history of the same OmniScript form, such as the addition or removal of questions. It’s recommended that you trigger the document generation when you submit an assessment. The summary API fetches the layout data from the active version of the OmniScript.

DocGen has the following limits:

- Token data is limited to 131,072 characters.
- Server-side document generation - Maximum supported document size is 1 MB.
- Client-side document generation - Maximum supported document size is 10 MB.
- There’s no image-type support for server-side document generation. Image-type support is only available on the client-side.