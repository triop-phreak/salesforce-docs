---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39e77af5e93ff71148cf457c4175495c768461ae12ed221734acccca737c116e
title: Omnistudio Server-Side Document Generation Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_foundation_server_side_document_generation_integration_procedures_392033.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_server_side_document_generation_integration_procedures_392033.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a349757a8f91739fa3b0942131328e059aa69d7e51ce02a3895bc8e2cfdef10c
description: The fndSingleDocxServersideLwc Omniscript calls one of three Integration Procedures depending on its ServiceFunction setting. Each of these Integration Procedures calls a different method of the DocumentServiceGateway Apex class by using different parameters.
products:
  - Omnistudio Document Generation
release: "264"
---
# Omnistudio Server-Side Document Generation Integration Procedures

The fndSingleDocxServersideLwc Omniscript calls one of three Integration Procedures depending on its ServiceFunction setting. Each of these Integration Procedures calls a different method of the DocumentServiceGateway Apex class by using different parameters.

When you define remote action to call a remote class, you must also specify the namespace. Remote class name format is <namespace>.<classname>, for example, omnistudio.DocumentServiceGateway.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)

Note When the server-side document generation is initiated, you will only see the jobId. Once the async document generation is successful, from the Response Text field on the DocumentGenerationProcess page you can retrieve the pdfContentVersionId.

## DocumentServiceGateway\_DocGeneration Integration Procedure

The docGenerationSample/fndSingleDocxServersideLwc Omniscript calls the DocumentServiceGateway\_DocGeneration Integration Procedure if its ServiceFunction setting is `Server Side Document Generation`.

This Integration Procedure invokes the generateDocument method of the DocumentServiceGateway Apex class. This method generates a Microsoft Word, Microsoft PowerPoint, or .pdf document depending on the specified input parameters provided.

The input that's passed to the method includes these parameters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27697e67">
              <p style="margin-bottom:0;">Input Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27697e73">
              <p style="margin-bottom:0;">Passed In</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27697e79">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e67 ">
              <p style="margin-bottom:0;">objectId</p>
            </td>

            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e73 ">
              <p style="margin-bottom:0;">input</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e79 ">
              <p style="margin-bottom:0;">ID of an object such as a Contract, Order, or Quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e67 ">
              <p style="margin-bottom:0;">templateId</p>
            </td>

            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e73 ">
              <p style="margin-bottom:0;">input</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e79 ">
              <p style="margin-bottom:0;">Document Template ID.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e67 ">
              <p style="margin-bottom:0;">title</p>
            </td>

            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e73 ">
              <p style="margin-bottom:0;">options</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e79 ">
              <p style="margin-bottom:0;">Optional title for the generated document.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e67 ">
              <p style="margin-bottom:0;">outputFileFormat</p>
            </td>

            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e73 ">
              <p style="margin-bottom:0;">options</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e79 ">
              <p style="margin-bottom:0;">Output file format: either <code>all</code>,
                <code>docx/pptx</code>, or <code>pdf</code>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

The output that's passed back to the Integration Procedure includes these parameters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27697e199">
              <p style="margin-bottom:0;">Output Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27697e205">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e199 ">
              <p style="margin-bottom:0;">docContentVersionId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e205 ">
              <p style="margin-bottom:0;">ID of the generated document in .docx and .pdf format.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e199 ">
              <p style="margin-bottom:0;">pdfContentVersionId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e205 ">
              <p style="margin-bottom:0;">ID of the generated document in .pdf format.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e199 ">
              <p style="margin-bottom:0;">isSuccessfulTransaction</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e205 ">
              <p style="margin-bottom:0;">Indicates whether the Document Generation Process completed successfully:
                either <code>true</code> or <code>false</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e199 ">
              <p style="margin-bottom:0;">errorMessage</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e205 ">
              <p style="margin-bottom:0;">Error message if the Document Generation Process didn't complete
                successfully.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e199 ">
              <p style="margin-bottom:0;">jobId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e205 ">
              <p style="margin-bottom:0;">ID of the completed Document Generation Process.</p>
            </td>

          </tr>
        </tbody>
      </table>

## DocumentServiceGateway\_DocGenerationWithTokenData Integration Procedure

The docGenerationSample/fndSingleDocxServersideLwc Omniscript calls the DocumentServiceGateway\_DocGenerationWithTokenData Integration Procedure if its ServiceFunction setting is `Server Side Document Generation w/ Token Data`.

This Integration Procedure invokes the generateDocumentWithTokenData method of the DocumentServiceGateway Apex class. This method generates either a .docx, .pptx, or .pdf document depending on the specified input parameters and token data provided.

