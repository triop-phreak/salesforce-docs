---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3b6fa7b820127c4e8df9cd2a317f0ed5fe5b55f419a73db17260d848969d3cb
title: Create Contract Type Config to Compare Contract Versions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_contract_type_config_compare_contract_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_contract_type_config_compare_contract_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22fd26ab70b798859233b1f5e462b278eec24d11da3d30f6570f6657ff7019cb
description: To enable existing customers to compare contract versions, create the Compare Contract Versions Enabled setting in the contract type configuration and set its value to Yes. For new customers, this setting is pre-configured, but its default value is set to No. You must set it to Yes to compare contract versions.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create Contract Type Config to Compare Contract Versions

To enable existing customers to compare contract versions, create the Compare Contract Versions Enabled setting in the contract type configuration and set its value to Yes. For new customers, this setting is pre-configured, but its default value is set to No. You must set it to Yes to compare contract versions.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d64329e78">USER PERMISSIONS NEEDED</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d64329e78 "> To create a contract type config:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64329e78 ">
              <p style="margin-bottom:0;">CLM Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Contract Type Config, and then select **Contract Type Config**.
2. Click **New**.
3. Enter the values for the compare contract versions contract type config.
    1. In Contract Type, select **Default** or any contract type that you prefer.
    2. In Usage Type, select **Document Setting**.
    3. In Config Type, select **Compare Contract Versions Enabled**.
    4. In Config Value, enter Yes.
4. Click **Create**.

**See Also**

[Comparing Contract Document Versions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_comparison_of_contract_document_versions.htm&release=264.0.0&type=5 "Compare a contract's current version with any previous version to identify differences introduced during redlining. The comparison highlights content modifications and table edits. Initiate comparisons from the contract record page or the Microsoft 365 editor.")