---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c5e1a4b1d1a3c364e707f1d941e03dc223d54cac81cde3fa9dbb1a171a95f05
title: Verify Vehicle Associated Asset Documents for Repossession
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_verify_asset_documents.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_verify_asset_documents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d149f367836dcfb4c2f080c5d08b96c7f7fb3a5c8cb8002f1cb4092c4bfc05a7
description: Confirm legal ownership of a repossessed vehicle by verifying its title document, optionally with AI-assisted data extraction.
products:
  - Automotive
release: "264"
---
# Verify Vehicle Associated Asset Documents for Repossession

Confirm legal ownership of a repossessed vehicle by verifying its title document, optionally with AI-assisted data extraction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53341e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53341e63 ">To verify title documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53341e63 ">Industries Repossession Management</td>

          </tr>
        </tbody>
      </table>

To use Save and Extract, enable AI-Powered Document Validation, which requires the Einstein for Automotive license (which turns on the AI-Powered Document Validation org permission) and Data Cloud. Save and Extract extracts and validates title-document data with AI, so you don't enter it manually. Also configure the document types, document categories, and document validation definition that title extraction uses, and assign the permission sets that title verification and extraction require. Industries Repossession Management lets specialists verify titles and run extraction. The Automotive Foundation User and Document Checklist permission sets are also prerequisites. For the full permission list, see [Permissions for Repossession Management](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_permissions.htm&type=5&language=en_US). This shared capability uses Einstein generative AI and Document AI, which consume credits. See [Collateral and Title Management for Repossession](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_collateral_title.htm&type=5&language=en_US).

1. On the Repossession record, select the **Collateral** tab.
2. Locate the vehicle, and on the **Associated Asset Documents** card, click **New**.
3. Select the Document Type and Document Category.
4. Upload the title document.
5. Submit the document.
    1. If AI-Powered Document Validation is enabled, click **Save and Extract**, review the extracted data, and then save.
    2. If it isn't enabled, click **Submit**.
6. Confirm that the document is listed on the Associated Asset Documents card with the correct status.

The validated title document is tracked on the Associated Asset Documents card; there's no separate verified-title record or card.