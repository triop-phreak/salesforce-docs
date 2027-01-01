---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6defe9ae21f9e8ab91a6bf802d7d5b7d086a71a6d1337b69b2ef83a8c83e1b7f
title: Configure Asset Viewer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configuring_asset_viewer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configuring_asset_viewer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1b3b54649f05bc6dacd55837649a637c1aef354197313ee9360ede08b6379fe
description: Asset Viewer is a powerful, configurable component built that use Flexcards and Integration Procedures. Add this component to your Account page to provide a comprehensive, interactive view of all assets. It shows records for both the primary account and all associated child accounts in a single location.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure Asset Viewer

Asset Viewer is a powerful, configurable component built that use Flexcards and Integration Procedures. Add this component to your Account page to provide a comprehensive, interactive view of all assets. It shows records for both the primary account and all associated child accounts in a single location.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d384895e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d384895e73 ">To Set Up Asset Viewer:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d384895e73 ">CME Managed Package</td>

          </tr>
        </tbody>
      </table>

Find the necessary setup, core functionalities, and advanced customization options for the Asset Viewer.

Before you begin, see [Install IDX Workbench](https://help.salesforce.com/s/articleView?id=ind.comms_install_idx_workbench_2.htm&language=en_US) to get the setup for Industries CPQ deployment, including Flexcards, Integration Procedures, and DataRaptor.

Ensure to import and activate the CPQ Flexcards related to Asset Viewer:

- cpqAssetViewerContainer
- cpqAssetViewerLineItem
- cpqAssetViewerChildLineItem
- cpqAssetViewerGroupLineItems
- cpqAdvancedSearchLineItem
- cpqAssetSearch
- cpqAssetViewerAdvancedSearch
- cpqAssetViewerSelectAllAssets
- cpqCartInlineChildPromoForAssetViewer
- cpqCartInlinePromoForAssetViewer
- cpqChangeOfPlanGroups

## Add Asset Viewer to your Account Page

1. From the App Launcher, find and select **Accounts**, and then click your Account name.
2. From the Setup, on the account page, select Edit Page from the dropdown.
3. Select any tab on this page and then click **Add Tab**. The page appears in this way:
    
    ![Custom Label](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/customlabel.png)
4. On the new tab, select the tab Label as **Custom** and fill in Asset Viewer under the Custom Label.
5. Save the changes.
6. From the Components, drag the **cpqAssetViewerContainer** a Flexcard component, under the new Asset Viewer tab.
7. Save the changes and activate the Asset Viewer.

## Customize the Asset Viewer

Adding New “Group By” Fields:

1. From App Launcher, find and select **OmniStudio Flexcards**.
2. Search for the **cpqAssetViewerContainer** Flexcard and create a version to edit.
3. On this Flexcard Designer page, click **Group by Input** component, and fill in these details.
    
    ```json
    {
        "label": "Quantity",
          "value": "Quantity"
    
    },
    {
         "label": "{Label.CPQOneTimeCharge}",
         "value": "shyam_dev_234__OneTimeCharge__c"
    }
    ```
4. The page appears as shown here:
    
    ![Customized Flexcard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/customizedflexcard.png)
5. Activate the new version of the Flexcard and see the changes on the Account page.