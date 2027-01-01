---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 262a568a76a727e12516cd4ab62513b37c34c645637f3280b2adda6a565cd6ee
title: Document Generation with Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_document_generation_with_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_generation_with_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1a346ac5bf51935ccfb159c0c05e0740bb00f0ddb1c65293402ca4db62ba25f
description: Customize the Single Doc Core - DOCX Serverside (LWC) Omniscript within the docGenerationSample/CoreSingleDocxLWC type to generate documents from Microsoft Word DOCX or PowerPoint PPTX templates. Use Lightning Web Components (LWC) within the Omniscript to streamline the creation and management of contract documents. You can use this Omniscript only with server-side document generation feature.
products:
  - Salesforce Document Generation
release: "264"
---
# Document Generation with Omniscript

Customize the Single Doc Core - DOCX Serverside (LWC) Omniscript within the docGenerationSample/CoreSingleDocxLWC type to generate documents from Microsoft Word DOCX or PowerPoint PPTX templates. Use Lightning Web Components (LWC) within the Omniscript to streamline the creation and management of contract documents. You can use this Omniscript only with server-side document generation feature.

- **[Customize Single Doc Core - DOCX Serverside (LWC) Omniscript](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_generation_with_omniscript.htm&release=264.0.0&type=5)**  
    The Single Doc Core - DOCX Serverside (LWC) Version 1 Omniscript is a pre-configured sample Omniscript designed to generate documents by using Lightning Web Components (LWC). It fetches document templates, generates documents from the selected templates, and previews the generated documents.
- **[osGenerateAndPreviewDocument Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_generation_with_omniscript.htm&release=264.0.0&type=5)**  
    The osGenerateAndPreviewDocument Lightning Web Component (LWC) generates and attaches Microsoft Word, PowerPoint, and PDF documents to a Salesforce object. This component automates document generation and preview processes.
- **[osListTemplates Lightning Web Component](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_generation_with_omniscript.htm&release=264.0.0&type=5)**  
    Use the osListTemplates Lightning Web Component (LWC) to search for and select a document template from a list. This component includes a search input, validation messages, and a data table with infinite scroll.
- **[Use an Omniscript to Generate Documents](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_generation_with_omniscript.htm&release=264.0.0&type=5)**  
    When you configure an Omniscript to generate documents, follow these steps.
- **[Single Doc Core - DOCX Serverside (LWC) Omniscript Steps and Properties](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_document_generation_with_omniscript.htm&release=264.0.0&type=5)**  
    The Single Doc Core - DOCX Serverside (LWC) Omniscript consists of steps that run sequentially when the Omniscript is invoked. Each step has properties that determine the action that the step performs.

## Customize Single Doc Core - DOCX Serverside (LWC) Omniscript

The Single Doc Core - DOCX Serverside (LWC) Version 1 Omniscript is a pre-configured sample Omniscript designed to generate documents by using Lightning Web Components (LWC). It fetches document templates, generates documents from the selected templates, and previews the generated documents.

To modify the Omniscript, you must create a new version of the Omniscript, because you can't edit or delete the original Omniscript (Version 1). If necessary, you can then create a new version. Customize the SelectTemplate and GenerateDocument Lightning Web Components to enhance document generation functionality. The osGenerateAndPreviewDocument and osListTemplates Lightning Web Components are available in the Omniscript by default.

You can use the osGenerateAndPreviewDocument Lightning Web Component to generate and attach Microsoft Word, PowerPoint, or PDF documents to the specified record detail page. Customize this component to tailor the document generation process to meet specific requirements.

Similarly, you can use the osListTemplates Lightning Web Component to search for and select from a document template from a list. By customizing this component, you can improve the template selection process.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9374e151">USER PERMISSIONS NEEDED</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9374e154">&nbsp;</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e151 ">To access Omniscript:</td>

                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e154 ">
                  <p style="margin-bottom:0;">DocGen Designer or DocGen User (Internal Users), DocGen Runtime
                    Community User (External User), Omnistudio Admin or Omnistudio
                    User</p>
                </td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select Omniscripts.
