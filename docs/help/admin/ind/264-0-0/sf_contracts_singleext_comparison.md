---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9bc81640da657339f9d6ed172160f0dabf32279bfefa10a481cadd94b2156897
title: Single Document Extraction Methods and Licensing Requirements for Contracts AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_singleext_comparison.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_singleext_comparison.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b2e429d0dc35a72e1621c42a0293b8d238a1be24104a0ef4143717ffcf277c1
description: Contracts AI offers three extraction methods, each with different performance characteristics, file requirements, and licensing needs. Compare the methods to determine which ones to configure for your org.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Single Document Extraction Methods and Licensing Requirements for Contracts AI

Contracts AI offers three extraction methods, each with different performance characteristics, file requirements, and licensing needs. Compare the methods to determine which ones to configure for your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Extraction Methods

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57204e77">Extraction Method </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57204e80">Document AI Extraction</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57204e83">Industries Einstein Extraction</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57204e86">Multimodal Extraction</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Extraction Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e77 ">Description</td>

            <td data-label="Document AI Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e80 ">
              <p>For small to mid-sized documents. Uses Data Cloud Document AI to process structured
                contract data. </p>
              <p>AWS Extract license isn’t required.</p>
              <p style="margin-bottom:0;">Supports multiple models, such
                as OpenAI and Gemini.</p>
            </td>

            <td data-label="Industries Einstein Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e83 ">
              <p>For complex or large documents without Data Cloud license. Uses Industries AI APIs to
                process documents. </p>
              <p style="margin-bottom:0;">Requires an AWS Textract license.</p>
            </td>

            <td data-label="Multimodal Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e86 ">
              <p>For small to mid-sized documents. Processes documents through a platform gateway call
                to a large language model. </p>
              <p>A Data Cloud or Industries Einstein license isn’t
                required.</p>
              <p style="margin-bottom:0;">Supports multiple models, such as OpenAI and Gemini.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Extraction Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e77 ">Availability</td>

            <td data-label="Document AI Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e80 ">Available when Data Cloud is enabled.</td>

            <td data-label="Industries Einstein Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e83 ">Available when Industries Einstein is enabled.</td>

            <td data-label="Multimodal Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e86 ">Available without Data Cloud or Industries Einstein.</td>

          </tr>
          <tr class="">
            <td data-label="Extraction Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e77 ">Processing role</td>

            <td data-label="Document AI Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e80 ">Preferred method </td>

            <td data-label="Industries Einstein Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e83 ">Secondary method</td>

            <td data-label="Multimodal Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e86 ">Fallback method</td>

          </tr>
          <tr class="">
            <td data-label="Extraction Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e77 ">Processing approach</td>

            <td data-label="Document AI Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e80 ">Uses prompt instructions defined for fields and clauses.</td>

            <td data-label="Industries Einstein Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e83 ">Uses Industries AI APIs for extraction.</td>

            <td data-label="Multimodal Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e86 ">Uses API-based inputs to Large Language Models (LLMs).</td>

          </tr>
          <tr class="">
            <td data-label="Extraction Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e77 ">Maximum file size</td>

            <td data-label="Document AI Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e80 ">10 MB</td>

            <td data-label="Industries Einstein Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e83 ">Supports files exceeding 20 MB</td>

            <td data-label="Multimodal Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e86 ">As per the supported LLM model</td>

          </tr>
          <tr class="">
            <td data-label="Extraction Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e77 ">Maximum pages</td>

            <td data-label="Document AI Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e80 ">25</td>

            <td data-label="Industries Einstein Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e83 ">Varies</td>

            <td data-label="Multimodal Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e86 ">As per the supported LLM model.</td>

          </tr>
          <tr class="">
            <td data-label="Extraction Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e77 ">Fallback behavior when one extraction model fails</td>

            <td data-label="Document AI Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e80 ">Falls back to multimodal or Industries Einstein depending on the scenario and document
              size.</td>

            <td data-label="Industries Einstein Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e83 ">Used when Document AI can’t process the document.</td>

            <td data-label="Multimodal Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d57204e86 ">Is the final fallback method when Document AI fails and Industries Einstein is unable
              to start the extraction. </td>

          </tr>
        </tbody>
      </table>

## Licensing Requirements for Contracts AI

Contracts AI features depend on enabled licenses and consumption-based entitlements.

  
| Component | Type | Description |
| --- | --- | --- |
| Einstein Foundations | License | Base requirement for AI capabilities in Contracts AI. Enables AI-powered extraction, multimodal processing, model-based extraction, and access to features such as Prompt Builder. |
| Salesforce Contracts | License | Required to use Salesforce Contracts features. |
| Contracts AI | License | Required to use all Contracts AI features, including contract extraction, clause generation, and related workflows. |
| Entitlement Credits (Flex Usage) | Entitlement | Consumption-based model governed by a Flex SKU. Provides credits used for extraction and clause generation. Credits are shared across AI features, such as Agent for Sales and Agent for Service. |
| Data Cloud | License | Enables Data Cloud capabilities, including Document AI. Required to use Document AI and advanced AI-driven extraction features. |
| Context Service (RCA License) | License | Defines the data structure (context definitions) used for extraction. Enables schema creation and supports prompt-based extraction at the field level. |
| AWS Textract | License | Required only for Industries Einstein extraction. Supports large file processing and legacy extraction workflows. Not required for Document AI or multimodal extraction. |
| Industries Einstein | License (conditional) | Enables extraction for large or complex documents by using industry-specific processing. Requires AWS Textract for execution. |