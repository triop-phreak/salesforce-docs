---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7496536ba4d3aa6cf735ecdcc7a78d3020201d98f12967931f0efa502154fc46
title: Using the docGenerationSample/singleDocxServersideLwc Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_using_the_docgenerationsample_singledocxserversidelwc_omniscript_387916.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singledocxserversidelwc_omniscript_387916.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b538b55afafd6a4823a47e255803a03b55241e5635869488ea2c3dbdcd7e670
description: This Omniscript generates documents from your Microsoft Word DOCX or Microsoft PowerPoint PPTX templates using server-side generation. You enter the Object ID, pick a template, select different options for generating, and the Omniscript generates the document. There’s no preview. The resulting document is attached to the object for which it's generated.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Using the docGenerationSample/singleDocxServersideLwc Omniscript

This Omniscript generates documents from your Microsoft Word DOCX or Microsoft PowerPoint PPTX templates using server-side generation. You enter the Object ID, pick a template, select different options for generating, and the Omniscript generates the document. There’s no preview. The resulting document is attached to the object for which it's generated.

For this Omniscript to work, the IsServerSideDocGenEnabled custom setting must be set to `true`. For steps to configure these custom settings, see Configuring Contract Management Custom Settings.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

This feature is available for Summer '21 and higher users only.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

Server-Side document generation is only supported in customer orgs and it isn't enabled by default. To enable this feature, see Enable Server-Side Document Generation Setting for the Salesforce Industries Package.

## Omniscript Steps

From the user's perspective, the docGenerationSample/singleDocxServersideLwc Omniscript has four pages. The first three pages ask the user for the information required to generate the document. The fourth page gives the user an error message if document generation failed or a JobId if it completed.

- Enter Object Id Page
    
    Select the ObjectId and Template Type. Both these fields are required.
    
    **ObjectId** — ID of the Salesforce Object from which data for the document is retrieved
    
    **Template Type** — `Microsoft Word .DOCX Template` or `Microsoft PowerPoint .PPTX Template`
- Pick a Template Page
    
    Select a document template. This template determines the structure and appearance of the generated document.
- Generation Options Page
    
    Optional: Select the file formats and other options. Each option is set to its default unless you change it. See the Omniscript Structure table for further details.
    
    You can select the `-- Clear --` value if you'd prefer not to use an option at all, but doing so could change the behavior of the Omniscript.
- Response Page
    
    After you generate the document, you can retrieve information about the Document Generation Process using the **JobId** in the response message.
    
    To retrieve the generated document, go to the record page for the Object Id you entered, select the **Related** tab, and look under **Notes & Attachments**.
- The JobId and the Document Generation Process Record Page
    
    If the Omniscript completed with a JobId but no document was generated, you can use the JobId to view the Document Generation Process record page and troubleshoot the problem.
    
    While logged into your org, enter a URL in this format:
    
    `https://org-hostname/JobId`
    
    For example, if the hostname of your org is `acme.lightning.force.com` and the JobId is `0nnR000000000VnIAI`, the URL is:
    
    `https://acme.lightning.force.com/0nnR000000000VnIAI` 
    
    This URL takes you to the Document Generation Process record page, which lists information that can be helpful for troubleshooting. Here’s an example Document Generation Process record page:

## Omniscript Structure

