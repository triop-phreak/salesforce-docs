---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4d165c36e0ab6195477e575e4eeac20fff29fe3bb1e5ac9f6f9ab30d142e4f8
title: Server-Side Document Generation Integration Procedures in CLM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_server_side_document_generation_integration_procedures_in_clm_388112.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_server_side_document_generation_integration_procedures_in_clm_388112.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8b9b198644595fb549a375d80f29978c2c74525f3f6cb3b6609c67015bc13c0
description: The docGenerationSample/singleDocxServersideLwc Omniscript calls one of three Integration Procedures depending on its Service Function setting. Each of these Integration Procedures calls a different method of the DocumentServiceGateway Apex class by using different parameters.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Server-Side Document Generation Integration Procedures in CLM

The docGenerationSample/singleDocxServersideLwc Omniscript calls one of three Integration Procedures depending on its Service Function setting. Each of these Integration Procedures calls a different method of the DocumentServiceGateway Apex class by using different parameters.

The generated document gets attached to the Notes & Attachments section under the Related tab of your object.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note When the server-side document generation is initiated, you will only see the jobId. Once the async document generation is successful, from the Response Text field on the DocumentGenerationProcess page you can retrieve the pdfContentVersionId.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

Server-Side document generation is only supported in customer orgs and it isn't enabled by default. To enable this feature, see [Enable Server-Side Document Generation Setting for the Salesforce Industries Package](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_enable_server_side_document_generation_setting_for_the_salesforce_industriespackage_380019.htm&release=264.0.0&type=5 "Server-Side document generation is an asynchronous process that's built for large and rendering-heavy documents and to generate documents in batches. Server-Side document generation is only supported in customer orgs, and it isn't enabled by default.").

## DocumentServiceGateway\_DocGeneration Integration Procedure

The docGenerationSample/singleDocxServersideLwc Omniscript calls the DocumentServiceGateway\_DocGeneration Integration Procedure if its Service Function setting is `Server Side Document Generation`.

This Integration Procedure invokes the generateDocument method of the DocumentServiceGateway Apex class. This method generates a .docx, .pptx, or .pdf document depending on the specified input parameters.

The input that's passed to the method includes these parameters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28529e75">
              <p style="margin-bottom:0;">Input Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28529e80">
              <p style="margin-bottom:0;">Passed In</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28529e85">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e75 ">
              <p style="margin-bottom:0;">objectId</p>
            </td>
            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e80 ">
              <p style="margin-bottom:0;">input</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e85 ">
              <p style="margin-bottom:0;">ID of an object such as a Contract, Order, or Quote.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e75 ">
              <p style="margin-bottom:0;">templateId</p>
            </td>
            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e80 ">
              <p style="margin-bottom:0;">input</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e85 ">
              <p style="margin-bottom:0;">Document Template ID.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e75 ">
              <p style="margin-bottom:0;">contextId</p>
            </td>
            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e80 ">
              <p style="margin-bottom:0;">input</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e85 ">
              <p style="margin-bottom:0;">ID of an object such as a Contract, Order, or Quote.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e75 ">
              <p style="margin-bottom:0;">title</p>
            </td>
            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e80 ">
              <p style="margin-bottom:0;">options</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e85 ">
              <p style="margin-bottom:0;">Optional title for the generated document.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e75 ">
              <p style="margin-bottom:0;">outputFileFormat</p>
            </td>
            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e80 ">
              <p style="margin-bottom:0;">options</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e85 ">
              <p style="margin-bottom:0;">Output file format: either <code>all</code>,
                <code>docx/pptx</code>, or <code>pdf</code>.
              </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e75 ">
              <p style="margin-bottom:0;">keepIntermediate</p>
            </td>
            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e80 ">
              <p style="margin-bottom:0;">options</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e85 ">
              <p style="margin-bottom:0;">Indicates whether to keep the intermediate .docx or .pptx file
                when generating a .pdf output: either <code>true</code> or
                <code>false</code>.
              </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e75 ">
              <p style="margin-bottom:0;">returnAsPdf</p>
            </td>
            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e80 ">
              <p style="margin-bottom:0;">options</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e85 ">
              <p style="margin-bottom:0;">Indicates whether to generate a .pdf output: either
                <code>true</code> or <code>false</code>.
              </p>
            </td>
          </tr>
        </tbody>
      </table>

