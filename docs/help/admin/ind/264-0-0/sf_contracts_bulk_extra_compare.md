---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19e4834cee7c6dfcd44165407bca3f5b125b069df3b156d1c37b56aab4715b37
title: Compare Bulk and Single Document Extraction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_bulk_extra_compare.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_compare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d10e68d72746dee31b9e035ebba5c59f767a3ecf5c5d65c57d27fa0f924308b1
description: Single-file extraction works well for new contracts that arrive individually. You upload a file directly to Salesforce and extract data from it immediately. Bulk extraction processes documents from an external repository connected through Data Cloud. The documents stay in the external repository and aren’t uploaded to Salesforce storage. Use bulk extraction to digitize a large volume of contracts.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Compare Bulk and Single Document Extraction

Single-file extraction works well for new contracts that arrive individually. You upload a file directly to Salesforce and extract data from it immediately. Bulk extraction processes documents from an external repository connected through Data Cloud. The documents stay in the external repository and aren’t uploaded to Salesforce storage. Use bulk extraction to digitize a large volume of contracts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14188e69">Aspect</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14188e72">Bulk Extraction</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14188e75">Single Document Extraction</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e69 ">Processing</td>

          <td data-label="Bulk Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e72 ">Asynchronous</td>

          <td data-label="Single Document Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e75 ">Synchronous</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e69 ">Volume</td>

          <td data-label="Bulk Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e72 ">Many documents from an external repository</td>

          <td data-label="Single Document Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e75 ">One document at a time</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e69 ">Configuration</td>

          <td data-label="Bulk Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e72 ">Requires a saved bulk extraction configuration</td>

          <td data-label="Single Document Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e75 ">No configuration needed</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e69 ">Source</td>

          <td data-label="Bulk Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e72 ">External repository via a Data Cloud connector</td>

          <td data-label="Single Document Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e75 ">The user uploads the file</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e69 ">File storage before processing</td>

          <td data-label="Bulk Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e72 ">Files remain in the external repository</td>

          <td data-label="Single Document Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e75 ">File is uploaded to Salesforce</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e69 ">Model choice</td>

          <td data-label="Bulk Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e72 ">Limited to Document AI certified multimodal models</td>

          <td data-label="Single Document Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e75 ">Broader model choices are available</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e69 ">When to use</td>

          <td data-label="Bulk Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e72 ">Digitizing large volumes of legacy contracts</td>

          <td data-label="Single Document Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e75 ">Processing individual contracts on demand</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e69 ">Supported File Type</td>

          <td data-label="Bulk Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e72 ">PDF</td>

          <td data-label="Single Document Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e75 ">PDF</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e69 ">Supported Languages</td>

          <td data-label="Bulk Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e72 ">English</td>

          <td data-label="Single Document Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e75 ">English</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e69 ">Fields, clauses, context for extraction</td>

          <td data-label="Bulk Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e72 ">
            <p>Same template and Contracts AI setup</p>
            <p style="margin-bottom:0;">Requires a bulk extraction configuration, Data
              Cloud connector path, and asynchronous processing.</p>
          </td>

          <td data-label="Single Document Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e75 ">Same template setup possible; file is uploaded; synchronous flow.</td>

        </tr>
        <tr class="">
          <td data-label="Aspect" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e69 ">Field extractions limit</td>

          <td data-label="Bulk Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e72 ">Maximum 50 fields per template</td>

          <td data-label="Single Document Extraction" class="slds-cell-wrap" style="vertical-align:top;" headers="d14188e75 ">Maximum 50 fields per template</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Bulk Extraction with Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_bulk_extra_overview.htm&type=5&language=en_US)
- [Single Document Extraction with Contracts AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_singleext_overview.htm&type=5&language=en_US)