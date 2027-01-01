---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7b0880a5989d6716afaa369db4ec80ad3fc09f21d70ea00979aea2596c863e2
title: Creating a Document Template Section in CLM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_creating_a_document_template_section_in_clm_382123.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_document_template_section_in_clm_382123.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f8b534a0864ac6368e1228743087a3f4cf0cf5f5c286488b304404ec56c3c03
description: To generate documents, Web templates use different document sections that you set up to create one document.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Creating a Document Template Section in CLM

To generate documents, Web templates use different document sections that you set up to create one document.

You add different types of document sections to Web templates. CLM generates documents from those templates based on the order that you add the document sections. You can customize the sections using different options.

## Document Section Types

You can create the following types of document sections:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49806e48">
              <p style="margin-bottom:0;">Section</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49806e54">
              <p style="margin-bottom:0;">More Details</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e48 ">
              <p style="margin-bottom:0;">Context</p>
            </td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e54 ">
              <p style="margin-bottom:0;">

                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_context_section_in_document_template_designer_382679.htm&amp;release=264.0.0&amp;type=5" title="In a context section, you can include any text confined to this Vlocity Web Template. Context sections specify text to insert in a contract document based on context, for example, a contract header or a definitions section. You can type and format text in context sections.">Creating a Context Section in Document Template Designer</a>

              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e48 ">
              <p style="margin-bottom:0;">Clauses</p>
            </td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e54 ">
              <p style="margin-bottom:0;">

                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_clause_section_in_the_document_template_designer_382268.htm&amp;release=264.0.0&amp;type=5" title="Clauses are predefined and available in the Clause library. You can add a clause to Vlocity Web Templates as document template sections.">Creating a Clause Section in the Document Template Designer</a>

              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e48 ">
              <p style="margin-bottom:0;">Signature</p>
            </td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e54 ">
              <p style="margin-bottom:0;">

                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_signature_section_382445.htm&amp;release=264.0.0&amp;type=5" title="Signature sections indicate the place to obtain contract document signatures. The signature tokens, a part of the DocuSign integration, can be inserted into the signature section as part of the text. DocuSign recognizes these tokens when the contract document is sent to DocuSign to manage the eSignature process.">Creating a Signature Section</a>

              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e48 ">
              <p style="margin-bottom:0;">Image</p>
            </td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e54 ">
              <p style="margin-bottom:0;">

                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_an_image_section_in_the_document_template_designer_382531.htm&amp;release=264.0.0&amp;type=5" title="An image section can include text, but provides special processing for images. Image sections insert images into the body of the contract document. You can also add text with the image. Image sections are useful for including company logos and product images.">Creating an Image Section in the Document Template Designer</a>

              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e48 ">
              <p style="margin-bottom:0;">Item</p>
            </td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e54 ">
              <p style="margin-bottom:0;">

                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_an_item_section_in_the_document_template_designer_382290.htm&amp;release=264.0.0&amp;type=5" title="An item section in a Vlocity Web Template gets data from the contract line items. Item sections specify which columns from contract line items appear in the contract document. Item sections always appear in tables.">Creating an Item Section in the Document Template Designer</a>

              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e48 ">
              <p style="margin-bottom:0;">Embedded templates</p>
            </td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e54 ">
              <p style="margin-bottom:0;">

                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_an_embedded_template_section_in_document_template_designer_382612.htm&amp;release=264.0.0&amp;type=5" title="Embedded templates are useful when creating product-specific terms and conditions. You can create a Vlocity Web Template to use within another Vlocity Web Template. The template that contains the embedded template is the parent template.">Creating an Embedded Template Section in Document Template Designer</a>

              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e48 ">
              <p style="margin-bottom:0;">Custom</p>
            </td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e54 ">
              <p style="margin-bottom:0;">

                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_custom_section_for_vlocity_web_templates_382744.htm&amp;release=264.0.0&amp;type=5" title="Custom sections in Vlocity Web Templates enable you to implement custom logic. If none of the other contract section types meets your business needs, you can define a custom section using an Apex class. You can define the class to do anything you need it to do, but the output must be HTML. The Apex class queries and formats data, and then returns an HTML response that is embedded into the document template.">Creating a Custom Section for Vlocity Web Templates</a>

              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Section" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e48 ">
              <p style="margin-bottom:0;">Repeating (JSON-based templates only)</p>
            </td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e54 ">
              <p style="margin-bottom:0;">

                <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_repeating_content_section_in_the_document_templatedesigner_382387.htm&amp;release=264.0.0&amp;type=5" title="In a JSON-based mapping Vlocity Web Template, you can create the repeating content section. Use a repeating content section to display any type of repeating content. For example, you can use a repeating content section to display each line item in an order separately with its own formatting, its own unique attributes, and so on. Use the rich text editor to format the repeating content.">Creating a Repeating Content Section in the Document Template Designer</a>

              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Section Components