2. Expand docGenerationSample/CoreSingleDocxLWC and click **Single Doc Core - DOCX Serverside(LWC) (Version 1)**.
3. To customize the Omniscript, click **New Version**.
4. Click **SelectTemplate**, and then click **ListTemplates**.
    
    ![Click SelectTemplate](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/sf_docgen_selecttemplate.png)
5. Update the required settings in the Properties panel.
6. Click **GenerateDocument**, and then click **GenerateAndPreviewDocument**.
    
    ![Click GenerateDocument](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/sf_docgen_generatedocument.png)
7. Update the required settings in the Properties panel.
8. Click **Email Word/Powerpoint** and update the Email Address List fields.
    
    When a user clicks Email Word/Powerpoint while generating a document, the generated Word or PowerPoint document is sent to the configured email address.
9. Click **Email PDF** and update the Email Address List fields.
    
    When a user clicks Email PDF while generating a document, the generated PDF is sent to the configured email address.
10. To run the Omniscript, click **Preview**.
11. Click **Activate Version**.

## osGenerateAndPreviewDocument Lightning Web Component

The osGenerateAndPreviewDocument Lightning Web Component (LWC) generates and attaches Microsoft Word, PowerPoint, and PDF documents to a Salesforce object. This component automates document generation and preview processes.

The osGenerateAndPreviewDocument LWC creates a Document Generation Process object based on the provided input. It listens to the Platform event DocGenProcStsChgEvent to determine when the document is generated. Once the document is generated, it renders a Document Previewer for your review.

Polling comes into picture only during the preview page stage run time of Omniscript: osViewDocumentPolling.

