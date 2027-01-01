---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b488e292276b267b5b0d3751bf0cd5af50bc1ceacd3e16e8e4f902d253c03db2
title: Tokens in Microsoft Word or Microsoft PowerPoint Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_tokens_in_microsoft_word_or_microsoft_powerpoint_documents.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_tokens_in_microsoft_word_or_microsoft_powerpoint_documents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f744911f8870a956dbfc1c8c823f851ee37878a7b6655b56e07f25f85cc177c9
description: You can insert multiple types of tokens in a Microsoft Word or Microsoft PowerPoint document template, such as variables, repeating content, condition evaluation, dynamic images, hyperlinks, and rich text. During document generation, tokens are replaced with actual data in the generated document.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Tokens in Microsoft Word or Microsoft PowerPoint Documents

You can insert multiple types of tokens in a Microsoft Word or Microsoft PowerPoint document template, such as variables, repeating content, condition evaluation, dynamic images, hyperlinks, and rich text. During document generation, tokens are replaced with actual data in the generated document.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97236e27">
            <p style="margin-bottom:0;">Token Category</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97236e32">
            <p style="margin-bottom:0;">Token Notation</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97236e37">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Token Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e27 ">
            <p style="margin-bottom:0;">Variable token</p>
          </td>
          <td data-label="Token Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e32 ">
            <p style="margin-bottom:0;">{{<samp class="parmname">token_name</samp>}}</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e37 ">
            <p>Displays the value of a variable that is passed
              into the document template as a JSON element. The displayed value uses the
              formatting of the first curly brace. For example, if the first curly brace
              in the token is italicized, the text in the token is italicized as
              well. New lines within variable tokens in the generated document aren't supported.</p>
            <p style="margin-bottom:0;">Formatting present in content merged via variable tokens will be disregarded upon token replacement during document generation. This includes any formatting such as bold, italics, new lines (\n) and carriage returns (\r). For example, if content containing \n is sourced from a plain text field, the resulting document won't render the token contents on separate lines; instead, they will appear on a single line. To retain formatting in the generated document, use rich text fields in the objects and RTB tokens in the document templates.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Token Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e27 ">
            <p style="margin-bottom:0;">Repeating content token</p>
          </td>
          <td data-label="Token Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e32 ">
            <p>{{#<samp class="parmname">token_name</samp>}}</p>
            <p>&lt;<samp class="parmname">Content to repeat</samp>&gt;</p>
            <p>{{/<samp class="parmname">token_name}</samp>}</p><p>AND</p><p>{{^<samp class="parmname">token_name</samp>}}</p>
            <p>&lt;<samp class="parmname">Content to display</samp>&gt;</p>
            <p style="margin-bottom:0;">{{<samp class="parmname">/token_name</samp>}}</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e37 ">
            <p>Repeats a content section.</p>
            <p>A token beginning with the pound sign (#) indicates that
              the section repeats as many times as the item occurs in the input JSON
              array.</p>
            <p>A token beginning with the caret (^)
              indicates what is displayed if the input JSON array is empty or doesn’t
              exist. In this case, the section is displayed only one time.</p>
            <p style="margin-bottom:0;">The token itself isn’t displayed and values don’t use the
              token text formatting.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Token Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e27 ">
            <p style="margin-bottom:0;">Condition evaluation token</p>
          </td>
          <td data-label="Token Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e32 ">
            <p>{{#IF_<samp class="parmname">token_name</samp>}}</p>
            <p>&lt;<samp class="parmname">Content to display</samp>&gt;</p>
            <p>{{/IF_<samp class="parmname">token_name</samp>}}</p>
            <p>AND</p>
            <p>{{^IF_<samp class="parmname">token_name</samp>}}</p>
            <p>&lt;<samp class="parmname">Content to display</samp>&gt;</p>
            <p style="margin-bottom:0;">{{/IF_<samp class="parmname">token_name</samp>}}</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e37 ">
            <p>Checks a Boolean condition to display a section one
              time or to not display the section at all.</p>
            <p>If
              the value of a token beginning with <code>#IF_</code> is true, the section
              appears one time, otherwise it doesn’t appear.</p>
            <p>If the value of a token beginning with <code>^IF_</code>
              is true, the section doesn't appear, otherwise the section appears one
              time.</p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                  <p>The token name from your Omnistudio Data Mapper or Apex and the token name in
                    your document template must both contain IF_ as a prefix. An example for
                    the condition token {{^IF_token_name}}, where the token name from your Data Mapper or Apex is IF_resident and the token in the document template is {{^IF_resident}}.</p>
                </div>
              </div>
            </div>
            <p style="margin-bottom:0;">The displayed values don’t use the token text
              formatting.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Token Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e27 ">
            <p style="margin-bottom:0;">Image token</p>
          </td>
          <td data-label="Token Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e32 ">
            <p style="margin-bottom:0;">{{IMG_&lt;imagetokenname&gt;}}</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e37 ">
            <p>Using image tokens in a Microsoft Word or Microsoft PowerPoint
              document templates, you can insert dynamic images in the generated .docx
              and .pdf files.</p>
            <p style="margin-bottom:0;">The image token must start with IMG_. The
              format is&nbsp;{{IMG_&lt;magetokenname&gt;}}, for example, {{IMG_header}}.
              Salesforce supports use of a single image, multiple images, and loop
              images. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_dynamic_images_for_client_side_document_generation.htm&amp;release=264.0.0&amp;type=5" title="Using image tokens in a Microsoft Word or Microsoft PowerPoint document templates, you can insert dynamic images in generated .docx and .pdf files. With dynamic image tokens you can insert images such as product images, barcodes, pie charts in your document.">Dynamic Images for Client-Side Document Generation</a>.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Token Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e27 ">
            <p style="margin-bottom:0;">Hyperlink token</p>
          </td>
          <td data-label="Token Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e32 ">
            <p style="margin-bottom:0;">{{HYP_&lt;hyperlinktokenname&gt;}}</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e37 ">
            <p>Using hyperlink tokens in a Microsoft Word or Microsoft PowerPoint
              document templates, you can insert dynamic URLs in the generated .docx and
              .pdf files.</p>
            <p style="margin-bottom:0;">The hyperlink token must start with HYP_. The
              token format is {{HYP_&lt;hyperlinktokenname&gt;}}, for example,
              {{HYP_Salesforce Website}}. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_dynamic_hyperlinks_for_client_side_document_generation.htm&amp;release=264.0.0&amp;type=5" title="Using hyperlink tokens in Microsoft Word or Microsoft PowerPoint document templates, you can insert dynamic URLs in generated .docx and .pdf files. For example, with dynamic hyperlink tokens, you can insert a hyperlink for every product ordered that directs you to the product specification web page.">Dynamic Hyperlinks for Client-Side Document Generation</a>.
            </p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Token Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e27 ">
            <p style="margin-bottom:0;">Rich text token</p>
          </td>
          <td data-label="Token Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e32 ">
            <p style="margin-bottom:0;">{{RTB_&lt;richtexttokenname&gt;}}</p>
          </td>
          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97236e37 ">
            <p>Using rich text tokens in a Microsoft Word document template, you
              can insert rich text content in the generated .docx and .pdf
              files.</p>
            <p style="margin-bottom:0;">The rich text token must start with RTB_. The token
              format is&nbsp;{{RTB_&lt;richtexttokenname&gt;}}, for example,
              {{RTB_HeaderRichText}}. For more information, see <a href="https://help.salesforce.com/s/articleView?id=ind.v_contracts_dynamic_rich_text_for_client_side_document_generation.htm&amp;release=264.0.0&amp;type=5" title="Using rich text tokens in a Microsoft Word document template, you can insert rich text content in generated .docx and .pdf files. With dynamic rich text tokens, you can display the product details as a block of information with its original formatting in your generated document. The product details are stored in a rich text field of a Salesforce object.">Dynamic Rich Text for Client-Side Document Generation</a>.
            </p>
          </td>
        </tr>
      </tbody>
    </table>

## Condition Evaluation Tokens

A condition evaluation token displays a section one time or doesn't display it, depending on the Boolean values true and false.

The value that is passed to a condition evaluation token must be Boolean. If a string or a number is passed in, the condition evaluates as true, which leads to unexpected behavior. Pass only a Boolean value to a condition evaluation token.

- If the value of a token beginning with `#IF_` is true, the section appears one time, otherwise it doesn't appear.
- If the value of a token beginning with `^IF_` is true, the section doesn't appear, otherwise it appears one time.

A condition evaluation token begins with {{#IF\_token}} or {{^IF\_token}} and ends with {{/IF\_token}}.

The condition is evaluated in a formula in the transform Data Mapper attached to the document template.

The syntax #IF\_ and ^IF\_ have special meaning during token extraction. #IF\_ and ^IF\_ are regular variables, and not an array.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

example

Condition Evaluation Token Example

Data Mapper Formula:

IF(Contact:MailingCountry != 'US', IF(Contact:MailingCountry != 'United States', true, false), false)

Data Mapper Formula Result Path:

IF\_customer\_not\_in\_US

Microsoft Word Content:

{{#IF\_customer\_not\_in\_US}}

2\. US Export Compliance

The Services that Telecom makes available, and any derivatives thereof, may be subject to export laws of the United States and other jurisdictions. Each Party represents that it is not named on any US Department of Commerce Denied Person's List or Entity List. The Telecom Services, or any derivatives thereof, may not be exported to or used by: (i) any US embargoed countries; or (ii) anyone on the US Treasury Department's list of Specially Designated Nationals or the US Department of Commerce Denied Person's List or Entity List. Subscriber agrees to comply with all applicable laws regarding the transmission of technical data exported from the United States and the country in which Subscriber's customers or End-Users are located.

{{/IF\_customer\_not\_in\_US}}

{{^IF\_customer\_not\_in\_US}}

3\. Arbitration

Any dispute or controversy arising under or in connection with this Agreement shall be settled exclusively by arbitration in accordance with the rules of the American Arbitration Association then in effect. Judgment may be entered on the arbitrator's award in any court having jurisdiction.

{{/IF\_customer\_not\_in\_US}}

4\. Fees

Fees. You will pay all fees specified in Order Forms. Except as otherwise specified herein or in an Order Form, (i) fees are based on Services and Content subscriptions purchased and not actual usage, (ii) payment obligations are non-cancelable and fees paid are non-refundable, and (iii) quantities purchased cannot be decreased during the relevant subscription term.

The `customer_not_in_US` value is false.

2\. Arbitration

Any dispute or controversy arising under or in connection with this Agreement shall be settled exclusively by arbitration in accordance with the rules of the American Arbitration Association then in effect. Judgment may be entered on the arbitrator's award in any court having jurisdiction.

3\. Fees

Fees. You will pay all fees specified in Order Forms. Except as otherwise specified herein or in an Order Form, (i) fees are based on Services and Content subscriptions purchased and not actual usage, (ii) payment obligations are non-cancelable and fees paid are non-refundable, and (iii) quantities purchased cannot be decreased during the relevant subscription term.