For every section, you define components that help you customize the section. For Section Properties and Section Numbering, you select options. In Section Content, you add and format your text as well as add section tokens if you'd like.

![A picture of three sections. For every section, you define components that help you customize the section. For Section Properties and Section Numbering, you select options. In Section Content, you add and format your text as well as add section tokens.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/webtemplatessectioncomponents.png)

## Section Name

Enter a name for your section.

## Section Properties

You can customize the properties for every section. Some sections might not have all the following properties available.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49806e290">
              <p style="margin-bottom:0;">Section Property</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49806e296">
              <p style="margin-bottom:0;">Definition</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Section Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e290 ">
              <p style="margin-bottom:0;">Restricted</p>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e296 ">
              <p style="margin-bottom:0;">Prevent users without appropriate access from editing the section</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Section Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e290 ">
              <p style="margin-bottom:0;">New Page</p>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e296 ">
              <p style="margin-bottom:0;">Start a new page when this section appears in the contract</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Section Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e290 ">
              <p style="margin-bottom:0;">Display Section Name</p>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e296 ">
              <p style="margin-bottom:0;">Include the section name as a heading</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Section Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e290 ">
              <p style="margin-bottom:0;">Repeat Table Header in Word</p>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e296 ">
              <p style="margin-bottom:0;">Repeat any table headings when they span multiple pages</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Section Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e290 ">
              <p style="margin-bottom:0;">Remove Line After Section</p>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e296 ">
              <p style="margin-bottom:0;">Remove a blank line between sections</p>
            </td>

          </tr>
        </tbody>
      </table>

## Section Numbering

You can customize the numbering in sections.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49806e406">
              <p style="margin-bottom:0;">Number Option</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49806e412">
              <p style="margin-bottom:0;">Definition</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Number Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e406 ">
              <p style="margin-bottom:0;">Auto Number</p>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e412 ">
              <p style="margin-bottom:0;">To use numbered headings</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Number Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e406 ">
              <p style="margin-bottom:0;">Reset Auto Number</p>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e412 ">
              <p style="margin-bottom:0;">To reset the number when this section appears in the contract</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d49806e406 d49806e412 ">
              <p style="margin-bottom:0;">The following option is available only for embedded template sections:</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Number Option" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e406 ">
              <p style="margin-bottom:0;">Auto-Add Section Key</p>
            </td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d49806e412 ">
              <p>To uniquely identify each section key for tokens and prevent errors. If you select it and then clear the check box, you must refresh tokens in the Omnistudio Data Mapper, or you will receive errors. This section key is generated for an Embedded Template section in order to identify uniquely each token extracted from the embedded template.</p>
              <div id="v_contracts_t_creating_a_document_template_section_in_clm_382123__t_selecting_the_auto_add_section_key_checkbox_382260"><a name="v_contracts_t_creating_a_document_template_section_in_clm_382123__t_selecting_the_auto_add_section_key_checkbox_382260"><!-- --></a>
                <p><strong>Selecting the Auto-Add Section Key Checkbox</strong></p>
                <div>
                  <p>To decide whether you need to generate unique section keys, you need to know whether you have duplicate token names and their definitions in the embedded templates. For example, let's say you have two separate templates with the token name of CustomerName. If those tokens have different definitions and you embed both of these templates into one template, select the&nbsp;Auto-Add Section Key&nbsp;checkbox. However, if that CustomerName token has the same definition for both templates, you do not need to select the&nbsp;Auto-Add Section Key&nbsp;checkbox. That way, you do not need to define the mapping more than once in the Data Mapper and you improve the performance time of document generation.</p>
                </div>
              </div>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;" id="v_contracts_t_creating_a_document_template_section_in_clm_382123__note_dc867046a3edde3c8c0395f6800ef9f4"><a name="v_contracts_t_creating_a_document_template_section_in_clm_382123__note_dc867046a3edde3c8c0395f6800ef9f4"><!-- --></a><span class="slds-text-title_caps">Note</span>
                    <p>Tokens defined in embedded templates can be extracted into the
                      transform Data Mapper of the parent template. Using the transform
                      Data Mapper of the outer template for all transformations improves
                      performance.</p>
                  </div>
                </div>
              </div>
            </td>

          </tr>
        </tbody>
      </table>

## Section Content

Section content differs depending on the type of document section you're creating.