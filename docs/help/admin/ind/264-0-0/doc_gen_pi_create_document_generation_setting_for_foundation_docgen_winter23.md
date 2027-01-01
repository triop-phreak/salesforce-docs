---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22374fd7682ce073a8ec4e9499802b84ea4124730be409e61c7096381ddde9ea
title: Create the Document Generation Setting for Omnistudio Document Generation Winter '23
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_pi_create_document_generation_setting_for_foundation_docgen_winter23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_document_generation_setting_for_foundation_docgen_winter23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32cea86f75fa69c6887820ebcd4dce7575697907eee415ebc15be816011f2286
description: The Document Generation Setting you create determines the default mechanism for document generation, either Client-Side or Server-Side.
products:
  - Omnistudio Document Generation
release: "264"
---
# Create the Document Generation Setting for Omnistudio Document Generation Winter '23

The Document Generation Setting you create determines the default mechanism for document generation, either Client-Side or Server-Side.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_important.png)

Important Server-side document generation isn't enabled by default. To enable this feature, see [Enable Server-Side Document Generation Setting for the Omnistudio Package](https://help.salesforce.com/s/articleView?id=ind.doc_gen_enable_server_side_docgen_setting_omnistudio_pkg.htm&release=264.0.0&type=5 "Server-Side document generation is an asynchronous process that's built for large and rendering-heavy documents and to generate documents in batches. Server-Side document generation is only supported in customer orgs, and it isn't enabled by default.")

.

1. From Setup, in the **Quick Find** box, enter document, then click **Document Generation Settings**.
2. Click **New**.
3. In the New Document Generation Setting window, enter these values:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15639e84">
                  <p style="margin-bottom:0;">Field</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d15639e90">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15639e84 ">
                  <p style="margin-bottom:0;">Label</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d15639e90 ">
                  <p style="margin-bottom:0;">Specify a value such as <code>DocGen</code>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15639e84 ">
                  <p style="margin-bottom:0;">API Name</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d15639e90 ">
                  <p style="margin-bottom:0;">(Defaults to Label value)</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15639e84 ">
                  <p style="margin-bottom:0;">Document Template Library Name</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d15639e90 ">
                  <p style="margin-bottom:0;"><code>DocgenDocumentTemplateLibrary</code> (default)</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15639e84 ">
                  <p style="margin-bottom:0;">Generation Mechanism</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d15639e90 ">
                  <p style="margin-bottom:0;">Choose <code>Client-Side</code> (default) or <code>Server-Side</code>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15639e84 ">
                  <p style="margin-bottom:0;">Preview Type</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d15639e90 ">
                  <p style="margin-bottom:0;">Choose <code>PDF</code> (default) or <code>Thumbnail</code>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d15639e84 ">
                  <p style="margin-bottom:0;">ServerSide Docgen Enabled</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d15639e90 ">
                  <p style="margin-bottom:0;">Check if the Generation Mechanism is <code>Server-Side</code>. This setting isn't selected by default. </p>
                </td>

              </tr>
            </tbody>
          </table>
4. Click **Create**.