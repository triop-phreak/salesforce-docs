---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a38c27deede02988121e2204c403725881830dba183d807088c9eb21b23e7aca
title: Tokens in Microsoft Word or Microsoft PowerPoint Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_tokens_in_microsoft_word_or_microsoft_powerpoint_documents.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_tokens_in_microsoft_word_or_microsoft_powerpoint_documents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d76de5e0e1f8476b5f71f3cc53e870eaa6cc86e617d05c05d9a4ff034b0fb853
description: You can insert multiple types of tokens in a Microsoft Word or Microsoft PowerPoint document template, such as variables, repeating content, condition evaluation, dynamic images, hyperlinks, and rich text. During document generation, tokens are replaced with actual data in the generated document. To avoid incorrect token replacements, use unique token names for each object level. If both parent and child objects use the same token name (for example, {{IMG_image1}}, and the child token is empty, the system may insert the parent’s value into the child section during document generation.
products:
  - Omnistudio Doc Gen
release: "264"
---
# Tokens in Microsoft Word or Microsoft PowerPoint Documents

You can insert multiple types of tokens in a Microsoft Word or Microsoft PowerPoint document template, such as variables, repeating content, condition evaluation, dynamic images, hyperlinks, and rich text. During document generation, tokens are replaced with actual data in the generated document. To avoid incorrect token replacements, use unique token names for each object level. If both parent and child objects use the same token name (for example, {{IMG\_image1}}, and the child token is empty, the system may insert the parent’s value into the child section during document generation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9805e38">
            <p style="margin-bottom:0;">Token Category</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9805e44">
            <p style="margin-bottom:0;">Token Notation</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d9805e50">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Token Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e38 ">
            <p style="margin-bottom:0;">Variable token</p>
          </td>

          <td data-label="Token Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e44 ">
            <p style="margin-bottom:0;">{{<samp class="parmname">token_name</samp>}}</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e50 ">
            <p>Shows the value of a variable that is passed into the document template as a JSON
              element. The displayed value uses the formatting of the first curly brace. For
              example, if the first curly brace in the token is italicized, the text in the token
              is italicized as well. New lines within variable tokens in the generated document
              aren't supported.</p>
            <p>Formatting present in content merged via variable tokens will be disregarded upon
              token replacement during document generation. This includes any formatting such as
              bold, italics, new lines (\n) and carriage returns (\r). For example, if content
              containing \n is sourced from a plain text field, the resulting document won't
              render the token contents on separate lines; instead, they’ll appear on a
              single-line . To retain formatting in the generated document, use rich text fields
              in the objects and RTB tokens in the document templates.</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_contracts_add_textbased_watermarks.htm&amp;language=en_US" target="_blank">add a text watermark to a document template</a>
              to add watermarks on your generated document by using variable tokens. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Token Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e38 ">
            <p style="margin-bottom:0;">Repeating content token</p>
          </td>

          <td data-label="Token Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e44 ">
            <p>{{#<samp class="parmname">token_name</samp>}}</p>
            <p>&lt;<samp class="parmname">Content to repeat</samp>&gt;</p>
            <p>{{/<samp class="parmname">token_name}</samp>}</p><p>AND</p><p>{{^<samp class="parmname">token_name</samp>}}</p>
            <p>&lt;<samp class="parmname">Content to display</samp>&gt;</p>
            <p style="margin-bottom:0;">{{<samp class="parmname">/token_name</samp>}}</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e50 ">
            <p>Repeats a content section.</p>
            <p>A token beginning with the pound sign (#) indicates that the section repeats as
              many times as the item occurs in the input JSON array.</p>
            <p>A token beginning with the caret (^) indicates what is shown if the input JSON
              array is empty or doesn’t exist. In this case, the section is shown only one
              time.</p>
            <p style="margin-bottom:0;">The token itself isn’t shown and values don’t use the token text formatting.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Token Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e38 ">
            <p style="margin-bottom:0;">Condition evaluation token</p>
          </td>

          <td data-label="Token Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e44 ">
            <p>{{#IF_<samp class="parmname">token_name</samp>}}</p>
            <p>&lt;<samp class="parmname">Content to display</samp>&gt;</p>
            <p>{{/IF_<samp class="parmname">token_name</samp>}}</p>
            <p>AND</p>
            <p>{{^IF_<samp class="parmname">token_name</samp>}}</p>
            <p>&lt;<samp class="parmname">Content to display</samp>&gt;</p>
            <p style="margin-bottom:0;">{{/IF_<samp class="parmname">token_name</samp>}}</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e50 ">
            <p>Checks a Boolean condition to show a section one time or not to display the section
              at all.</p>
            <p>If the value of a token beginning with <code>#IF_</code> is true, the section
              appears one time, otherwise it doesn’t appear.</p>
            <p>If the value of a token beginning with <code>^IF_</code> is true, the section
              doesn't appear, otherwise the section appears one time.</p>
            <p>The token name from your Omnistudio Data Mapper or Apex and the token name in your
              document template must both contain IF_ as a prefix. An example is for the condition
              token {{^IF_token_name}}, where the token name from your Data Mapper or Apex is
                IF_resident and the token in the document template is {{^IF_resident}}.</p>
            <p style="margin-bottom:0;">The shown values don’t use the token text formatting.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Token Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e38 ">
            <p style="margin-bottom:0;">Image token</p>
          </td>

          <td data-label="Token Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e44 ">
            <p style="margin-bottom:0;">{{IMG_&lt;imagetokenname&gt;}}</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e50 ">
            <p>By using image tokens in a Microsoft Word or Microsoft PowerPoint document
              templates, you can insert dynamic images in the generated .docx and .pdf files.</p>
            <p style="margin-bottom:0;">The image token must start with IMG_. The format is&nbsp;{{IMG_&lt;magetokenname&gt;}},
              for example, {{IMG_header}}. Salesforce supports the use of a single image, multiple
              images, and loop images. See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_docgen_dynamic_images_server_side.htm&amp;type=5&amp;language=en_US" target="_blank">Dynamic Images in Server-Side Document
                Generation</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Token Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e38 ">
            <p style="margin-bottom:0;">Hyperlink token</p>
          </td>

          <td data-label="Token Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e44 ">
            <p style="margin-bottom:0;">{{HYP_&lt;hyperlinktokenname&gt;}}</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e50 ">
            <p>By using hyperlink tokens in a Microsoft Word or Microsoft PowerPoint document
              templates, you can insert dynamic URLs in the generated .docx and .pdf files.</p>
            <p style="margin-bottom:0;">The hyperlink token must start with HYP_. The token format is
              {{HYP_&lt;hyperlinktokenname&gt;}}, for example, {{HYP_Salesforce Website}}. See
              <a href="https://help.salesforce.com/s/articleView?id=ind.sf_docgen_dynamic_hyperlinks_server_side.htm&amp;type=5&amp;language=en_US" target="_blank">Dynamic Hyperlinks for Server-Side Document
                Generation</a>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Token Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e38 ">
            <p style="margin-bottom:0;">Rich text token</p>
          </td>

          <td data-label="Token Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e44 ">
            <p style="margin-bottom:0;">{{RTB_&lt;richtexttokenname&gt;}}</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e50 ">
            <p>By using rich text tokens in a Microsoft Word document template, you can insert
              rich text content in the generated .docx and .pdf files.</p>
            <p>The rich text token must start with RTB_. The token format
              is&nbsp;{{RTB_&lt;richtexttokenname&gt;}}, for example, {{RTB_HeaderRichText}}.</p>
            <p style="margin-bottom:0;">If you must use rich text with images, use the RTB_token instead of the IMG_token.
              See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_docgen_dynamic_rich_text_server_side.htm&amp;type=5&amp;language=en_US" target="_blank">Dynamic Rich Text for Server-Side Document
                Generation</a></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Token Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e38 ">Data True-up token</td>

          <td data-label="Token Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e44 ">{{DT_ContractTerm}}</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e50 ">
            <p>By using Data True-Up tokens in DOCX templates, you can view and sync field
              values between the generated .docx document and the associated Salesforce record.
              These tokens enable side-by-side comparison of values and support updating either the
              document or the record directly from the Microsoft 365 Word add-in.</p>
            <p style="margin-bottom:0;">A Data True-Up
              token must start with DT_. The format is {{DT_&lt;FieldName&gt;}}, for example,
              {{DT_ContractTerm}}. Salesforce supports syncing for tokens on standard or custom
              parent-level objects. You can pull the latest field values from Salesforce into the
              document or push updated document values back to the record to maintain
              consistency.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Token Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e38 ">Bypass Token</td>

          <td data-label="Token Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e44 ">bypass_tokens</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d9805e50 ">
            <p>Use bypass_tokensto retain token text in the generated document when no value is
              available. By default, tokens without data resolve to empty values, which can remove
              placeholders required for downstream workflows. </p>
            <p>When you include a token name in
              bypass_tokens, document generation keeps that token unchanged in its original
              notation in the document, such as {{Sig_es_:signer1:signature}}. This behavior is
              useful for preserving e-signature tags or other placeholders that must remain for
              external processing. If a value is provided for a listed token, the value replaces
              the token. Tokens not included in the list continue to resolve to empty values when
              no data is available.</p>
            <p style="margin-bottom:0;">Enter the token name without curly braces ({{ }}) and
              specify values in bypass_tokens by using a comma-separated format. For example,
              include the token <code>{{Sig_es_:signer1:signature}}</code> in the document
              template and specify <code>"bypass_tokens": "Sig_es_:signer1:signature"</code> in
              the token data input.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Condition Evaluation Tokens

A condition evaluation token shows a section one time or doesn't show it, depending on the Boolean values true and false.

The value that is passed to a condition evaluation token must be Boolean. If a string or a number is passed in, the condition evaluates as true, which leads to unexpected behavior. Pass only a Boolean value to a condition evaluation token.

- If the value of a token beginning with `#IF_` is true, the section appears one time, otherwise it doesn't appear.
- If the value of a token beginning with `^IF_` is true, the section doesn't appear, otherwise it appears one time.

A condition evaluation token begins with {{#IF\_token}} or {{^IF\_token}} and ends with {{/IF\_token}}.

The condition is evaluated in a formula in the transform Data Mapper attached to the document template.

The syntax #IF\_ and ^IF\_ have special meaning during token extraction. #IF\_ and ^IF\_ are regular variables, and not an array.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation-264-0-0-production-enus/52c76a1d-00c2-4675-8499-1a000b30f43a/images/icon_note.png)

example

Condition Evaluation Token Example

Data Mapper Formula:

IF(Contact:MailingCountry != 'US', IF(Contact:MailingCountry != 'United States', true, false), false)

Data Mapper Formula Result Path:

IF\_customer\_not\_in\_US

Microsoft Word Content:

{{#IF\_customer\_not\_in\_US}}

2\. US Export Compliance

The Services that Telecom makes available, and any derivatives thereof, may be subject to export laws of the United States and other jurisdictions. Each party represents that it isn’t named on any US Department of Commerce-Denied Person's List or Entity List. The Telecom Services, or any derivatives thereof, may not be exported to or used by: (i) any US embargoed countries; or (ii) anyone on the US Treasury Department's list of Specially Designated Nationals or the US Department of Commerce Denied Person's List or Entity List. Subscriber agrees to comply with all applicable laws regarding the transmission of technical data exported from the United States and the country in which the subscriber's customers or end-users are located.

{{/IF\_customer\_not\_in\_US}}

{{^IF\_customer\_not\_in\_US}}

3\. Arbitration

Any dispute or controversy arising under or in connection with this Agreement shall be settled exclusively by arbitration in accordance with the rules of the American Arbitration Association then in effect. Judgment may be entered on the arbitrator's award in any court having jurisdiction.

{{/IF\_customer\_not\_in\_US}}

4\. Fees

Fees. You’ll pay all fees specified in Order Forms. Except as otherwise specified herein or in an Order Form, (i) fees are based on Services and Content subscriptions purchased and not actual usage, (ii) payment obligations are non-cancelable and fees paid are non-refundable, and (iii) quantities purchased can’t be decreased during the relevant subscription term.

The `customer_not_in_US` value is false.

2\. Arbitration

Any dispute or controversy arising under or in connection with this Agreement shall be settled exclusively by arbitration in accordance with the rules of the American Arbitration Association then in effect. Judgment may be entered on the arbitrator's award in any court having jurisdiction.

3\. Fees

Fees. You’ll pay all fees specified in Order Forms. Except as otherwise specified herein or in an Order Form, (i) fees are based on Services and Content subscriptions purchased and not actual usage, (ii) payment obligations are non-cancelable and fees paid are non-refundable, and (iii) quantities purchased can’t be decreased during the relevant subscription term.

- **[Page Break Behavior with Conditional and Repeating Tokens in Omnistudio Document Generation](https://help.salesforce.com/s/articleView?id=ind.doc_gen_page_break_behavior_with_tokens.htm&release=264.0.0&type=5)**  
    Guidelines to prevent blank pages and layout issues when adding page breaks to document templates that include conditional or repeating tokens.