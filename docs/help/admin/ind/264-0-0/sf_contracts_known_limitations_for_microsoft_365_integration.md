---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dc54a963eb8497618360da41e071b2324fa7cf569c6679cee9539c8806240d2
title: Integration Limitations with Microsoft 365
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_known_limitations_for_microsoft_365_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_known_limitations_for_microsoft_365_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d57667c8cfbadd69084a518c8672b6c8f2800c3b6db132b0fae8e7f9d5952929
description: Keep these issues and workarounds in mind when you integrate Salesforce Contracts with Microsoft 365.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Integration Limitations with Microsoft 365

Keep these issues and workarounds in mind when you integrate Salesforce Contracts with Microsoft 365.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52920e40">Known Limitation</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52920e43">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52920e46">Resolution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Known Limitation" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e40 ">Clause alignment behavior</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e43 ">When a clause is inserted with left alignment, the content of the new clause is also left-aligned.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e46 ">Manually adjust the clause alignment . Modifying the alignment doesn’t affect the clause reference.</td>

          </tr>
          <tr class="">
            <td data-label="Known Limitation" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e40 ">Image insertion issue</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e43 ">When attempting to insert a document clause with a cropped image into a Microsoft 365 document, the image isn't added because there is no image source (src) in the formatted content.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e46 ">To move an image from a document clause to a Microsoft 365 document, copy and paste it directly into the document.</td>

          </tr>
          <tr class="">
            <td data-label="Known Limitation" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e40 ">Metadata processing issue</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e43 ">
              <p>Attempting to save more than 200 records in a single API call results in a metadata failure with the error message </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>ExternalDocumentException</code></pre>
              <p style="margin-bottom:0;">.</p>
            </td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e46 ">Submit fewer than 200 records in an API call.</td>

          </tr>
          <tr class="">
            <td data-label="Known Limitation" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e40 ">Download for External Review button issue</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e43 ">The presence of shapes or text boxes in the contract document results in the Download for External Review button failing to load.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e46 ">Omit shapes and text boxes from the contract document.</td>

          </tr>
          <tr class="">
            <td data-label="Known Limitation" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e40 ">Microsoft Word and Microsoft 365 editor feature parity issue</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e43 ">
              <ul>
                <li>If the template is created in Microsoft Word, you can't edit tokens in the
                  document template footer in Microsoft 365 editor.</li>

                <li>If the document template or contract document includes images from nonpublic
                  domains—that is, copyrighted images—then you can't edit the files.</li>

                <li>If you attempt to loop over anchor boxes within the Microsoft 365 editor, it
                  isn't supported.</li>

                <li>If you insert richtext tokens into the document footer, Microsoft 365 editor
                  converts them into images during document generation, making them uneditable and
                  incompatible.</li>

              </ul>
            </td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e46 ">Create the document template in the Microsoft 365 editor.</td>

          </tr>
          <tr class="">
            <td data-label="Known Limitation" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e40 ">Tab key usage causes content to lock in Microsoft 365 editor</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e43 ">
              <p>When you press the tab key to add extra spacing within sections or clauses, it
                causes the Microsoft 365 editor to lock those areas. This results in two key issues: </p>
              <ul>
                <li>Static text becomes uneditable unless Track Changes is enabled. </li>

                <li>Clauses can't be inserted into locked sections during document editing.</li>

              </ul>
              <p style="margin-bottom:0;">This behavior is due to how the editor handles tab characters within content
                controls.</p>
            </td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e46 ">To prevent this issue, avoid using the Tab key inside sections or clauses. To
              maintain spacing or indentation, press the space-bar multiple times instead of using
              the Tab key. This ensures content remains editable and clauses can be inserted
              without enabling Track Changes.</td>

          </tr>
          <tr class="">
            <td data-label="Known Limitation" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e40 ">Section name formatting not applied when locked</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e43 ">When a section is inserted into a document, the section name is enclosed within
              a locked content control to prevent manual changes. However, in the Microsoft 365
              editor, you can still modify font styles and formatting inside these locked
              controls. This leads to inconsistencies in how section headers appear across
              documents.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e46 ">To prevent this issue, avoid making formatting changes to section names when
              using the Microsoft 365 editor. </td>

          </tr>
          <tr class="">
            <td data-label="Known Limitation" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e40 ">Document view and PDF output don’t match</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e43 ">When editing documents by using Microsoft 365 editor, the formatting may differ
              from the final PDF output. This is noticeable when the “Don’t add spaces between
              paragraphs of the same style” paragraph setting is enabled. Microsoft 365 editor and
              Microsoft Word render this setting differently, and the PDF reflects the Microsoft
              Word formatting.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e46 ">To prevent this issue, don’t enable the Don’t add spaces between paragraphs of
              the same style option while editing in the Microsoft 365 editor. This ensures
              consistent formatting between the editor and the generated PDF.</td>

          </tr>
          <tr class="">
            <td data-label="Known Limitation" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e40 ">Microsoft 365 Word editor document source compatibility</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e43 ">Microsoft 365 Word editor only supports documents that are created using
              Microsoft 365 or Microsoft Word. Documents created by using other tools, such as
              Google Docs, might not be fully compatible and can result in editing or rendering
              issues within the Microsoft 365 editor.</td>

            <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d52920e46 ">Create all document templates and contract documents by using Microsoft 365
              Word or Microsoft Word.</td>

          </tr>
        </tbody>
      </table>