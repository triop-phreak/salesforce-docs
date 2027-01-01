---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb14bdc4b50951a6e11ee4d3b3ae384fb45eae40b04aa12c00658dd2b9518ddf
title: Salesforce Document Generation Troubleshooting Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_troubleshooting_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_troubleshooting_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60ebb51788f372f17d56a12f72a18880b33ab77b89c71017a4edfbe9df2a64c6
description: Use this table to identify common issues with Salesforce Document Generation, what they mean, and how to fix them.
products:
  - Salesforce Document Generation
release: "264"
---
# Salesforce Document Generation Troubleshooting Reference

Use this table to identify common issues with Salesforce Document Generation, what they mean, and how to fix them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Enterprise</strong>, <strong class="uicontrol">Unlimited</strong>, and <strong class="uicontrol">Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7965e70">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7965e73">What It Means</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7965e76">How to Fix It</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e70 "> We couldn't generate the document. &lt;recordId&gt; + Invalid XML pseudo-attribute
              'version' value '</td>

            <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e73 ">An RTB_ token in the .docx template is wrapped inside a text box, which generates invalid XML and prevents the document from being created.</td>

            <td data-label="How to Fix It" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e76 ">Open the .docx template in Microsoft Word, locate the RTB_ tokens, remove any
              surrounding text boxes, and place the token directly in the document body. Save and try
              again. If the issue persists, contact Salesforce support.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e70 "> We couldn't generate the document. Could not generate document: Scope parser
              execution failed. Try again or ask your Salesforce admin for help.</td>

            <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e73 ">The tokenData passed to DocGen contains a null value within a nested array or object.
              DocGen can’t process null values in nested token data structures. The issue isn’t caused by
              JSON payload size. This error can occur even if document generation previously
              worked.</td>

            <td data-label="How to Fix It" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e76 ">Inspect the tokenData passed to the document generation call, identify any null values
              in nested arrays or objects, and remove or replace them with empty string before trying
              again. If the issue persists, contact Salesforce support.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e70 ">We couldn't generate the document. &lt;recordId&gt; + Cannot invoke
              "com.groupdocs.conversion.internal.c.a.w.zzJS.zzwE()" because "" is null. Try again or ask
              your Salesforce admin for help.</td>

            <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e73 ">The document template file contains comments. Salesforce Document Generation can't
              process template files that contain comments.</td>

            <td data-label="How to Fix It" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e76 ">Open the document template in Microsoft Word, delete all comments, and save the file.
              Re-upload the document template and try generating the document. If the issue persists,
              contact your Salesforce account executive.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e70 ">Bullet points in a document template render correctly when the template is created and
              used on a Mac. However, if the same template is downloaded and edited on Windows, bullet
              points display as hollow boxes when the edited template is used for document
              generation.</td>

            <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e73 ">The document template DOCX file doesn't have fonts embedded, causing bullet point
              characters to render incorrectly across operating systems.</td>

            <td data-label="How to Fix It" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e76 ">
              <ul>
                <li>Open the document template in Microsoft Word on Windows.</li>

                <li>Go to File &gt; Options &gt; Save.</li>

                <li>Under Preserve fidelity when sharing this document:
                  <ul>
                    <li>Select <strong class="uicontrol">Embed fonts in the file</strong>.</li>

                    <li>Clear <strong class="uicontrol">Embed only the characters used in the document
                        (best for reducing file size)</strong>.</li>

                    <li>Clear <strong class="uicontrol">Do not embed common system fonts</strong>.</li>

                  </ul>

                </li>

                <li>Click <strong class="uicontrol">OK</strong> and save the file.</li>

                <li>Retry document generation. If the issue persists, contact Salesforce support.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e70 ">Could not generate document: Multi error</td>

            <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e73 ">The document template .docx file has comments enabled, or a table in the template has
              improper font effects.</td>

            <td data-label="How to Fix It" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e76 ">Open the document template in Microsoft Word and remove all comments. To check a
              table, select it and press Cmd+D (Mac) or Ctrl+D (Windows). Under Effects, if any option
              shows a minus sign (-), the table has improper font effects. Delete the table and recreate
              it.</td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e70 ">Document generation process (DGP) request failed and document isn't generated.</td>

            <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e73 ">When a DocumentGenerationProcess record fails, it doesn't resume automatically. The
              record stays in your org as a record of the request.</td>

            <td data-label="How to Fix It" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e76 ">
              <p>There are two ways to fix this:</p>
              <ul>
                <li>Create a new record: Create a record from the same source that created the original
                  request, such as a trigger, Integration Procedure, Omniscript, Screen flow, or Apex.</li>

                <li>Clone the failed record: Use this if the input is correct and the root cause is
                  resolved. Cloning preserves the input values and retries the request. For Apex cloning
                  code, see <a href="https://help.salesforce.com/s/articleView?id=ind.sf_docgen_resolve_failed_docgen_request.htm&amp;type=5&amp;language=en_US" target="_blank">Resolve a Failed Document Generation Request</a>.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e70 ">The error "Failed while making http call to: UpdateDocumentGenerationResult with
              response status code: 403. Reason: ContentVersion creation failed. : Invalid sharing type V"
              appears when a user tries to generate a document using server-side document
              generation.</td>

            <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e73 ">The user has the <strong class="uicontrol">Query Non Vetoed Files</strong> app permission enabled. This permission blocks document generation.</td>

            <td data-label="How to Fix It" class="slds-cell-wrap" style="vertical-align:top;" headers="d7965e76 ">Remove the <strong class="uicontrol">Query Non Vetoed Files</strong> permission from each
              permission set, permission set group, or profile that grants it to the user. To find these,
              from Setup open the user's record page, and click <strong class="uicontrol">View Summary</strong>.
              Search for <strong class="uicontrol">Query Non Vetoed Files</strong> and use <strong class="uicontrol">Access Granted
                By</strong> drop down to find each permission set, permission set group, or profile that
              grants it. Disable the <strong class="uicontrol">Query Non Vetoed Files</strong> permission and then
              retry generating the document. See knowledge article <a href="https://help.salesforce.com/s/articleView?id=004517924&amp;type=1&amp;language=en_US" target="_blank">Understanding the "Query Non Vetoed Files" Permission and Salesforce File
                Access Issues</a>.</td>

          </tr>
        </tbody>
      </table>

- **[Resolve a Failed Document Generation Request](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_resolve_failed_docgen_request.htm&release=264.0.0&type=5)**  
    When your document generation process (DGP) request fails, Salesforce doesn't retry it automatically. Create a new record or clone the failed DocumentGenerationProcess record to generate the document.