The osGenerateAndPreviewDocument.js file includes the following input parameters:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9374e290">Property Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9374e292">Required or Optional</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9374e294">Description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9374e296">Available Values</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9374e298">Default Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e290 ">context-id</td>
                <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e292 ">Required</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e294 ">SObjectId, such as QuoteId, OpportunityId, OrderId, or ContractID.</td>
                <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e296 ">N/A</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e298 ">N/A</td>
              </tr>
              <tr class="">
                <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e290 ">document-title</td>
                <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e292 ">Required</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e294 ">Title of the Document.</td>
                <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e296 ">N/A</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e298 ">N/A</td>
              </tr>
              <tr class="">
                <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e290 ">template-id</td>
                <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e292 ">Required</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e294 ">ID of the selected template.</td>
                <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e296 ">N/A</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e298 ">N/A</td>
              </tr>
              <tr class="">
                <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e290 ">service-function</td>
                <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e292 ">Required</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e294 ">Function to use to generate a document.</td>
                <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e296 ">
                  <ul>
                    <li>
                      <p>generatedocument</p>
                    </li>
                    <li>
                      <p>generatepdf</p>
                    </li>
                    <li>
                      <p>generatedocumentwithtokendata</p>
                    </li>
                  </ul>
                </td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e298 ">generatedocument</td>
              </tr>
              <tr class="">
                <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e290 ">font-source</td>
                <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e292 ">Optional</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e294 ">Font in the document.</td>
                <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e296 ">
                  <ul>
                    <li>
                      <p>Document Font</p>
                    </li>
                    <li>
                      <p>Rich Text Editor Font</p>
                    </li>
                  </ul>
                </td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e298 ">Document Font</td>
              </tr>
              <tr class="">
                <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e290 ">attach-document</td>
                <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e292 ">Required</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e294 ">Type of document to be generated and attached.</td>
                <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e296 ">
                  <ul>
                    <li>
                      <p>all</p>
                    </li>
                    <li>
                      <p>docx/pptx</p>
                    </li>
                    <li>
                      <p>pdf</p>
                    </li>
                  </ul>
                </td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e298 ">all</td>
              </tr>
              <tr class="">
                <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e290 ">content-version-id</td>
                <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e292 ">Optional</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e294 ">Content Version Id of the .docx, which is converted to PDF. Applicable for only service-function <code>generatepdf</code>.</td>
                <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e296 ">N/A</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e298 ">N/A</td>
              </tr>
              <tr class="">
                <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e290 ">token-data-map</td>
                <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e292 ">Optional</td>
                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e294 ">Token data to be used in the document generation. Applicable for only service-function <code>generatedocumentwithtokendata</code>.</td>
                <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e296 ">N/A</td>
                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e298 ">N/A</td>
              </tr>
              <tr class="">
                <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e290 ">timeout-before-content-retrieval</td>

                <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e292 ">&nbsp;</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e294 ">Sets the timeout duration for document preview. If a document is
                  generated but the preview doesn’t load, you can set a value between
                  0 and 30000 (in milliseconds). A higher value increases the
                  likelihood of the preview loading successfully.</td>

                <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e296 ">0 to 30000 (in MilliSeconds)</td>

                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e298 ">N/A</td>

              </tr>
              <tr class="">
                <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e290 ">retry-timeout</td>

                <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e292 ">Optional</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e294 ">
                  <p>Wait time before the timeout/retry option appears, in
                    milliseconds.</p>
                  <p style="margin-bottom:0;">If this Omniscript is on a Lightning record page, add the
                    Omniscript to the record page again after you activate the new
                    version. Otherwise the record page continues to use the previous
                    version and doesn’t show the timeout and retry updates.</p>
                </td>

                <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e296 ">15000–180000 (ms)</td>

                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e298 ">Default limit (3 minutes / 180000) if unset</td>

              </tr>
              <tr class="">
                <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e290 ">show-delete-icon</td>

                <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e292 ">Optional</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e294 ">
                  <p>Controls the visibility of the delete icon in the document preview after document generation.</p>
                  <ul>
                    <li>
                      <p>If true, the delete icon appears in the document preview.</p>
                    </li>
                    <li>
                      <p>If false, the delete icon does not appear in the document preview.</p>
                    </li>
                  </ul>
                </td>

                <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e296 ">true, false</td>

                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e298 ">true</td>

              </tr>
              <tr class="">
                <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e290 ">show-download-guidance</td>

                <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e292 ">Optional</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e294 ">
                  <p>Controls whether download guidance messaging appears in the document preview after document generation.</p>
                  <ul>
                    <li>
                      <p>If true, the message appears: "For a seamless preview experience, use the Download button instead of the download icon to open your file."</p>
                    </li>
                    <li>
                      <p>If false, the message does not appear.</p>
                    </li>
                  </ul>
                </td>

                <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e296 ">true, false</td>

                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e298 ">true</td>

              </tr>
              <tr class="">
                <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e290 ">is-toc-update-required</td>

                <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e292 ">Optional</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e294 ">
                  <p>Automatically synchronize heading titles and page numbers in generated DOCX and PDF files.</p>
                  <p style="margin-bottom:0;">Use a dynamic Table of Contents (ToC) to maintain the navigation structure in documents where
                    pagination changes based on data injection, conditional clauses,
                    or variable text. See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_toc_for_docgen_0.htm&amp;type=5&amp;language=en_US" target="_blank">Generate a Table of Contents
                      Dynamically</a>.</p>
                </td>

                <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e296 ">true, false</td>

                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e298 ">true</td>

              </tr>
            </tbody>
          </table>

To use the osGenerateAndPreviewDocument LWC within any Omniscript, prefix the component name with the `runtime_industries_docgen namespace`. For example, use `runtime_industries_docgen__osGenerateAndPreviewDocument`. To generate and attach documents directly to the parent object, include the component as a custom LWC element in your Omniscript.

## osListTemplates Lightning Web Component

Use the osListTemplates Lightning Web Component (LWC) to search for and select a document template from a list. This component includes a search input, validation messages, and a data table with infinite scroll.

The osListTemplates LWC performs these functions:

- Takes the document template type as input and lists all the active document templates of the selected type.
- Searches for document templates of the selected type.
- Checks if a template is selected before proceeding to the next step.
- Updates the Omniscript data JSON based on the selected template.

The osListTemplates.js file includes these input parameters:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9374e619">



















                  Property Name</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9374e622">Required or Optional</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9374e625">Description</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9374e628">Available Values</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9374e631">Default Value</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e619 ">








                  template-type</td>

                <td data-label="Required or Optional" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e622 ">Required</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e625 ">

                  Filters and shows templates that match the specified document type.</td>

                <td data-label="Available Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e628 ">
                  <ul>
                    <li>
                      <p>MicrosoftWord</p>
                    </li>

                    <li>
                      <p>MicrosoftPowerpoint</p>
                    </li>

                  </ul>
                </td>

                <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e631 ">N/A</td>

              </tr>
            </tbody>
          </table>

