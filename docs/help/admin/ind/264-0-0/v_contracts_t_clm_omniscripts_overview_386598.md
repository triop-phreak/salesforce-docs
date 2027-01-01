---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5983ffe78834aec6f140336b9d64b7df8862a5b87af4797292773ee983880dd9
title: CLM Omniscripts Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_clm_omniscripts_overview_386598.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_clm_omniscripts_overview_386598.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e87e53f09c31acfd6f8a9ad5ec02d6131cf7392b5ba645155da92429f75624da
description: By using Vlocity Omniscripts, you can streamline your setup and workflow.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# CLM Omniscripts Overview

By using Vlocity Omniscripts, you can streamline your setup and workflow.

For details about setting up and using Omniscripts, see [Getting Started with Omniscript](https://help.salesforce.com/s/articleview?id=xcloud.os_getting_started_with_omniscript.htm&type=5).

The following CLM Omniscripts are samples included with your installation. If you want to customize them, cloning and renaming a copy is recommended.

Attention In Spring '25, Salesforce is retiring the Visualforce-based document generation Omniscripts included in the Install DocGenerationSample datapack from the Industries Communications, Media, Energy & Utilities (CME), and Insurance (INS) managed packages. Salesforce won’t support or upgrade the sample or cloned versions of the retired VF Omniscripts. You must transition to the Lightning Web Components-based Omniscripts, which are already available in the Install DocGenerationSampleLwc datapack of these managed packages. See [Visualforce-Based Document Generation Omniscripts Are Being Retired](https://help.salesforce.com/s/articleView?id=ind.v_contracts_vf_document_generation_omniscripts_are_being_retired.htm&release=264.0.0&type=5 "Starting Spring ’25, we’re retiring four Visualforce-based Document Generation Omniscripts from the Industries Communications, Media, Energy & Utilities, and Insurance managed packages. The affected Omniscripts are generic document generation, singleDocxVF, multiDocxVF, and singleWebVF. These Omniscripts and their clones are no longer supported by Salesforce and won’t receive any future updates. To continue using Omniscripts for document generation, transition to Lightning Web Component-based Omniscripts instead. Sample Lightning Web Component-based Omniscripts, such as singleDocxLwc, multiDocxLwc, and singleWebLwc, are already available in the Industries Communications, Media, Energy & Utilities, and Insurance managed packages. This change helps you take advantage of the latest features and functionalities from Salesforce, and create the documents that you need, when you need them.").

You can use these Omniscripts in CLM to generate documents from any object or any page, not just contracts.

Also, you can use Omniscripts as an internal user at your company or as a community user. However, guest users can only use the [docGenerationSample/singleDocxLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singledocxlwc_omniscript_387185.htm&release=264.0.0&type=5 "This Omniscript generates one document from your Microsoft Word DOCX document templates or your Microsoft PowerPoint PPTX document templates. You enter the Object ID, pick a template, select different options for generating, and CLM generates the document.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_important.png)

Important

To enable guest users to generate documents, you must complete setup tasks. For details, see [Setting Up Community Guest Users for Document Generation](https://help.salesforce.com/s/articleView?id=ind.v_contracts_setting_up_community_guest_users_for_document_generation.htm&release=264.0.0&type=5 "To enable community guest users for document generation, complete this series of setup tasks.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76031e68">
            <p style="margin-bottom:0;">CLM Omniscript</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76031e73">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76031e78">
            <p style="margin-bottom:0;">Document Templates</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76031e83">
            <p style="margin-bottom:0;">Release</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="CLM Omniscript" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e68 ">
            <p style="margin-bottom:0;"> <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_generic_document_generation_omniscript_386991.htm&amp;release=264.0.0&amp;type=5" title="This Omniscript generates documents from your Web document templates, Microsoft Word document templates, or your Microsoft PowerPoint document templates. In addition, this Omniscript can generate documents from more than one document template at a time. You enter the Object ID, pick a template, and CLM generates the document.">GenericDocument/Generation</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e73 ">
            <p>This Omniscript generates one document at a time. However, if you're using CME Spring '20 or INS Spring '20, this Omniscript can generate multiple documents from more than one document template at a time.</p>
            <p style="margin-bottom:0;">You enter the Object ID, pick a template, and CLM generates the document.</p>
          </td>
          <td data-label="Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e78 ">
            <ul>
              <li>
                <p>Web</p>
              </li>
              <li>
                <p>DOCX</p>
              </li>
              <li>
                <p>PPTX</p>
              </li>
            </ul>
          </td>
          <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e83 ">
            <ul>
              <li>
                <p>CME Winter '20 and earlier (for single documents)</p>
              </li>
              <li>
                <p>CME Spring '20 and later (for multiple documents)</p>
              </li>
              <li>
                <p>INS Spring '20 and later (for multiple documents)</p>
              </li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td data-label="CLM Omniscript" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e68 ">
            <p style="margin-bottom:0;"> <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singledocxvf_omniscript_387431.htm&amp;release=264.0.0&amp;type=5" title="This Omniscript generates documents from your Microsoft Word DOCX templates or your Microsoft PowerPoint PPTX templates. You enter the Object ID, pick a template, select different options for generating, and the Omniscript generates the document.">docGenerationSample/single-DocxVF</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e73 ">
            <p>This Omniscript generates one document at a time.</p>
            <p style="margin-bottom:0;">You enter the Object ID, pick a template, select different options for generating, and CLM generates the document.</p>
          </td>
          <td data-label="Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e78 ">
            <ul>
              <li>
                <p>DOCX</p>
              </li>
              <li>
                <p>PPTX</p>
              </li>
            </ul>
          </td>
          <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e83 ">
            <ul>
              <li>
                <p>CME Spring '20 and later</p>
              </li>
              <li>
                <p>INS Spring '20 and later</p>
              </li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td data-label="CLM Omniscript" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e68 ">
            <p style="margin-bottom:0;"> <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_multidocxvf_omniscript_387611.htm&amp;release=264.0.0&amp;type=5" title="This Omniscript generates documents from your Microsoft Word templates or your Microsoft PowerPoint templates. In addition, this Omniscript can generate documents from more than one document template at a time. You enter the Object ID, pick a template, select different options for generating, and CLM generates the document.">docGenerationSample/multi-DocxVF</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e73 ">
            <p>This Omniscript can generate one document or documents from more than one document template at a time.</p>
            <p style="margin-bottom:0;">You enter the Object ID, pick a template, select different options for generating, and CLM generates the document.</p>
          </td>
          <td data-label="Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e78 ">
            <ul>
              <li>
                <p>DOCX</p>
              </li>
              <li>
                <p>PPTX</p>
              </li>
            </ul>
          </td>
          <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e83 ">
            <ul>
              <li>
                <p>CME Spring '20 and later</p>
              </li>
              <li>
                <p>INS Spring '20 and later</p>
              </li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td data-label="CLM Omniscript" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e68 ">
            <p style="margin-bottom:0;"> <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singledocxlwc_omniscript_387185.htm&amp;release=264.0.0&amp;type=5" title="This Omniscript generates one document from your Microsoft Word DOCX document templates or your Microsoft PowerPoint PPTX document templates. You enter the Object ID, pick a template, select different options for generating, and CLM generates the document.">docGenerationSample/single-DocxLwc</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e73 ">
            <p>Using Lightning Web Components (LWCs), this Omniscript generates one document at a time.</p>
            <p style="margin-bottom:0;">You enter the Object ID, pick a template, select different options for generating, and CLM generates the document.</p>
          </td>
          <td data-label="Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e78 "><a name="v_contracts_t_clm_omniscripts_overview_386598__uuid-1c7c5c05-5c67-c21e-5109-4a9c69617ceb_itemizedlist-idm273178436032270"><!-- --></a>
            <ul id="v_contracts_t_clm_omniscripts_overview_386598__uuid-1c7c5c05-5c67-c21e-5109-4a9c69617ceb_itemizedlist-idm273178436032270">
              <li>
                <p>DOCX</p>
              </li>
              <li>
                <p>PPTX</p>
              </li>
            </ul>
          </td>
          <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e83 "><a name="v_contracts_t_clm_omniscripts_overview_386598__uuid-1c7c5c05-5c67-c21e-5109-4a9c69617ceb_itemizedlist-idm273178435529196"><!-- --></a>
            <ul id="v_contracts_t_clm_omniscripts_overview_386598__uuid-1c7c5c05-5c67-c21e-5109-4a9c69617ceb_itemizedlist-idm273178435529196">
              <li>
                <p>CME Spring '20 and later</p>
              </li>
              <li>
                <p>INS Spring '20 and later</p>
              </li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td data-label="CLM Omniscript" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e68 ">
            <p style="margin-bottom:0;"> <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_the_docgenerationsample_singledocxlwcguestuser_omniscript.htm&amp;release=264.0.0&amp;type=5" title="For guest users, this sample Omniscript generates one document from your Microsoft Word .docx document templates or your Microsoft PowerPoint .pptx document templates.">docGenerationSample/singleDocxLwcGuestUser</a> </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e73 ">
            <p style="margin-bottom:0;">Using Lightning Web Components (LWCs), this Omniscript generates one document at a time for guest users.</p>
          </td>
          <td data-label="Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e78 "><a name="v_contracts_t_clm_omniscripts_overview_386598__uuid-1c7c5c05-5c67-c21e-5109-4a9c69617ceb_itemizedlist-idm273196615932700"><!-- --></a>
            <ul id="v_contracts_t_clm_omniscripts_overview_386598__uuid-1c7c5c05-5c67-c21e-5109-4a9c69617ceb_itemizedlist-idm273196615932700">
              <li>
                <p>DOCX</p>
              </li>
              <li>
                <p>PPTX</p>
              </li>
            </ul>
          </td>
          <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e83 ">
            <ul>
              <li>
                <p>CME Spring '20 Minor and later</p>
              </li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td data-label="CLM Omniscript" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e68 ">
            <p style="margin-bottom:0;"> <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singlewebvf_omniscript_387811.htm&amp;release=264.0.0&amp;type=5" title="This Omniscript generates documents from your Web templates. You enter the Object ID, pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.">docGenerationSample/single-WebVF</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e73 ">
            <p>This Omniscript generates one document at a time.</p>
            <p style="margin-bottom:0;">You enter the Object ID, pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.</p>
          </td>
          <td data-label="Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e78 ">
            <ul>
              <li>
                <p>Web</p>
              </li>
            </ul>
          </td>
          <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e83 "><a name="v_contracts_t_clm_omniscripts_overview_386598__uuid-1c7c5c05-5c67-c21e-5109-4a9c69617ceb_itemizedlist-idm273178435539000"><!-- --></a>
            <ul id="v_contracts_t_clm_omniscripts_overview_386598__uuid-1c7c5c05-5c67-c21e-5109-4a9c69617ceb_itemizedlist-idm273178435539000">
              <li>
                <p>CME Spring '20 and later</p>
              </li>
              <li>
                <p>INS Spring '20 and later</p>
              </li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td data-label="CLM Omniscript" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e68 ">
            <p style="margin-bottom:0;"> <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singledocxserversidelwc_omniscript_387916.htm&amp;release=264.0.0&amp;type=5" title="This Omniscript generates documents from your Microsoft Word DOCX or Microsoft PowerPoint PPTX templates using server-side generation. You enter the Object ID, pick a template, select different options for generating, and the Omniscript generates the document. There’s no preview. The resulting document is attached to the object for which it's generated.">docGenerationSample/singleDocxServersideLwc</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e73 ">
            <p style="margin-bottom:0;">This Omniscript uses server-side document generation. You enter the Object ID, pick a template, select options, and the Omniscript generates the document and attaches it to the object.</p>
          </td>
          <td data-label="Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e78 "><a name="v_contracts_t_clm_omniscripts_overview_386598__uuid-1c7c5c05-5c67-c21e-5109-4a9c69617ceb_itemizedlist-idm263244121499090"><!-- --></a>
            <ul id="v_contracts_t_clm_omniscripts_overview_386598__uuid-1c7c5c05-5c67-c21e-5109-4a9c69617ceb_itemizedlist-idm263244121499090">
              <li>
                <p>DOCX</p>
              </li>
              <li>
                <p>PPTX</p>
              </li>
            </ul>
          </td>
          <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e83 ">
            <p style="margin-bottom:0;"> Summer '21 and later</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="CLM Omniscript" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e68 ">
            <p style="margin-bottom:0;"> <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_the_clm_asyncquotetocontract_omniscript.htm&amp;release=264.0.0&amp;type=5" title="This Omniscript creates contracts based on large quotes. Using the Object ID, you pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.">clm/asyncQuoteToContract </a> </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e73 ">
            <p style="margin-bottom:0;">This Omniscript creates contracts based on large quotes.</p>
          </td>
          <td data-label="Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e78 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>
          <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e83 ">
            <ul>
              <li>
                <p>CME Fall '20</p>
              </li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td data-label="CLM Omniscript" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e68 ">
            <p style="margin-bottom:0;"> <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_the_genericdocusign_sendesignature_omniscript.htm&amp;release=264.0.0&amp;type=5" title="The sendEsignature Omniscript sends one or more generic documents (not generated from contracts) to DocuSign for eSignatures. You can send documents generated from other objects, such as quote, order, or opportunity, or send documents from custom objects.">GenericDocuSign/sendEsignature</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e73 ">
            <p style="margin-bottom:0;">This Omniscript sends one or more generic documents (not generated from contracts) to DocuSign for eSignatures. You can send documents generated from other objects, such as quote, order, or opportunity, or send documents from custom objects.</p>
          </td>
          <td data-label="Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e78 ">
            <p style="margin-bottom:0;" id="v_contracts_t_clm_omniscripts_overview_386598__uuid-1c7c5c05-5c67-c21e-5109-4a9c69617ceb_para-idm273204535021150"><a name="v_contracts_t_clm_omniscripts_overview_386598__uuid-1c7c5c05-5c67-c21e-5109-4a9c69617ceb_para-idm273204535021150"><!-- --></a>N/A</p>
          </td>
          <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e83 ">
            <ul>
              <li>
                <p>CME Fall '20</p>
              </li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td data-label="CLM Omniscript" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e68 ">
            <p style="margin-bottom:0;"> <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_multidocxlwc_omniscript_388892.htm&amp;release=264.0.0&amp;type=5" title="The multiDocxLwc Omniscript supports generation of documents from more than one document template at a time. It supports both Microsoft Word templates and Microsoft PowerPoint templates. You enter the Object ID, pick templates, select different options for generating, and CLM generates the document.">docGenerationSample/multiDocxLwc</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e73 ">
            <p style="margin-bottom:0;">This Omniscript supports generation of documents from more than one document template at a time. It supports both Microsoft Word templates and Microsoft PowerPoint templates. You enter the Object ID, pick templates, select different options for generating, and CLM generates the document.</p>
          </td>
          <td data-label="Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e78 ">
            <ul>
              <li>
                <p>DOCX</p>
              </li>
              <li>
                <p>PPTX</p>
              </li>
            </ul>
          </td>
          <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e83 ">
            <ul>
              <li>
                <p>Winter '22</p>
              </li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td data-label="CLM Omniscript" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e68 ">
            <p style="margin-bottom:0;">

              <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_multipdfconvertlwc_omniscript__389244.htm&amp;release=264.0.0&amp;type=5" title="The multiPDFConvertLwc Omniscript converts a generated Microsoft Word (.docx) or Microsoft PowerPoint (.pptx) document into a .pdf. In addition, this Omniscript can convert more than one document at a time into .pdf files. You enter the Object ID, select different options for generating, and the Omniscript generates the .pdf documents.">docGenerationSample/multiPDFConvertLwc</a>

            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e73 ">
            <p style="margin-bottom:0;">This Omniscript converts a generated Microsoft Word DOCX or Microsoft PowerPoint PPTX document into a PDF file. In addition, this Omniscript can convert more than one document at a time into a PDF file.</p>
          </td>
          <td data-label="Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e78 ">
            <ul>
              <li>
                <p>DOCX</p>
              </li>
              <li>
                <p>PPTX</p>
              </li>
            </ul>
          </td>
          <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e83 ">
            <ul>
              <li>
                <p>Winter '22</p>
              </li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td data-label="CLM Omniscript" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e68 ">
            <p style="margin-bottom:0;"> <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singleweblwc_omniscript__389090.htm&amp;release=264.0.0&amp;type=5" title="This Omniscript generates documents from Web templates. You enter the Object ID, pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.">docGenerationSample/singleWebLwc</a>
            </p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e73 ">
            <p style="margin-bottom:0;">This Omniscript generates documents from Web templates.</p>
          </td>
          <td data-label="Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e78 ">
            <p style="margin-bottom:0;">Web</p>
          </td>
          <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d76031e83 ">
            <ul>
              <li>
                <p>Winter '22</p>
              </li>
            </ul>
          </td>
        </tr>
      </tbody>
    </table>

- **[Using the Generic Document Generation Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_generic_document_generation_omniscript_386991.htm&release=264.0.0&type=5)**  
    This Omniscript generates documents from your Web document templates, Microsoft Word document templates, or your Microsoft PowerPoint document templates. In addition, this Omniscript can generate documents from more than one document template at a time. You enter the Object ID, pick a template, and CLM generates the document.
- **[Using the docGenerationSample/singleDocxLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singledocxlwc_omniscript_387185.htm&release=264.0.0&type=5)**  
    This Omniscript generates one document from your Microsoft Word DOCX document templates or your Microsoft PowerPoint PPTX document templates. You enter the Object ID, pick a template, select different options for generating, and CLM generates the document.
- **[Using the docGenerationSample/singleDocxVF Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singledocxvf_omniscript_387431.htm&release=264.0.0&type=5)**  
    This Omniscript generates documents from your Microsoft Word DOCX templates or your Microsoft PowerPoint PPTX templates. You enter the Object ID, pick a template, select different options for generating, and the Omniscript generates the document.
- **[Using the docGenerationSample/multiDocxVF Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_multidocxvf_omniscript_387611.htm&release=264.0.0&type=5)**  
    This Omniscript generates documents from your Microsoft Word templates or your Microsoft PowerPoint templates. In addition, this Omniscript can generate documents from more than one document template at a time. You enter the Object ID, pick a template, select different options for generating, and CLM generates the document.
- **[Using the docGenerationSample/singleWebVF Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singlewebvf_omniscript_387811.htm&release=264.0.0&type=5)**  
    This Omniscript generates documents from your Web templates. You enter the Object ID, pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.
- **[Using the docGenerationSample/singleDocxServersideLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singledocxserversidelwc_omniscript_387916.htm&release=264.0.0&type=5)**  
    This Omniscript generates documents from your Microsoft Word DOCX or Microsoft PowerPoint PPTX templates using server-side generation. You enter the Object ID, pick a template, select different options for generating, and the Omniscript generates the document. There’s no preview. The resulting document is attached to the object for which it's generated.
- **[Using the docGenerationSample/multiDocxLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_multidocxlwc_omniscript_388892.htm&release=264.0.0&type=5)**  
    The multiDocxLwc Omniscript supports generation of documents from more than one document template at a time. It supports both Microsoft Word templates and Microsoft PowerPoint templates. You enter the Object ID, pick templates, select different options for generating, and CLM generates the document.
- **[Using the docGenerationSample/singleWebLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_singleweblwc_omniscript__389090.htm&release=264.0.0&type=5)**  
    This Omniscript generates documents from Web templates. You enter the Object ID, pick a template, and the Omniscript generates the document, which you can download or email as a Microsoft Word file or PDF file.
- **[Using the docGenerationSample/multiPDFConvertLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_the_docgenerationsample_multipdfconvertlwc_omniscript__389244.htm&release=264.0.0&type=5)**  
    The multiPDFConvertLwc Omniscript converts a generated Microsoft Word (.docx) or Microsoft PowerPoint (.pptx) document into a .pdf. In addition, this Omniscript can convert more than one document at a time into .pdf files. You enter the Object ID, select different options for generating, and the Omniscript generates the .pdf documents.