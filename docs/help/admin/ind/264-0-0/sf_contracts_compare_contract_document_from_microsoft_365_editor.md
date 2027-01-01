---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 137c3f42eaa111377bbe01b9054adc6953cfa32ce3b4251f55b35e24561a20eb
title: Compare Two Versions of a Contract Document from the Microsoft 365 Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_compare_contract_document_from_microsoft_365_editor.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_compare_contract_document_from_microsoft_365_editor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a6996aeddf71bf9417152712ee885f8911243c0fecef1be78ec1e22cf62b899
description: Compare contract document versions directly from the Microsoft 365 editor during negotiations. Check out a document version, open the Salesforce Contracts Connector add-in, select the version to compare against, and review highlighted changes.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Compare Two Versions of a Contract Document from the Microsoft 365 Editor

Compare contract document versions directly from the Microsoft 365 editor during negotiations. Check out a document version, open the Salesforce Contracts Connector add-in, select the version to compare against, and review highlighted changes.

- The Compare Contract Versions Enabled contract type config is created, and its value is set to Yes.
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d25841e86">USER PERMISSIONS NEEDED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d25841e86 "> To compare contract document versions:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25841e86 "> Microsoft 365 Word User</td>
          </tr>
        </tbody>
      </table>

1. Check Out the contract document version by using the Modify Contract in Microsoft 365 Editor option.
    
    A draft contract document version is created.
2. From the Home tab, open the Salesforce Contracts for Word add-in.
3. Click **…** and then select **Compare Contracts**.
    
    ![Compare Contracts options on the Microsoft 365 editor.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_compare_contracts_2.png)
    
    The Selected Contract Version section shows the last checked-in document version, for example, version 6. The draft checkout version, for example, version 7, is selected by default in the Compare With dropdown.
4. In the **Compare With** dropdown, select the document version that you want to compare against; for example, version 5.
    
    The right panel shows the selected version for comparison.
5. Turn on Show Differences.
    
    Version comparison is a resource-intensive operation and may take some time. Make sure you’ve selected the appropriate contract version for comparison.
    
    The system compares the two versions of the contract document and shows the differences in a new document on the right panel. It highlights the content edited, added, or deleted compared to the base version, which is document version 7.
6. To close the comparison window, click **Cancel**.

**See Also**

[Create Contract Type Config to Compare Contract Versions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_contract_type_config_compare_contract_versions.htm&release=264.0.0&type=5 "To enable existing customers to compare contract versions, create the Compare Contract Versions Enabled setting in the contract type configuration and set its value to Yes. For new customers, this setting is pre-configured, but its default value is set to No. You must set it to Yes to compare contract versions.")

[Compare Two Versions of a Contract Document from the Contract Record Page](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_compare_contract_document_from_the_record_page.htm&release=264.0.0&type=5 "Use the Compare Contracts feature to analyze differences between document versions. You get a clear, side-by-side comparison of the modifications, including edits, additions, and deletions.")