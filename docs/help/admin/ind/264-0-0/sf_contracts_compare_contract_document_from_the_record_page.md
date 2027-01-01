---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 880f10c5ee9d5a10342de257c1a85af02b42136099ef2af44959bfee30b82620
title: Compare Two Versions of a Contract Document from the Contract Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_compare_contract_document_from_the_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_compare_contract_document_from_the_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 869459b015244024db26d0b6cff3c73d89ee69f5e0f1f8494c368350b8d3f6f4
description: Use the Compare Contracts feature to analyze differences between document versions. You get a clear, side-by-side comparison of the modifications, including edits, additions, and deletions.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Compare Two Versions of a Contract Document from the Contract Record Page

Use the Compare Contracts feature to analyze differences between document versions. You get a clear, side-by-side comparison of the modifications, including edits, additions, and deletions.

- The Compare Contract Versions Enabled contract type config is created, and its value is set to Yes.
- The contract has at least two versions in DOCX format.
- The contract document versions you want to compare are checked in.
- The **Display alternative file previews** setting is enabled. This setting must be enabled to view the comparison preview, which uses JPG file previews. See [File Preview](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_files_preview_format.htm).

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Professional**, **Enterprise**, **Unlimited**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d33974e101">USER PERMISSIONS NEEDED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d33974e101 "> To compare contract document versions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33974e101 ">
              <p>CLM Admin</p>
              <p>OR</p>
              <p style="margin-bottom:0;">CLM Runtime User</p>
            </td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note Version comparison doesn't work if the document is downloaded using Download for External Review, and re-uploaded with the "externalReview\_" prefix. To resolve this, remove the prefix before uploading the document or use the standard Download icon.

1. Open a contract, click the **Documents** tab, and then click ![Expand View icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_compare_contracts_1.png).
    
    In the Console app, the contract view defaults to the expanded view.
2. Click **View Documents** and make sure that the .docx document is selected.
    
    If a .pdf file is selected, the Compare Contracts button is inactive.
3. Click **Compare Contracts**.
    
    The Selected Contract Version section shows the document version that you selected for comparison; for example, version 7.
4. In the Compare With dropdown, select the document version you want to compare against; for example, version 5.
    
    Version comparison is a resource-intensive operation. Wait for the system to generate the differences preview.
    
    The right panel loads the selected version for comparison.
5. Verify that you have selected the correct version, and then turn on Show Differences.
    
    The system compares the two versions of the contract document and shows the differences in a new document on the right panel. It highlights the content edited, added, or deleted compared to the base version, which in this instance is document version 7.
6. To close the comparison window, click **Cancel**.

**See Also**

[Create Contract Type Config to Compare Contract Versions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_contract_type_config_compare_contract_versions.htm&release=264.0.0&type=5 "To enable existing customers to compare contract versions, create the Compare Contract Versions Enabled setting in the contract type configuration and set its value to Yes. For new customers, this setting is pre-configured, but its default value is set to No. You must set it to Yes to compare contract versions.")

[Compare Two Versions of a Contract Document from the Microsoft 365 Editor](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_compare_contract_document_from_microsoft_365_editor.htm&release=264.0.0&type=5 "Compare contract document versions directly from the Microsoft 365 editor during negotiations. Check out a document version, open the Salesforce Contracts Connector add-in, select the version to compare against, and review highlighted changes.")