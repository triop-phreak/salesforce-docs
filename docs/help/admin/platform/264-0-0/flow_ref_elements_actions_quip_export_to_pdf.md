---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6340b2ebe1aef688edddd33b45b9f2d616f61721b43f322b3f9731cfb79b460
title: Export Quip Document to PDF Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_quip_export_to_pdf.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_quip_export_to_pdf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 012ac676a65f6d94ba2865a97f73df8647c506fd1da4e479fcfee49fb2b563fb
description: Export a Quip document to PDF to mark it as complete and to keep a copy for your records. You can attach the exported PDF to a Quip document or to a Salesforce record.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Export Quip Document to PDF Action

Export a Quip document to PDF to mark it as complete and to keep a copy for your records. You can attach the exported PDF to a Quip document or to a Salesforce record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=xcloud.anywhere_use.htm&amp;language=en_US" target="_blank">View supported editions for Quip.</a></td></tr></tbody></table>

## Set Input Values

Use values from earlier in the flow to set the inputs for the action.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114480e61">Input Parameter</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114480e63">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d114480e61 "><strong class="uicontrol">Source Document URL</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114480e63 ">
              <p>URL of the document you want to export to PDF. Valid values are:</p>
              <ul>
                <li>String values</li>
                <li>Field references—To pull a document housed in a custom URL field, enter the
                  field API name.</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d114480e61 "><strong class="uicontrol">Sheet Name</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114480e63 ">Name of the sheet in a spreadsheet that you want to export to a PDF. Valid only for
              spreadsheet files. If no sheet name is entered, defaults to the first sheet.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d114480e61 "><strong class="uicontrol">Target Document URL</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114480e63 ">Optional. URL of the document where you want to attach the created PDF. The PDF is
              added to the end of the document.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d114480e61 "><strong class="uicontrol">Salesforce Organization ID</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114480e63 ">ID of the Salesforce org where you want to attach your new PDF. You can use the same
              Salesforce org ID of the triggering record, or attach the PDF to a different org. Valid only
              if <strong class="uicontrol">Target Record ID</strong> is specified.</td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d114480e61 "><strong class="uicontrol">Target Record ID</strong></td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d114480e63 ">
              <p>Optional. ID of the Salesforce record you want to attach your document to. PDFs
                attached to a record are added to the record’s Files component and Notes and Attachments
                component, and are visible to any user with access to the record. Valid values are:</p>
              <ul>
                <li>Alphanumeric series of numbers and letters for a specific Salesforce record.</li>
                <li><kbd>{!$Record.Id}</kbd>To attach the PDF to the same record that triggered
                  the flow, enter this value.</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

## Store Output Values

 
| Output Parameter | Description |
| --- | --- |
| **Request ID** | ID to check the status of the PDF export. |
| **Status message** | Error message that explains why the document wasn’t exported to a PDF. |
| **Status of the request** | Success marker of whether the document was exported to a PDF. Can be **success**, **failure**, or **pending**. |

#### See Also

- [Flow Elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements.htm&release=264.0.0&type=5 "An element represents an action that the flow can run. Examples include reading or writing Salesforce data, displaying information and collecting data from flow users, running business logic, or manipulating data.")