The Omniscript consists of steps, which run sequentially when the Omniscript is invoked. Each step has properties that determine the action the step performs. If you want to change the steps, Salesforce recommends that you either create a new version or clone a copy of this Omniscript.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93554e169">
              <p style="margin-bottom:0;">Omniscript Step</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d93554e174">
              <p style="margin-bottom:0;">Properties</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Omniscript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e169 ">
              <p style="margin-bottom:0;">Script Configuration</p>
            </td>
            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e174 ">
              <p> <strong class="uicontrol">Type</strong> — <code>docGenerationSample</code>
              </p>
              <p style="margin-bottom:0;"> <strong class="uicontrol">SubType</strong> — <code>singleDocxServersideLwc</code>
              </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Omniscript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e169 ">
              <p style="margin-bottom:0;">EnterObject</p>
            </td>
            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e174 ">
              <p> <strong class="uicontrol">ObjectId</strong> — The Salesforce Object ID, which is assigned to the contextID later in the <strong class="uicontrol">SetValues</strong> step.</p>
              <p style="margin-bottom:0;"> <strong class="uicontrol">TemplateType</strong> — Either <code>Microsoft Word .DOCX Template</code> or <code>Microsoft PowerPoint .PPTX Template</code>.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Omniscript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e169 ">
              <p style="margin-bottom:0;">GetDocumentTemplates</p>
            </td>
            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e174 ">
              <p style="margin-bottom:0;">Invokes the <code>ExtractDocumentTemplateByTemplateType</code> Data Mapper, which retrieves all active DOCX or PPTX document templates.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Omniscript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e169 ">
              <p style="margin-bottom:0;">PickTemplate</p>
            </td>
            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e174 ">
              <p style="margin-bottom:0;">Displays the document templates in the <code>clmSelectableItems</code> Lightning Web Component.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Omniscript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e169 ">
              <p style="margin-bottom:0;">GenerationOptions</p>
            </td>
            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e174 ">
              <p> <strong class="uicontrol">ServiceFunction</strong> — The type of document generation: <code>Server Side Document Generation</code> (default), <code>Server Side Document Generation w/ Token Data</code> (see the next step), <code>Server Side PDF Generation</code>, or <code>None</code>.</p>
              <p id="v_contracts_t_using_the_docgenerationsample_singledocxserversidelwc_omniscript_387916__uuid-ba91db56-21b0-d25e-13a1-7d23a34c1440_para-idm261622058165009"><a name="v_contracts_t_using_the_docgenerationsample_singledocxserversidelwc_omniscript_387916__uuid-ba91db56-21b0-d25e-13a1-7d23a34c1440_para-idm261622058165009"><!-- --></a> <strong class="uicontrol">OutputFileFormat</strong> — The document type of the output: <code>Word/PPT &amp; PDF</code> (default), <code>Word/PPT</code>, <code>PDF</code>, or <code>None</code>.</p>
              <p> <strong class="uicontrol">DocumentTitle</strong> — An optional title for the generated document. Applies if <strong class="uicontrol">ServiceFunction</strong> is set to <code>Server Side Document Generation</code> or <code>Server Side Document Generation w/ Token Data</code>.</p>
              <p> <strong class="uicontrol">DocumentContentVersionId</strong> The ID of a previously generated DOCX or PPTX document to be converted to PDF. Applies if <strong class="uicontrol">ServiceFunction</strong> is set to <code>Server Side PDF Generation</code>.</p>
              <p>To list previously generated DOCX and PPTX documents, use the Developer Console to run a query like this:</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">SELECT Id, Title FROM ContentVersion</code></pre>
            </td>
          </tr>
          <tr class="">
            <td data-label="Omniscript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e169 ">
              <p style="margin-bottom:0;">SetGenerationServiceInputParams</p>
            </td>
            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e174 ">
              <p>Sets key-value pairs to be passed to one of the subsequent document generation steps. Keys are <code>selectedTemplate</code>, <code>templateType</code>, <code>documentTitle</code>, <code>docxContentVersionId</code>, <code>templateId</code>, <code>objectId</code>, <code>outputFileFormat</code>, <code>tokenDataMap</code>, <code>attachFileFormat</code>, <code>downloadFileFormat</code>, and <code>contextId</code>.</p>
              <p style="margin-bottom:0;">If the <strong class="uicontrol">ServiceFunction</strong> in the previous step is set to <code>Server Side Document Generation w/ Token Data</code>, the <code>tokenDataMap</code> is used instead of the Data Mapper associated with the template. This key lets you test document generation with sample data.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Omniscript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e169 ">
              <p style="margin-bottom:0;">ServerSideDocGeneration</p>
            </td>
            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e174 ">
              <p style="margin-bottom:0;">Performs document generation if <strong class="uicontrol">ServiceFunction</strong> is set to <code>Server Side Document Generation</code>. Invokes the DocumentServiceGateway_DocGeneration Integration Procedure, which invokes the DocumentServiceGateway Apex class.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Omniscript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e169 ">
              <p style="margin-bottom:0;">ServerSideDocGenerationWithTokenData</p>
            </td>
            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e174 ">
              <p style="margin-bottom:0;">Performs document generation if <strong class="uicontrol">ServiceFunction</strong> is set to <code>Server Side Document Generation&nbsp;w/ Token Data</code>. Invokes the DocumentServiceGateway_DocGenerationWithTokenData Integration Procedure, which invokes the DocumentServiceGateway Apex class.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Omniscript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e169 ">
              <p style="margin-bottom:0;">ServerSidePdfGeneration</p>
            </td>
            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e174 ">
              <p style="margin-bottom:0;">Performs document generation if <strong class="uicontrol">ServiceFunction</strong> is set to <code>Server Side PDF Generation</code>. Invokes the DocumentServiceGateway_DocGenerationPDF Integration Procedure, which invokes the DocumentServiceGateway Apex class.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Omniscript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e169 ">
              <p style="margin-bottom:0;">ErrorHandling</p>
            </td>
            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e174 ">
              <p style="margin-bottom:0;">Displays an error message if document generation was unsuccessful.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Omniscript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e169 ">
              <p style="margin-bottom:0;">ResponseMessage</p>
            </td>
            <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d93554e174 ">
              <p style="margin-bottom:0;">Displays a <strong class="uicontrol">JobId</strong> if the document generation job completed successfully.</p>
            </td>
          </tr>
        </tbody>
      </table>

- **[Server-Side Document Generation Integration Procedures in CLM](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_server_side_document_generation_integration_procedures_in_clm_388112.htm&release=264.0.0&type=5)**  
    The docGenerationSample/singleDocxServersideLwc Omniscript calls one of three Integration Procedures depending on its Service Function setting. Each of these Integration Procedures calls a different method of the DocumentServiceGateway Apex class by using different parameters.
- **[Sample Apex Code for Server-Side Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_sample_apex_code_for_server_side_document_generation.htm&release=264.0.0&type=5)**  
    Here's a sample code for creating an Apex class that creates a DocumentGenerationProcess instance.