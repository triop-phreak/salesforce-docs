---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e24dd6c2c8e555ec385b3aa886311c17fa526885b226f1fc7f3cb059779022de
title: Differences Between Lightning and TinyMCE Rich Text Editors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_differences_between_lightning_and_tinymce_rich_text_editors.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_differences_between_lightning_and_tinymce_rich_text_editors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9ede68b9550b905a145bc37d9e1784a63703cdc1e54fb3eca92fb1a573e6998
description: Omnistudio integrates the TinyMCE editor in the standard designer and managed package designer. However, you can switch to Lightning Rich Text Editor, if needed. Review the key differences between these editors. Before implementing any use cases with the Lighting Rich Text Editor, contact Salesforce Customer Support.
products:
  - Omnistudio
release: "264"
---
# Differences Between Lightning and TinyMCE Rich Text Editors

Omnistudio integrates the TinyMCE editor in the standard designer and managed package designer. However, you can switch to Lightning Rich Text Editor, if needed. Review the key differences between these editors. Before implementing any use cases with the Lighting Rich Text Editor, contact Salesforce Customer Support.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:17.727272727272727%">
        <col style="width:44.09090909090909%">
        <col style="width:38.18181818181819%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d88054e38">Rich Text Editor Feature</th>
          <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d88054e41">Available in the TinyMCE Rich Text Editor?</th>
          <th scope="col" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" id="d88054e44">Available in the Lightning Rich Text Editor?</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">HTML source code</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">Yes</td>

          <td data-label="Available in the Lightning Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Write HTML of Text Block to Data JSON</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">Deprecated</td>

          <td data-label="Available in the Lightning Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">Unsupported</td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Merge fields to reference data JSON </td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">Yes</td>

          <td data-label="Available in the Lightning Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Link</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">Yes</td>

          <td data-label="Available in the Lightning Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">
            <p dir="ltr">Yes</p>
            <p style="margin-bottom:0;" dir="ltr">Can only link to public sites.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Images</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">
            <p dir="ltr">Yes</p><a name="os_differences_between_lightning_and_tinymce_rich_text_editors__ul_ytv_pcj_d2c"><!-- --></a>
            <ul id="os_differences_between_lightning_and_tinymce_rich_text_editors__ul_ytv_pcj_d2c">
              <li>Upload files and images to Salesforce documents (up to 1 MB). Files upload to the public
                Document Uploads folder and are set to Externally Available.</li>

              <li>Link to files and images from Documents.</li>

              <li>Omniscripts and Flexcards support all image file types by default. If set, the
                lightning-file-upload <code>accept</code> attribute filters file types in the user's
                file browser. If set, the “Don't allow HTML uploads as attachments or document records”
                security setting disallows <code>.svg</code> image files. See <a href="https://developer.salesforce.com/docs/component-library/bundle/lightning-file-upload/documentation" target="_blank">Lightning Web Component File Upload</a>. </li>

            </ul>
          </td>

          <td data-label="Available in the Lightning Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">
            <p dir="ltr">Yes</p><a name="os_differences_between_lightning_and_tinymce_rich_text_editors__ul_drg_tcj_d2c"><!-- --></a>
            <ul id="os_differences_between_lightning_and_tinymce_rich_text_editors__ul_drg_tcj_d2c">
              <li>Only supports pasting of images.</li>

              <li>Supports image size up to 1 MB. </li>

              <li>Support all image types except <code>.svg</code>. </li>

              <li>Custom URL, selecting an image from image list, alt text, and width and height aren’t
                supported.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Tables</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">Yes</td>

          <td data-label="Available in the Lightning Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">
            <p dir="ltr">Yes</p>
            <p style="margin-bottom:0;" dir="ltr">Only supports pasting of tables. Doesn’t support inserting and formatting
              tables.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Anchor</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">Yes</td>

          <td data-label="Available in the Lightning Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">
            <p dir="ltr">Yes</p>
            <p style="margin-bottom:0;" dir="ltr">Only supports pasting of anchors.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Horizontal Line</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">Yes</td>

          <td data-label="Available in the Lightning Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">
            <p dir="ltr">Yes</p>
            <p style="margin-bottom:0;" dir="ltr">Only supports pasting of horizontal lines.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Special characters</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">
            <p dir="ltr">Yes</p>
            <p style="margin-bottom:0;" dir="ltr">Note: When you want to use percentage inside the rich text editor, type
              <code>$Vlocity.Percent</code> instead of <code>%</code> to render the output
              properly.
            </p>
          </td>

          <td data-label="Available in the Lightning Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">
            <p dir="ltr">No</p>
            <p style="margin-bottom:0;" dir="ltr">String containing JSON, such as characters with {}, (), **, aren’t supported in
              text blocks for Flexcards.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Date and time formats</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">Yes</td>

          <td data-label="Available in the Lightning Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Bulleted list</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">Yes</td>

          <td data-label="Available in the Lightning Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Numbered List</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">
            <p dir="ltr">Yes</p>
            <p style="margin-bottom:0;" dir="ltr">Supports numbers, alphabets, and roman letters.</p>
          </td>

          <td data-label="Available in the Lightning Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">
            <p dir="ltr">Yes</p>
            <p style="margin-bottom:0;" dir="ltr">Supports only numbers</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Insert Smart Links to Salesforce Knowledge articles</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">Yes</td>

          <td data-label="Available in the Lightning Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Headers and footers</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">Yes</td>

          <td data-label="Available in the Lightning Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">
            <p dir="ltr">Yes</p>
            <p style="margin-bottom:0;" dir="ltr">Supports only pasting of headers and footers.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Fonts</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">
            <p dir="ltr">Yes</p>
            <p style="margin-bottom:0;" dir="ltr">Font size in pt (points).</p>
          </td>

          <td data-label="Available in the Lightning Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">
            <p dir="ltr">Yes</p>
            <p dir="ltr">Unsupported fonts are removed automatically.</p>
            <p style="margin-bottom:0;" dir="ltr">Font size in px (pixels).</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Fields (FlexCard)</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">
            <p dir="ltr">Yes</p>
            <p style="margin-bottom:0;" dir="ltr">Select fields or enter the field name in the {field name} format, such as
              <code>{Type}</code>.
            </p>
          </td>

          <td data-label="Available in the Lightning Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">
            <p style="margin-bottom:0;" dir="ltr">No</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Styles (FlexCard)</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">Yes</td>

          <td data-label="Available in the Lightning Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">
            <p style="margin-bottom:0;">No</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">
            <p dir="ltr">New Document</p>
            <p style="margin-bottom:0;" dir="ltr">(Clear existing data from the editor and add content from scratch)</p>
          </td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">Yes</td>

          <td data-label="Available in the Lightning Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">
            <p dir="ltr">Yes</p>
            <p style="margin-bottom:0;" dir="ltr">Use <strong>Clear All</strong>. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Blocks</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">
            <p dir="ltr">Yes</p>
            <p style="margin-bottom:0;" dir="ltr">The rich text editor adds an HTML div tag for each text section. To add a CSS
              class at the paragraph level, select a class from the Div picklist. </p>
          </td>

          <td data-label="Available in the Lightning Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">
            <p dir="ltr">Yes</p>
            <p style="margin-bottom:0;" dir="ltr">Supports only paragraphs.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Reset</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">Yes</td>

          <td data-label="Available in the Lightning Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Rich Text Editor Feature" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e38 ">Custom labels</td>

          <td data-label="Available in the TinyMCE Rich Text Editor?" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e41 ">
            <p dir="ltr">Yes</p>
            <p style="margin-bottom:0;" dir="ltr">Enter custom labels in the <code>{Label.customLabelName}</code> format. For
              example, to add a custom label for AccountName, enter
              <code>{Label.AccountName}</code>.
            </p>
          </td>

          <td data-label="Available in the Lightning Rich Text Editor?" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d88054e44 ">No</td>

        </tr>
      </tbody>
    </table>