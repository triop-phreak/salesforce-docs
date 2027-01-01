---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 569c6226366d25ac911cff5a0ef4d68a03232d9e6cb7e7ad437f076b253ce78b
title: Comparing Vlocity Web Templates and Microsoft Word and Microsoft PowerPoint Document Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_comparing_vlocity_web_templates_and_microsoft_word_and_microsoft_powerpointdocument_templates_383253.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_comparing_vlocity_web_templates_and_microsoft_word_and_microsoft_powerpointdocument_templates_383253.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e95c8cc79666ea5f39e7668fc1b30f36321ac4e25bc63ef8abec2b5b030123aa
description: Compare Vlocity Web Templates and Microsoft Word and Microsoft PowerPoint document templates.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Comparing Vlocity Web Templates and Microsoft Word and Microsoft PowerPoint Document Templates

Compare Vlocity Web Templates and Microsoft Word and Microsoft PowerPoint document templates.

Vlocity Contract Lifecycle Management supports document templates based on Microsoft Word (.docx) and Microsoft PowerPoint (.pptx) files. Document templates that you create in the Vlocity Document Template Designer are Vlocity Web Templates.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83859e31">
              <p style="margin-bottom:0;">Vlocity Web Templates</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83859e36">
              <p style="margin-bottom:0;">Microsoft Word and Microsoft PowerPoint Document
                Templates</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Vlocity Web Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d83859e31 ">
              <p style="margin-bottom:0;">Use when precise formatting of the output document is
                not required, and you want to reuse document clauses and customize documents
                online.</p>
            </td>
            <td data-label="Microsoft Word and Microsoft PowerPoint Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d83859e36 ">
              <p style="margin-bottom:0;">Use when precise formatting is required. A template
                you create in Microsoft Word retains its formatting when Vlocity CLM
                generates the output Microsoft Word file.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Web Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d83859e31 ">
              <p>Supports object-based and JSON-based token mappings.
                For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_object_based_or_json_based_document_templates_383511.htm&amp;release=264.0.0&amp;type=5" title="There are two types of contract document templates, based on how token mapping occurs: object-based and JSON-based. Templates based on Microsoft Word and Microsoft PowerPoint documents must be JSON-based.">Using Object-Based or JSON-Based Document Templates</a>.</p>
              <p style="margin-bottom:0;">Token notation:
                %%token_name%%</p>
            </td>
            <td data-label="Microsoft Word and Microsoft PowerPoint Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d83859e36 ">
              <p>Support JSON-based token mappings only.</p>
              <p>For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_using_object_based_or_json_based_document_templates_383511.htm&amp;release=264.0.0&amp;type=5" title="There are two types of contract document templates, based on how token mapping occurs: object-based and JSON-based. Templates based on Microsoft Word and Microsoft PowerPoint documents must be JSON-based.">Using Object-Based or JSON-Based Document Templates</a>.</p>
              <p style="margin-bottom:0;">Token notation:
                {{token_name}}
              </p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Web Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d83859e31 ">
              <p style="margin-bottom:0;">Currently does not support more than one level of
                repeating content using item sections or repeating content sections. For
                more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_an_item_section_in_the_document_template_designer_382290.htm&amp;release=264.0.0&amp;type=5" title="An item section in a Vlocity Web Template gets data from the contract line items. Item sections specify which columns from contract line items appear in the contract document. Item sections always appear in tables.">Creating an Item Section in the Document Template Designer</a> and <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_repeating_content_section_in_the_document_templatedesigner_382387.htm&amp;release=264.0.0&amp;type=5" title="In a JSON-based mapping Vlocity Web Template, you can create the repeating content section. Use a repeating content section to display any type of repeating content. For example, you can use a repeating content section to display each line item in an order separately with its own formatting, its own unique attributes, and so on. Use the rich text editor to format the repeating content.">Creating a Repeating Content Section in the Document Template
                  Designer</a>.</p>
            </td>
            <td data-label="Microsoft Word and Microsoft PowerPoint Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d83859e36 ">
              <p style="margin-bottom:0;">Supports multiple levels of repeating content. For
                more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_tokens_in_microsoft_word_or_microsoft_powerpoint_documents.htm&amp;release=264.0.0&amp;type=5" title="You can insert multiple types of tokens in a Microsoft Word or Microsoft PowerPoint document template, such as variables, repeating content, condition evaluation, dynamic images, hyperlinks, and rich text. During document generation, tokens are replaced with actual data in the generated document.">Tokens in Microsoft Word or Microsoft PowerPoint Documents</a>.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Web Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d83859e31 ">
              <p style="margin-bottom:0;">Displays sections based on conditions that you define
                using formulas or entity filters. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_conditionalizing_a_section_using_entity_filters_382835.htm&amp;release=264.0.0&amp;type=5" title="You can include a Vlocity Web Template section in a contract only if certain criteria are met using entity filters. The entity filter operates on the Contract Line Item object.">Conditionalizing a Section Using Entity Filters</a>, and <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_conditionalizing_a_section_using_product_lists_382815.htm&amp;release=264.0.0&amp;type=5" title="You can conditionalize a section to appear only if one or more products appear in the header item. Basic conditions include or exclude sections based on products.">Conditionalizing a Section Using Product Lists</a>.</p>
            </td>
            <td data-label="Microsoft Word and Microsoft PowerPoint Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d83859e36 ">
              <p style="margin-bottom:0;">Displays sections based on Boolean conditions. For
                more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_tokens_in_microsoft_word_or_microsoft_powerpoint_documents.htm&amp;release=264.0.0&amp;type=5" title="You can insert multiple types of tokens in a Microsoft Word or Microsoft PowerPoint document template, such as variables, repeating content, condition evaluation, dynamic images, hyperlinks, and rich text. During document generation, tokens are replaced with actual data in the generated document.">Tokens in Microsoft Word or Microsoft PowerPoint Documents</a>.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Web Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d83859e31 ">
              <p style="margin-bottom:0;">Supports reusing clauses and embedded templates. For
                more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_clauses_370044.htm&amp;release=264.0.0&amp;type=5" title="Clauses specify a contract’s legal language and provisions, such as payment and warranty information. A clause typically contains one or more paragraphs of text, which is the clause content. For example, a payment clause may contain text that describes the terms of payment.">Clauses</a> and <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_an_embedded_template_section_in_document_template_designer_382612.htm&amp;release=264.0.0&amp;type=5" title="Embedded templates are useful when creating product-specific terms and conditions. You can create a Vlocity Web Template to use within another Vlocity Web Template. The template that contains the embedded template is the parent template.">Creating an Embedded Template Section in Document Template Designer</a>.</p>
            </td>
            <td data-label="Microsoft Word and Microsoft PowerPoint Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d83859e36 ">
              <p style="margin-bottom:0;">Currently does not support reusing clauses or
                embedded templates. Vlocity CLM will support this in the future.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Web Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d83859e31 ">
              <p style="margin-bottom:0;">Track changes by redlining documents online, in the
                Vlocity application, using Vlocity
                CLM.</p>
            </td>
            <td data-label="Microsoft Word and Microsoft PowerPoint Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d83859e36 ">
              <p style="margin-bottom:0;">Track changes by highlighting document changes in
                redlining documents outside of Vlocity
                CLM.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Web Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d83859e31 ">
              <p style="margin-bottom:0;">Stored as Salesforce attachments.</p>
            </td>
            <td data-label="Microsoft Word and Microsoft PowerPoint Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d83859e36 ">
              <p style="margin-bottom:0;">Stored in Salesforce Content.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Vlocity Web Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d83859e31 ">
              <p style="margin-bottom:0;">Currently does not support server-side document
                generation.</p>
            </td>
            <td data-label="Microsoft Word and Microsoft PowerPoint Document Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d83859e36 ">
              <p style="margin-bottom:0;">Supports server-side document generation. An asynchronous process
                that's built for large and rendering-heavy documents and for document
                generation in batches. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_server_side_document_generation_in_clm_379986.htm&amp;release=264.0.0&amp;type=5" title="Server-Side document generation is available in both the Omnistudio Foundation and Salesforce Industries packages. Server-Side document generation is an asynchronous process that's built for large and rendering-heavy documents and for document generation in batches. The Server-Side document generation service is secure and scalable and is hosted on Salesforce Hyperforce. The generated document is stored in your Salesforce org, and is attached to the object for which it's generated. You can submit up to 1,000 server-side document generation requests per hour, per org.">Server-Side Document Generation in CLM</a>.</p>
            </td>
          </tr>
        </tbody>
      </table>