The output that's passed back to the DocumentServiceGateway\_DocGeneration Integration Procedure includes these parameters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28529e235">
              <p style="margin-bottom:0;">Output Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28529e240">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e235 ">
              <p style="margin-bottom:0;">docContentVersionId</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e240 ">
              <p style="margin-bottom:0;">ID of the generated document in .docx or .pptx format.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e235 ">
              <p style="margin-bottom:0;">pdfContentVersionId</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e240 ">
              <p style="margin-bottom:0;">ID of the generated document in .pdf format.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e235 ">
              <p style="margin-bottom:0;">isSuccessfulTransaction</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e240 ">
              <p style="margin-bottom:0;">Indicates whether the Document Generation Process completed
                successfully: either <code>true</code> or
                <code>false</code>.
              </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e235 ">
              <p style="margin-bottom:0;">errorMessage</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e240 ">
              <p style="margin-bottom:0;">Error message if the Document Generation Process didn't complete
                successfully.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e235 ">
              <p style="margin-bottom:0;">jobId</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e240 ">
              <p style="margin-bottom:0;">ID of the completed Document Generation Process</p>
            </td>
          </tr>
        </tbody>
      </table>

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

example

DocGeneration Integration Procedure

This image shows the Input Parameters that are passed to the method and the Output Parameters that are passed back to the DocumentServiceGateway\_DocGeneration Integration Procedure.

![This image shows the Input Parameters that are passed to the method and the Output Parameters that are passed back to the DocumentServiceGateway\_DocGeneration Integration Procedure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_server_side_ip_docgeneration.png)

## DocumentServiceGateway\_DocGenerationWithTokenData Integration Procedure

The docGenerationSample/singleDocxServersideLwc Omniscript calls the DocumentServiceGateway\_DocGenerationWithTokenData Integration Procedure if its Service Function setting is `Server Side Document Generation w/ Token Data`.

This Integration Procedure invokes the generateDocumentWithTokenData method of the DocumentServiceGateway Apex class. This method generates either a .docx, .pptx, or .pdf document depending on the specified input parameters and token data.

The input that's passed to the method includes these parameters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28529e352">
              <p style="margin-bottom:0;">Input Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28529e357">
              <p style="margin-bottom:0;">Passed In</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28529e362">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e352 ">
              <p style="margin-bottom:0;">objectId</p>
            </td>
            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e357 ">
              <p style="margin-bottom:0;">input</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e362 ">
              <p style="margin-bottom:0;">ID of an object such as a Contract, Order, or Quote.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e352 ">
              <p style="margin-bottom:0;">templateId</p>
            </td>
            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e357 ">
              <p style="margin-bottom:0;">input</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e362 ">
              <p style="margin-bottom:0;">Document Template ID.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e352 ">
              <p style="margin-bottom:0;">tokenDataMap</p>
            </td>
            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e357 ">
              <p style="margin-bottom:0;">input</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e362 ">
              <p style="margin-bottom:0;">Sample data to use instead of data from the template's
                Omnistudio Data Mapper.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e352 ">
              <p style="margin-bottom:0;">title</p>
            </td>
            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e357 ">
              <p style="margin-bottom:0;">options</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e362 ">
              <p style="margin-bottom:0;">Optional title for the generated document.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e352 ">
              <p style="margin-bottom:0;">returnAsPdf</p>
            </td>
            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e357 ">
              <p style="margin-bottom:0;">options</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e362 ">
              <p style="margin-bottom:0;">Indicates whether to generate .pdf output: either
                <code>true</code> or <code>false</code>.
              </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e352 ">
              <p style="margin-bottom:0;">keepIntermediate</p>
            </td>
            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e357 ">
              <p style="margin-bottom:0;">options</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e362 ">
              <p style="margin-bottom:0;">Indicates whether to keep the intermediate .docx or .pptx file
                when generating a .pdf output: either <code>true</code> or
                <code>false</code>.
              </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e352 ">
              <p style="margin-bottom:0;">outputFileFormat</p>
            </td>
            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e357 ">
              <p style="margin-bottom:0;">options</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e362 ">
              <p style="margin-bottom:0;">Output file format: either <code>all</code>,
                <code>docx/pptx</code>, or <code>pdf</code>.
              </p>
            </td>
          </tr>
        </tbody>
      </table>

