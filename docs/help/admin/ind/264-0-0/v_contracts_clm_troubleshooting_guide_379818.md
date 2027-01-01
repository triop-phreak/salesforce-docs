---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2878734aa0b89efe26ee1b0b20a618430630651d91f4b046f333175ad5cefa1a
title: VCLM and DocGen Troubleshooting Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_clm_troubleshooting_guide_379818.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_clm_troubleshooting_guide_379818.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2960ec7d39c3b823bc29558dfa652b5ee1b8e7f653bd4dabd6053d2fc8e60e35
description: Tips for troubleshooting user access and permissions.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# VCLM and DocGen Troubleshooting Reference

Tips for troubleshooting user access and permissions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23862e38">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23862e41">What It Means</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d23862e44">How to Fix It</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d23862e38 ">Document generation process (DGP) request failed and document
              isn't generated.</td>

            <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d23862e41 ">When a DocumentGenerationProcess record fails, it doesn't resume
              automatically. The record stays in your org as a record of the
              request.</td>

            <td data-label="How to Fix It" class="slds-cell-wrap" style="vertical-align:top;" headers="d23862e44 ">
              <p>There are two ways to fix this:</p>
              <ul>
                <li>Create a new record: Create a record from the same source
                  that created the original request, such as a trigger,
                  Integration Procedure, Omniscript, Screen flow, or
                  Apex.</li>

                <li>Clone the failed record: Use this if the input is correct
                  and the root cause is resolved. Cloning preserves the input
                  values and retries the request. For Apex cloning code, see <a href="https://help.salesforce.com/s/articleView?id=ind.sf_docgen_resolve_failed_docgen_request.htm&amp;type=5&amp;language=en_US" target="_blank">Resolve a Failed Document Generation Request</a>.
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d23862e38 ">The error "Failed while making http call to:
              UpdateDocumentGenerationResult with response status code: 403.
              Reason: ContentVersion creation failed. : Invalid sharing type V"
              appears when a user tries to generate a document using server-side
              document generation.</td>

            <td data-label="What It Means" class="slds-cell-wrap" style="vertical-align:top;" headers="d23862e41 ">The user has the <strong class="uicontrol">Query Non Vetoed Files</strong> app permission enabled. This permission blocks document generation.</td>

            <td data-label="How to Fix It" class="slds-cell-wrap" style="vertical-align:top;" headers="d23862e44 ">Remove the <strong class="uicontrol">Query Non Vetoed Files</strong>
              permission from each permission set, permission set group, or
              profile that grants it to the user. To find these, from Setup open
              the user's record page, and click <strong class="uicontrol">View
                Summary</strong>. Search for <strong class="uicontrol">Query Non Vetoed
                Files</strong> and use <strong class="uicontrol">Access Granted
                By</strong> drop down to find each permission set, permission
              set group, or profile that grants it. Disable the <strong class="uicontrol">Query
                Non Vetoed Files</strong> permission and then retry
              generating the document. See knowledge article <a href="https://help.salesforce.com/s/articleView?id=004517924&amp;type=1&amp;language=en_US" target="_blank">Understanding the "Query Non
                Vetoed Files" Permission and Salesforce File Access
                Issues</a>.</td>

          </tr>
        </tbody>
      </table>

- **[Why Do I See a License Required Error?](https://help.salesforce.com/s/articleView?id=ind.v_contracts_why_do_i_see_a_license_required_error__379825.htm&release=264.0.0&type=5)**  
    If you see a license required error message when you try to perform an action in the org that is part of a managed package, such as generate documents, run Omniscripts, create Omnistudio Data Mappers and so forth, check if the managed package license is assigned to you.
- **[Why Can’t I View Contract Documents Generated by Another User?](https://help.salesforce.com/s/articleView?id=ind.v_contracts_why_cant_i_view_contract_documents_generated_by_another_user.htm&release=264.0.0&type=5)**  
    By default, from the Files tab, you can only view the documents you generated or the documents that are shared with you. To allow other users to view the documents generated by you, there are a few workarounds. You can share a document with a specific user, or provide a profile or user access to the Vlocity Document Template Library to view all the generated documents in the library.
- **[Limitations in Vlocity Contract Lifecycle Management](https://help.salesforce.com/s/articleView?id=ind.v_contracts_limitations_in_vlocity_contract_lifecycle_management.htm&release=264.0.0&type=5)**  
    Here's a list of known limitations in Vlocity Contract Lifecycle Management.
- **[Why Can’t I Access the Industry DocGen Runtime Service?](https://help.salesforce.com/s/articleView?id=ind.v_contracts_troubleshooting_docgen_runtime_service.htm&release=264.0.0&type=5)**  
    An error appears during document generation if you don’t have access to the Industry DocGen Runtime Service. This issue occurs when the required managed package license for Industry Document Generation isn’t assigned. When you assign the managed package license, Salesforce grants the required permissions automatically, and no additional permission sets are required for document generation.