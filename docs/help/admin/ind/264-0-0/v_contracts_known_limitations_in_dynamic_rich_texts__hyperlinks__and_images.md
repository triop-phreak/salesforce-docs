---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0595d5114c42bda03332b181925482ec20d9ba99201988750df36256821640cc
title: Known Limitations in Dynamic Rich Texts, Hyperlinks, and Images
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_known_limitations_in_dynamic_rich_texts__hyperlinks__and_images.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_known_limitations_in_dynamic_rich_texts__hyperlinks__and_images.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd46f4a447e5c532f2830dd188451b3a6296f6ea910f3b9b8f4874913d085f6c
description: Here are some current limitations of Dynamic Rich Text, Hyperlinks, and Images during client-side document generation.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Known Limitations in Dynamic Rich Texts, Hyperlinks, and Images

Here are some current limitations of Dynamic Rich Text, Hyperlinks, and Images during client-side document generation.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74579e26">
            <p style="margin-bottom:0;">Type</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d74579e31">
            <p style="margin-bottom:0;">Known Limitations</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74579e26 ">
            <p style="margin-bottom:0;">Dynamic Rich Text</p>
          </td>
          <td data-label="Known Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d74579e31 ">
            <p>Doesn't support:</p>
            <ul>
              <li>
                <p>Microsoft PowerPoint.</p>
              </li>
              <li>
                <p>Images inside a rich text field.</p>
              </li>
              <li>
                <p>Copy and paste content into a rich text field. You've to manually enter the content.</p>
              </li>
              <li>
                <p>RTB tokens in non-formatted clauses for Salesforce Industries.</p>
              </li>
              <li>
                <p>RTB tokens within bullets in a document template.</p>
              </li>
              <li>
                <p>User-input text that contains special characters such as less-than (&lt;) and greater-than (&gt;) signs. These characters are interpreted as HTML tags, or errors.</p>
              </li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74579e26 ">
            <p style="margin-bottom:0;">Dynamic Hyperlinks</p>
          </td>
          <td data-label="Known Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d74579e31 ">
            <p>Doesn't support:</p>
            <ul>
              <li>
                <p>Hyperlink format, such as a blue color in the generated .pdf file.</p>
              </li>
            </ul>
          </td>
        </tr>
        <tr class="">
          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d74579e26 ">
            <p style="margin-bottom:0;">Dynamic Images</p>
          </td>
          <td data-label="Known Limitations" class="slds-cell-wrap" style="vertical-align:top;" headers="d74579e31 ">
            <p>Doesn't support:</p>
            <ul>
              <li>
                <p>Image rotation in .docx and .pptx files.</p>
              </li>

              <li>
                <p>Image stored in external repositories.</p>
              </li>

              <li>
                <p>Loopover images in .pptx document templates.</p>
              </li>

              <li>
                <p>Image size greater than 2.5 MB.</p>
              </li>

              <li>
                <p>Images stored in multiple repositories to render in the same
                  generated document.</p>
              </li>

              <li>
                <p>Image URLs in the dynamic image field. </p>
                <p>Note: Omnistudio Data Mappers can't pass the image URL for an
                  image. You must provide the sObject Id or the name of the
                  image in the image field.</p>
              </li>

            </ul>
          </td>
        </tr>
      </tbody>
    </table>