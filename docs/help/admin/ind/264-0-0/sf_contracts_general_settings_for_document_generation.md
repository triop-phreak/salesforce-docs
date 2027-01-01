---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dfc19b454a7270f7d19dac666fe6be70e524ff1c13ddf1f1c4f500955b0d60d2
title: Document Generation Settings for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_general_settings_for_document_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_general_settings_for_document_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be3d3e36dbebceab7d702ee8b0d54bcc69ddc199822ed12787b75c07e9b69877
description: Understand the impact of the general setting options you select for the document generation users in your organization.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Document Generation Settings for Salesforce Contracts

Understand the impact of the general setting options you select for the document generation users in your organization.

You can access General Settings from Setup, **Document Generation** | **General Settings**.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:30%">
          <col style="width:70%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14858e47">Option</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d14858e50">What it does</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d14858e47 ">Design Document Templates in Salesforce</td>

            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d14858e50 ">Use the Design Document Template to design and generate documents from templates in Microsoft Word (.docx), Microsoft 365 Word (.docx), and Microsoft PowerPoint (.pptx) formats without a managed package. When you enable this setting, the application automatically creates the Docgen Document Template Library if not available. </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d14858e47 ">Salesforce Contracts Connector for Word (Microsoft 365)</td>

            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d14858e50 ">
              <p>To use Microsoft 365 Word features such as:</p>
              <ul>
                <li>
                  <p>Design and maintain document templates. </p>
                </li>
                <li>
                  <p>Create and edit contract documents in the Microsoft 365 editor. Ensure the Microsoft Word 365 permission set license is provisioned.</p>
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d14858e47 ">Document Templates Export</td>

            <td data-label="What it does" class="slds-cell-wrap" style="vertical-align:top;" headers="d14858e50 ">
              <p>In Winter 24, this setting is intended exclusively for internal use by Salesforce applications to export standard document templates via the Metadata and Tooling API.</p>
              <p style="margin-bottom:0;">Enabling the setting introduces a few limitations for the document template naming: the name can't start with a number, the use of spaces and special characters aren't allowed, and the developer name can't exceed 38 characters.</p>
            </td>

          </tr>
        </tbody>
      </table>