---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34415b65fd7f2335564a527aa9fd8aff4ca8bde5423c014f642e41c2f7f2975e
title: "MuleSoft for Flow: IDP Limits and Quotas"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_ref_idp_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_idp_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a19e63a3bc5f7567f56c686c9f18927bae852a5f575bdefc8d241bbd5355ccc8
description: "Review the limits and quotas for MuleSoft for Flow: IDP (Intelligent Document Processing) actions."
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# MuleSoft for Flow: IDP Limits and Quotas

Review the limits and quotas for MuleSoft for Flow: IDP (Intelligent Document Processing) actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the MuleSoft for Flow: IDP add-on. <strong>Professional</strong> Edition requires the API access add-on. To purchase, contact your Salesforce account executive.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Document processing features require <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&amp;type=5&amp;language=en_US" target="_blank">Einstein generative AI</a> turned on in Setup.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">MuleSoft for Flow: IDP features used with Agentforce require the Foundations or Agentforce 1 edition. To purchase these editions, contact your Salesforce account executive.</td></tr></tbody></table>

## Document Processing Limits

MuleSoft for Flow: IDP document processing actions are subject to these limits.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.752475247524753%">
          <col style="width:75.24752475247524%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d321572e96">Limit</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d321572e99">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d321572e96 ">Accepted file formats</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d321572e99 ">
              <p style="margin-bottom:0;">PNG, JPEG, JPG, PDF</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d321572e96 ">File size limits</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d321572e99 ">
              <ul>
                <li>1 file per API request</li>

                <li>Up to 150 pages per file</li>

                <li>Up to 15 MB per file</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d321572e96 ">Prompt limits</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d321572e99 ">
              <ul>
                <li>Up to 30 prompts per document action.</li>

                <li>Prompts in English. Prompts in other languages aren't fully supported.</li>

                <li>Unique prompt names and instructions.</li>

                <li>Up to 128,000 tokens per request for Einstein prompts. When PII masking is
                  enabled, the limit is 30,000 tokens per request.</li>

              </ul>
              <p style="margin-bottom:0;">The total token count includes the source document text, images analyzed with
                image recognition, field, table, and column names with their instructions and
                schema. It also includes approximately 1,000 tokens that document processing uses
                to process the request.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d321572e96 ">Prompt response limits</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d321572e99 ">
              <ul>
                <li>128 characters for IDP natural language processing (NLP) prompts</li>

                <li>Approximately 3,000 output words for Einstein prompts that use <code>GPT-4o
                      (gpt-4o-2024-05-13)</code></li>

                <li>Approximately 4,000 output words for Einstein prompts that use <code>GPT-4o
                      (gpt-4o)</code> or <code>GPT-4o Mini (gpt-4o-mini)</code></li>

                <li>Approximately 48,000 output words for Einstein prompts that use
                  <code>Einstein GEMINI-3.5</code>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d321572e96 ">Request limits</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d321572e99 ">
              <p style="margin-bottom:0;">Document processing fails an execution when the number of requests exceeds the
                Einstein rate limit for your Salesforce org. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d321572e96 ">Checkboxes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d321572e99 ">
              <p style="margin-bottom:0;">Checkbox processing accuracy varies by model and form complexity. Test
                representative documents to confirm that performance meets your requirements. </p>
            </td>

          </tr>
        </tbody>
      </table>