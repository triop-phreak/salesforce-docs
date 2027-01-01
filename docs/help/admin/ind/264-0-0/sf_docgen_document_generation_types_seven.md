---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 044c12eec5ce807f2fb5fee46ec176dc1daa86dbc0be002151ff08d179d5e3ec
title: Identify Your Document Generation Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_document_generation_types_seven.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_document_generation_types_seven.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6adfc965d9964339d3dd2faa8d201b167863e7aba30d700d036c6e8878824094
description: Learn how to recognize whether you're using client-side, server-side Document Generation 1.0, or 2.0 by reviewing your Salesforce settings, and the properties of your generated pdf documents. Understanding your current document generation mode is essential for optimizing your document creation process and adhering to any limitations.
products:
  - Salesforce Document Generation
release: "264"
---
# Identify Your Document Generation Type

Learn how to recognize whether you're using client-side, server-side Document Generation 1.0, or 2.0 by reviewing your Salesforce settings, and the properties of your generated pdf documents. Understanding your current document generation mode is essential for optimizing your document creation process and adhering to any limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Document Generation Versions, Types, and Verification

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17260e76">Document Generation Version</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17260e79">Document Generation Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17260e82">Key Settings</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17260e85">Supported Managed Packages</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17260e88">What it is about</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d17260e92">How to Confirm</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Document Generation Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e76 ">1.0</td>

            <td data-label="Document Generation Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e79 ">Client‑Side document generation</td>

            <td data-label="Key Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e82 "><a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_enable_server_side_docgen_setting_omnistudio_pkg.htm&amp;type=5&amp;language=en_US" target="_blank">Enable Server‑Side Document Generation setting</a> =
              Off</td>

            <td data-label="Supported Managed Packages" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e85 ">
              <ul>
                <li> Omnistudio (OS) </li>

                <li>Industries Communications, Media, Energy &amp; Utilities (CME)</li>

                <li> Insurance (INS) </li>

                <li>Vlocity Government (PS) </li>

              </ul>
            </td>

            <td data-label="What it is about" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e88 "> Documents are generated in the user's browser. This method is only supported in
              Document Generation 1.0. </td>

            <td data-label="How to Confirm" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e92 "> The preview appears immediately when document generation is initiated. In contrast,
              server-side generation shows a processing window before preview. </td>

          </tr>
          <tr class="">
            <td data-label="Document Generation Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e76 ">1.0</td>

            <td data-label="Document Generation Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e79 ">Server‑Side document generation with managed package</td>

            <td data-label="Key Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e82 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_enable_server_side_docgen_setting_omnistudio_pkg.htm&amp;type=5&amp;language=en_US" target="_blank">Enable Server‑Side Document Generation setting</a> =
                  On</li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_design_document_templates_in_salesforce.htm&amp;type=5&amp;language=en_US" target="_blank">Design Document Template within Salesforce</a> =
                  Off</li>

              </ul>
            </td>

            <td data-label="Supported Managed Packages" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e85 ">Omnistudio (OS)</td>

            <td data-label="What it is about" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e88 "> Documents are generated server-side. Templates are created using the <a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_foundation_ms_word_or_ms_powerpoint_template.htm&amp;type=5&amp;language=en_US" target="_blank">Omnistudio Document Template Designer</a>. </td>

            <td data-label="How to Confirm" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e92 "> The PDF’s properties show PDFTron as the producer, confirming use of Document
              Generation 1.0. </td>

          </tr>
          <tr class="">
            <td data-label="Document Generation Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e76 ">1.0</td>

            <td data-label="Document Generation Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e79 ">Server‑Side document generation without managed package </td>

            <td data-label="Key Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e82 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_enable_server_side_docgen_setting_omnistudio_pkg.htm&amp;type=5&amp;language=en_US" target="_blank">Enable Server‑Side Document Generation setting</a> =
                  On</li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_design_document_templates_in_salesforce.htm&amp;type=5&amp;language=en_US" target="_blank">Design Document Template within Salesforce</a> =
                  On</li>

              </ul>
            </td>

            <td data-label="Supported Managed Packages" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e85 ">N/A</td>

            <td data-label="What it is about" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e88 "> Documents are processed server-side using the standard Salesforce template designer,
              independent of managed packages. </td>

            <td data-label="How to Confirm" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e92 "> The PDF’s properties show PDFTron as the producer, confirming Document Generation
              1.0. </td>

          </tr>
          <tr class="">
            <td data-label="Document Generation Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e76 ">2.0</td>

            <td data-label="Document Generation Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e79 ">Server‑Side document generation with managed package</td>

            <td data-label="Key Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e82 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_enable_server_side_docgen_setting_omnistudio_pkg.htm&amp;type=5&amp;language=en_US" target="_blank">Enable Server‑Side Document Generation setting</a> =
                  On</li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_design_document_templates_in_salesforce.htm&amp;type=5&amp;language=en_US" target="_blank">Design Document Template within Salesforce</a> = On or
                  Off (both supported).</li>

                <li>Post installation or upgrade steps are completed.</li>

              </ul>
            </td>

            <td data-label="Supported Managed Packages" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e85 ">
              <ul>
                <li> Omnistudio (OS) </li>

                <li>Industries Communications, Media, Energy &amp; Utilities (CME)</li>

                <li> Insurance (INS) </li>

                <li>Vlocity Government (PS) </li>

              </ul>
            </td>

            <td data-label="What it is about" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e88 "> PDF document generation is handled entirely on the server with enhanced capabilities
              of Document Generation 2.0. </td>

            <td data-label="How to Confirm" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e92 "> The PDF’s properties show Aspose as the producer, confirming Document Generation 2.0.
            </td>

          </tr>
          <tr class="">
            <td data-label="Document Generation Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e76 ">2.0</td>

            <td data-label="Document Generation Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e79 ">Server‑Side document generation without managed package [Salesforce Document
              Generation]</td>

            <td data-label="Key Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e82 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ind.doc_gen_enable_server_side_docgen_setting_omnistudio_pkg.htm&amp;type=5&amp;language=en_US" target="_blank">Enable Server‑Side Document Generation setting</a> =
                  On</li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_design_document_templates_in_salesforce.htm&amp;type=5&amp;language=en_US" target="_blank">Design Document Template within Salesforce</a> = On or
                  Off (both supported).</li>

                <li>Configuration steps are completed.</li>

              </ul>
            </td>

            <td data-label="Supported Managed Packages" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e85 ">N/A</td>

            <td data-label="What it is about" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e88 "> PDF document generation is fully server-based and does not rely on managed packages. </td>

            <td data-label="How to Confirm" class="slds-cell-wrap" style="vertical-align:top;" headers="d17260e92 "> The PDF’s properties show Aspose as the producer, confirming Document Generation 2.0.
            </td>

          </tr>
        </tbody>
      </table>