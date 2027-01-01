---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5e0bdf1772eecf64c13d0fff56bda9bf90b26b062c6bae7fcea1382275a69d3
title: Transform Query for Case Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_elements_actions_rag_transformqueryforcase.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_rag_transformqueryforcase.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 020345f73507b5ad196d202165cae6ed2b2c123d0cc3443dc5c955ceed108b7d
description: This action generates a natural language query for retrieval based on the case details, language, and additional context.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Transform Query for Case Action

This action generates a natural language query for retrieval based on the case details, language, and additional context.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

This action is available in flows running API version 62.0 and later.

In Flow Builder, add an Action element to your flow. In the Search Actions window, enter Transform Query, and then select **Transform Query for Case**.

## Set Input Values

Use values from earlier in the flow to generate a query based on a required case, with optional details and language settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:75.49019607843137%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d293798e89">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d293798e92">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d293798e89 ">
              <strong class="uicontrol">Case Details</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d293798e92 ">
              <p style="margin-bottom:0;">Required. The details of the case to generate a query for, including the case
                subject and description.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d293798e89 ">
              <strong class="uicontrol">Context</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d293798e92 ">
              <p style="margin-bottom:0;">Additional context to include in the generated query, like related record IDs,
                the case subject, or the description associated with the current chat. The default
                value is an empty string. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d293798e89 ">
              <strong class="uicontrol">Query Language</strong>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d293798e92 ">The ISO language code of the language to generate the query in. The default
              value is <kbd>en</kbd>.</td>

          </tr>
        </tbody>
      </table>

## Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **Query** | A summary of the generated query, containing the case details and context in the specified query language. |

#### See Also

- [Transform Query for Conversation Action](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_rag_transformqueryforconversation.htm&release=264.0.0&type=5 "This action generates a natural language query for retrieval based on the conversation text, language, and additional context.")
- [Transform Query for Email Action](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_elements_actions_rag_transformqueryforemail.htm&release=264.0.0&type=5 "This action generates a natural language query for retrieval based on the email details, language, and additional context. This action is available in flows running API version 62.0 and later.")