---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 879a9b1837c89a60ac32a6b4879210b1b392a6cea3420b9b9d5322bbba5cf795
title: Generate Document Component Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_reference_gendoc_lwc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_reference_gendoc_lwc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce2db9ded97f392e1ef83bb0c3826d4917e5454688e0479ac5d517f9390d91a3
description: Use the Lightning App Builder to add the Generate Document component to a record page, or integrate it into a Screen Flow to create a guided document generation experience for users.
products:
  - Salesforce Document Generation
release: "264"
---
# Generate Document Component Properties

Use the Lightning App Builder to add the Generate Document component to a record page, or integrate it into a Screen Flow to create a guided document generation experience for users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Review the Generate Document component’s configuration details and behavior.

## Component Details

 
| Property | Description |
| --- | --- |
| Component Label | Generate Document |
| API Name | GenerateDocument |
| Supported Formats | DOCX, PPTX, PDF |
| Invocation Context | Lightning record pages and Screen Flow |
| Output Behavior | Generates and attaches documents to records |
| Dependencies | Salesforce Document Generation setting turned on |

## Configuration Properties

When configuring the component in the Lightning App Builder or a Screen Flow, make sure to define the required parameters. The available service functions are:

- generatedocument
- generatepdf
- generatedocumentwithtokendata
- mergepdf

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
        <col style="width:28.57142857142857%">
        <col style="width:14.285714285714285%">
        <col style="width:14.285714285714285%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1784e189">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1784e192">Required or Optional</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1784e195">Applicable Service Function</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1784e198">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1784e201">Available Values</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1784e205">Default Value</th>
        </tr>
      </thead>
      <tbody>

        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e189 ">ID</td>

          <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e192 ">Auto-updated</td>

          <td data-label="Applicable Service Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e195 ">All</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e198 ">
            <p>Specifies the Salesforce record ID, such as Contract, Quote, or Opportunity, used to
              generate and attach the document. </p>
            <p style="margin-bottom:0;">The component automatically fetches this value when it
              renders on a record page.</p>
          </td>

          <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e201 ">Text</td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e205 ">NA</td>

        </tr>

        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e189 ">Template ID</td>

          <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e192 ">Required</td>

          <td data-label="Applicable Service Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e195 ">
            <ul>
              <li>generatedocument</li>

              <li>generatedocumentwithtokendata</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e198 ">Specifies the unique ID of the document template (DOCX or PPTX) used for
            generation</td>

          <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e201 ">Text</td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e205 ">NA</td>

        </tr>

        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e189 ">Document Title</td>

          <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e192 ">Required</td>

          <td data-label="Applicable Service Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e195 ">All</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e198 ">Specifies the name of the generated document</td>

          <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e201 ">Text</td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e205 ">NA</td>

        </tr>

        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e189 ">Service Function</td>

          <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e192 ">Required</td>

          <td data-label="Applicable Service Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e195 ">All</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e198 ">Specifies the document generation operation to run</td>

          <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e201 ">
            <ul>
              <li>generatedocument</li>

              <li>generatepdf</li>

              <li>generatedocumentwithtokendata</li>

              <li>mergepdf</li>

            </ul>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e205 ">generatedocument</td>

        </tr>

        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e189 ">Output Format</td>

          <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e192 ">Optional</td>

          <td data-label="Applicable Service Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e195 ">
            <ul>
              <li>generatedocument</li>

              <li>generatedocumentwithtokendata</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e198 ">Specifies the format of the generated document</td>

          <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e201 ">
            <ul>
              <li>DOCX</li>

              <li>PPTX</li>

              <li>PDF</li>

            </ul>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e205 ">Template default</td>

        </tr>

        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e189 ">Attach Document</td>

          <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e192 ">Optional</td>

          <td data-label="Applicable Service Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e195 ">
            <ul>
              <li>generatedocument</li>

              <li>generatedocumentwithtokendata</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e198 ">Specifies which version of the document to attach to the record</td>

          <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e201 ">
            <ul>
              <li>Source file</li>

              <li>PDF</li>

              <li>All</li>

            </ul>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e205 ">All</td>

        </tr>

        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e189 ">Font Source</td>

          <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e192 ">Optional</td>

          <td data-label="Applicable Service Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e195 ">
            <ul>
              <li>generatedocument</li>

              <li>generatedocumentwithtokendata</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e198 ">Specifies the font source used during document generation</td>

          <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e201 ">
            <ul>
              <li>Document Font</li>

              <li>Rich Text Editor Font</li>

            </ul>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e205 ">Document Font</td>

        </tr>

        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e189 ">PDF Document Identifier List</td>

          <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e192 ">Required for merging</td>

          <td data-label="Applicable Service Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e195 ">mergepdf</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e198 ">Specifies a comma-separated list of PDF file IDs to merge with the generated document. The order of IDs determines the final document sequence.</td>

          <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e201 ">Text</td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e205 ">NA</td>

        </tr>

        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e189 ">Context Token Processing Type</td>

          <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e192 ">Optional</td>

          <td data-label="Applicable Service Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e195 ">
            <ul>
              <li>generatedocument</li>

              <li>generatedocumentwithtokendata</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e198 ">Specifies the context token processing path used for the document generation request. The default value is Regular, which uses standard token processing. Use Large for high volumes of token data across multiple records.</td>

          <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e201 ">
            <ul>
              <li>Regular</li>

              <li>Large</li>

            </ul>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e205 ">Regular</td>

        </tr>

        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e189 ">Update Table of Contents</td>

          <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e192 ">Optional</td>

          <td data-label="Applicable Service Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e195 ">
            <ul>
              <li>generatedocument</li>

              <li>generatedocumentwithtokendata</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e198 ">Updates the table of contents for the generated document. Supported for documents up to 25 MB.</td>

          <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e201 ">
            <ul>
              <li>True</li>

              <li>False</li>

            </ul>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e205 ">False</td>

        </tr>

        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e189 ">Apply localization</td>

          <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e192 ">Optional</td>

          <td data-label="Applicable Service Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e195 ">generatedocument</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e198 ">Applies the user’s locale to context token data. This parameter applies only if the
            template uses Context Token Mapping. When you enable this option, the component uses
            translated text and applies localized date, time, and currency formats.</td>

          <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e201 ">
            <ul>
              <li>True</li>

              <li>False</li>

            </ul>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e205 ">False</td>

        </tr>

        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e189 ">Show generate button</td>

          <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e192 ">Optional</td>

          <td data-label="Applicable Service Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e195 ">All</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e198 ">Shows the button that you can use to trigger document generation</td>

          <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e201 ">
            <ul>
              <li>True</li>

              <li>False</li>

            </ul>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e205 ">False</td>

        </tr>

        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e189 ">Button Title</td>

          <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e192 ">Optional</td>

          <td data-label="Applicable Service Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e195 ">All</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e198 ">Button name to generate documents. If merge is configured, it also merges selected PDF files</td>

          <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e201 ">Generate Document</td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e205 ">Generate Document</td>

        </tr>

        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e189 ">Use Large File Size Processing</td>

          <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e192 ">Optional</td>

          <td data-label="Applicable Service Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e195 ">
            <ul>
              <li>generatedocument</li>

              <li>generatedocumentwithtokendata</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e198 ">Routes document generation through large file size (LFS) infrastructure instead of the standard process.</td>

          <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e201 ">
            <ul>
              <li>True</li>

              <li>False</li>

            </ul>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d1784e205 ">False</td>

        </tr>

      </tbody>
    </table>