## Use an Omniscript to Generate Documents

When you configure an Omniscript to generate documents, follow these steps.

1. Open a contract record page.
2. Enter a record ID and select a template type.
    
    ![Specify Record ID & Template Type](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/sf_docgen_specify_record_id.png)
3. Click **Next**.
4. Either search for a template and select it, or select a template from the list of templates and click **Next**.
    
    ![Select a Template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/sf_docgen_select_a_template.png)
5. Set document generation options and click **Next**.
    
    ![Set Document Generation Options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/sf_docgen_set_document_generation_options.png)
6. To download the generated document, click **Download** and select either **PDF** or **DOCX**.
    
    ![Generate Document](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/sf_docgen_generate_document.png)
7. To email the generated document to an email address that your admin has configured in the Omniscript, click **Email Word/Powerpoint** or **Email PDF**.

## Single Doc Core - DOCX Serverside (LWC) Omniscript Steps and Properties

The Single Doc Core - DOCX Serverside (LWC) Omniscript consists of steps that run sequentially when the Omniscript is invoked. Each step has properties that determine the action that the step performs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:25%">
              <col style="width:75%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9374e787"> Omniscript Step</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9374e789">Properties</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Omniscript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e787 "> Script Configuration</td>
                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e789 ">
                  <p><code>Type</code> — docGenerationSample</p>
                  <p style="margin-bottom:0;"><code>SubType</code> — CoreSingleDocxLWC</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Omniscript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e787 ">EnterRecord</td>
                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e789 ">
                  <p><code>RecordId</code> — The Salesforce Object ID, which is assigned to the
                    contextID later in the SetValues step.</p>
                  <p style="margin-bottom:0;"><code>TemplateType</code> — Either Microsoft Word DOCX Template or Microsoft
                    PowerPoint.PPTX Template.</p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Omniscript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e787 ">SelectTemplate</td>
                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e789 ">Shows the document templates in the <code>osListTemplates</code> Lightning Web
                  Component.</td>
              </tr>
              <tr class="">
                <td data-label="Omniscript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e787 ">GenerationOptions</td>
                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e789 ">
                  <p><code>ServiceFunction</code> — The type of document generation: Server Side
                    Document Generation (default), Server Side Document Generation
                    w/ Token Data (see the next step), Server Side PDF Generation,
                    or None.</p>
                  <p><code>OutputFileFormat</code> — The document type of the
                    output: Word/PPT &amp; PDF (default), Word/PPT, PDF, or
                    None.</p>
                  <p><code>DocumentTitle</code> — An optional title for the generated
                    document. Applies if ServiceFunction is set to Server Side
                    Document Generation or Server Side Document Generation w/ Token
                    Data.</p>
                  <p><code>DocumentContentVersionId</code> — The ID of a previously
                    generated DOCX or PPTX document to be converted to PDF. Applies
                    if ServiceFunction is set to Server Side PDF
                    Generation.</p>
                  <p>To list previously generated DOCX and PPTX
                    documents, use the Developer Console to run a query like
                    this:</p>
                  <p style="margin-bottom:0;"><code>SELECT Id, Title FROM
                                ContentVersion</code></p>
                </td>
              </tr>
              <tr class="">
                <td data-label="Omniscript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e787 ">SetGenerationServiceInputParams</td>
                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e789 ">If the <code>ServiceFunction</code> in the previous step is set to Server Side Document
                  Generation w/ Token Data, the <code>tokenDataMap</code> is used
                  instead of the Data Mapper associated with the template. Use this
                  key to test document generation with sample data. Set the
                  <strong>isTocUpdateRequired</strong> flag to true to trigger the automated
                  update of the <a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_toc_for_docgen_0.htm&amp;language=en_US" target="_blank">dynamic table of contents</a>
                  in the output file.
                </td>
              </tr>
              <tr class="">
                <td data-label="Omniscript Step" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e787 ">GenerateDocument</td>
                <td data-label="Properties" class="slds-cell-wrap" style="vertical-align:top;" headers="d9374e789 "> This component uses the <code>osGenerateAndPreviewDocument</code> LWC to
                  generate and preview documents with values collected from earlier
                  steps.</td>
              </tr>
            </tbody>
          </table>