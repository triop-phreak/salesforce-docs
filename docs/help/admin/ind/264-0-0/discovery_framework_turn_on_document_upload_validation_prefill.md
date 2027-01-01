---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9f404b2a79075f0e0ead7b1f21d01e9d28ee98dccb8d4c59c1bd1879981de4d
title: Turn On AI-Powered Document Upload Validation and Prefill
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/discovery_framework_turn_on_document_upload_validation_prefill.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.discovery_framework_turn_on_document_upload_validation_prefill.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e3aa2b1341bf022c68e1579710a86f94c959bbc89ef1ad56808dfd0f5f5b1e4
description: Turn on the Discovery Framework setting that lets your users upload a document to an assessment form and have AI extract answers from it and validate the file. Then set up the details on each question.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Turn On AI-Powered Document Upload Validation and Prefill

Turn on the Discovery Framework setting that lets your users upload a document to an assessment form and have AI extract answers from it and validate the file. Then set up the details on each question.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5030e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5030e60 ">To turn on AI-Powered Document Upload Validation and Prefill:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5030e60 "><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View
                permissions information</a>.</td>

          </tr>
        </tbody>
      </table>

- [Turn on Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US) to use generative AI features.
- [Enable Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_enable.htm&language=en_US).

1. From Setup, in the Quick Find box, enter Discovery Framework, and then select **General Settings**.
2. Turn on **AI-Powered Document Upload Validation and Prefill**.

Next, configure AI Settings on the assessment form questions where your users upload documents. See [Configure AI Validation and Prefill for Upload Questions](https://help.salesforce.com/s/articleView?id=ind.discovery_framework_configure_document_upload_validation_prefill.htm&release=264.0.0&type=5 "Set up AI prefill and validation on each file-upload question in your assessment form. Choose which answers AI extracts from the document, ask for consent, and warn or stop uploads that fail a check.").