The input that's passed to the method includes these parameters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27697e334">
              <p style="margin-bottom:0;">Input Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27697e340">
              <p style="margin-bottom:0;">Passed In</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27697e346">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e334 ">
              <p style="margin-bottom:0;">objectId</p>
            </td>

            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e340 ">
              <p style="margin-bottom:0;">input</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e346 ">
              <p style="margin-bottom:0;">ID of an object such as a Contract, Order, or Quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e334 ">
              <p style="margin-bottom:0;">templateId</p>
            </td>

            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e340 ">
              <p style="margin-bottom:0;">input</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e346 ">
              <p style="margin-bottom:0;">Document Template ID.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e334 ">
              <p style="margin-bottom:0;">tokenDataMap</p>
            </td>

            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e340 ">
              <p style="margin-bottom:0;">input</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e346 ">
              <p style="margin-bottom:0;">Sample data to use instead of data from the template's Omnistudio Data
                Mapper.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e334 ">
              <p style="margin-bottom:0;">title</p>
            </td>

            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e340 ">
              <p style="margin-bottom:0;">options</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e346 ">
              <p style="margin-bottom:0;">Optional title for the generated document.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e334 ">
              <p style="margin-bottom:0;">returnAsPdf</p>
            </td>

            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e340 ">
              <p style="margin-bottom:0;">options</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e346 ">
              <p style="margin-bottom:0;">Indicates whether to generate .pdf output: either <code>true</code>
                or <code>false</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e334 ">
              <p style="margin-bottom:0;">keepIntermediate</p>
            </td>

            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e340 ">
              <p style="margin-bottom:0;">options</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e346 ">
              <p style="margin-bottom:0;">Indicates whether to keep the intermediate .docx or .pptx file when
                generating .pdf output: either <code>true</code> or
                <code>false</code>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

The output that's passed back to the Integration Procedure includes these parameters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27697e512">
              <p style="margin-bottom:0;">Output Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27697e518">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e512 ">
              <p style="margin-bottom:0;">docContentVersionId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e518 ">
              <p style="margin-bottom:0;">ID of the Generated Document in .docx or .pptx format.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e512 ">
              <p style="margin-bottom:0;">pdfContentVersionId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e518 ">
              <p style="margin-bottom:0;">ID of the Generated Document in .pdf format.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e512 ">
              <p style="margin-bottom:0;">isSuccessfulTransaction</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e518 ">
              <p style="margin-bottom:0;">Indicates whether the Document Generation Process completed successfully:
                either <code>true</code> or <code>false</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e512 ">
              <p style="margin-bottom:0;">errorMessage</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e518 ">
              <p style="margin-bottom:0;">Error message if the Document Generation Process didn't complete
                successfully.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e512 ">
              <p style="margin-bottom:0;">jobId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e518 ">
              <p style="margin-bottom:0;">ID of the completed Document Generation Process.</p>
            </td>

          </tr>
        </tbody>
      </table>

## DocumentServiceGateway\_DocGenerationPDF Integration Procedure

The docGenerationSample/fndSingleDocxServersideLwc Omniscript calls the DocumentServiceGateway\_DocGenerationPDF Integration Procedure if its ServiceFunction setting is `Server Side PDF Generation`.

This Integration Procedure invokes the convertToPDF method of the DocumentServiceGateway Apex class. This method generates a .pdf document based on either a previously generated .docx or .pptx document.

The input that's passed to the method includes these parameters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27697e647">
              <p style="margin-bottom:0;">Input Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27697e653">
              <p style="margin-bottom:0;">Passed In</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27697e659">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e647 ">
              <p style="margin-bottom:0;">objectId</p>
            </td>

            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e653 ">
              <p style="margin-bottom:0;">input</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e659 ">
              <p style="margin-bottom:0;">ID of an object such as a Contract, Order, or Quote.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e647 ">
              <p style="margin-bottom:0;">contentVersionId</p>
            </td>

            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e653 ">
              <p style="margin-bottom:0;">input</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e659 ">
              <p style="margin-bottom:0;">ID of the Generated Document to convert to .pdf.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e647 ">
              <p style="margin-bottom:0;">title</p>
            </td>

            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e653 ">
              <p style="margin-bottom:0;">options</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e659 ">
              <p style="margin-bottom:0;">Optional title for the generated document.</p>
            </td>

          </tr>
        </tbody>
      </table>

The output that's passed back to the Integration Procedure includes these parameters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27697e749">
              <p style="margin-bottom:0;">Output Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27697e755">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e749 ">
              <p style="margin-bottom:0;">pdfContentVersionId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e755 ">
              <p style="margin-bottom:0;">ID of the Generated Document in .pdf format.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e749 ">
              <p style="margin-bottom:0;">isSuccessfulTransaction</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e755 ">
              <p style="margin-bottom:0;">Indicates whether the Document Generation Process completed successfully:
                either <code>true</code> or <code>false</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e749 ">
              <p style="margin-bottom:0;">errorMessage</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e755 ">
              <p style="margin-bottom:0;">Error message if the Document Generation Process didn't complete
                successfully.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e749 ">
              <p style="margin-bottom:0;">jobId</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d27697e755 ">
              <p style="margin-bottom:0;">ID of the completed Document Generation Process.</p>
            </td>

          </tr>
        </tbody>
      </table>