The output that's passed back to the DocumentServiceGateway\_DocGenerationWithTokenData Integration Procedure includes these parameters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28529e512">
              <p style="margin-bottom:0;">Output Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28529e517">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e512 ">
              <p style="margin-bottom:0;">docContentVersionId</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e517 ">
              <p style="margin-bottom:0;">ID of the generated document in .docx or .pptx format.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e512 ">
              <p style="margin-bottom:0;">pdfContentVersionId</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e517 ">
              <p style="margin-bottom:0;">ID of the generated document in .pdf format.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e512 ">
              <p style="margin-bottom:0;">isSuccessfulTransaction</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e517 ">
              <p style="margin-bottom:0;">Indicates whether the Document Generation Process completed
                successfully: either <code>true</code> or
                <code>false</code>.
              </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e512 ">
              <p style="margin-bottom:0;">errorMessage</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e517 ">
              <p style="margin-bottom:0;">Error message if the Document Generation Process didn't complete
                successfully.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e512 ">
              <p style="margin-bottom:0;">jobId</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e517 ">
              <p style="margin-bottom:0;">ID of the completed Document Generation Process.</p>
            </td>
          </tr>
        </tbody>
      </table>

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

example

DocGenerationWithTokenData Integration Procedure

This image shows the Input Parameters that are passed to the method and the Output Parameters that are passed back to the DocumentServiceGateway\_DocGenerationWithTokenData Integration Procedure.

![This image shows the Input Parameters that are passed to the method and the Output Parameters that are passed back to the DocumentServiceGateway\_DocGenerationWithTokenData Integration Procedure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_server_side_ip_docgenerationwithtokendata.png)

## DocumentServiceGateway\_DocGenerationPDF Integration Procedure

The docGenerationSample/singleDocxServersideLwc Omniscript calls the DocumentServiceGateway\_DocGenerationPDF Integration Procedure if its Service Function setting is `Server Side PDF Generation`.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28529e629">
              <p style="margin-bottom:0;">Input Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28529e634">
              <p style="margin-bottom:0;">Passed In</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28529e639">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e629 ">
              <p style="margin-bottom:0;">objectId</p>
            </td>
            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e634 ">
              <p style="margin-bottom:0;">input</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e639 ">
              <p style="margin-bottom:0;">ID of an object such as a Contract, Order, or Quote.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e629 ">
              <p style="margin-bottom:0;">contentVersionId</p>
            </td>
            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e634 ">
              <p style="margin-bottom:0;">input</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e639 ">
              <p style="margin-bottom:0;">ID of the generated document to convert to .pdf.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Input Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e629 ">
              <p style="margin-bottom:0;">title</p>
            </td>
            <td data-label="Passed In" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e634 ">
              <p style="margin-bottom:0;">options</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e639 ">
              <p style="margin-bottom:0;">Optional title for the generated document.</p>
            </td>
          </tr>
        </tbody>
      </table>

The output that's passed back to the DocumentServiceGateway\_DocGenerationPDF Integration Procedure includes these parameters.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28529e704">
              <p style="margin-bottom:0;">Output Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28529e709">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e704 ">
              <p style="margin-bottom:0;">pdfContentVersionId</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e709 ">
              <p style="margin-bottom:0;">ID of the generated document in .pdf format.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e704 ">
              <p style="margin-bottom:0;">jobId</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e709 ">
              <p style="margin-bottom:0;">ID of the completed Document Generation Process.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e704 ">
              <p style="margin-bottom:0;">title</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e709 ">
              <p style="margin-bottom:0;">Title of the generated document.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e704 ">
              <p style="margin-bottom:0;">success</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e709 ">
              <p style="margin-bottom:0;">Indicates whether the Document Generation Process completed
                successfully: either <code>true</code> or
                <code>false</code>.
              </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e704 ">
              <p style="margin-bottom:0;">error</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e709 ">
              <p style="margin-bottom:0;">Error message if the Document Generation Process didn't complete
                successfully.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Output Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e704 ">
              <p style="margin-bottom:0;">errorCode</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d28529e709 ">
              <p style="margin-bottom:0;">Error status code if the Document Generation Process didn't
                complete successfully. For example, INVOKE-200, and
                INVOKE-500.</p>
            </td>
          </tr>
        </tbody>
      </table>

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

example

DocGenerationPDF Integration Procedure

This image shows the Input Parameters that are passed to the method and the Output Parameters that are passed back to the DocumentServiceGateway\_DocGenerationPDF Integration Procedure.

![This image shows the Input Parameters that are passed to the method and the Output Parameters that are passed back to the DocumentServiceGateway\_DocGenerationPDF Integration Procedure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/clm234_server_side_ip_docgenerationpdf.png)