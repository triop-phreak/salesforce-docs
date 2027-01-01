---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9990db8070e19a9200b21d453b527b2d73568bc2de3d6724e318d1cf73cc87a
title: Import Warranty Claims Omnistudio Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warrantyclaims_omnistudio_components_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warrantyclaims_omnistudio_components_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b8e262f99f5c1bb2b5f700297d3adf508b448481d37bc12d4d733016de9bd2a
description: Import the Warranty Claim Omniscript and Flexcards from your system to your Salesforce org.
products:
  - Manufacturing
release: "264"
---
# Import Warranty Claims Omnistudio Components

Import the Warranty Claim Omniscript and Flexcards from your system to your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36456e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36456e63 ">To import Omnistudio components</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36456e63 ">Omnistudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

Export the Warranty Claim Omnistudio components from the Learning trial org to your system. See [Export Warranty Claims Omnistudio Components](https://help.salesforce.com/s/articleView?id=ind.mfg_warrantyclaims_omnistudio_components_export.htm&release=264.0.0&type=5 "The Warranty Claims prebuilt app includes various Omnistudio components. To use the Warranty Claim app in your Salesforce org, first export the Warranty Claim Omniscript and Flexcard from your Learning trial org to your system.").

1. Log in to the Salesforce org where you want to set up the Warranty Claim app.
2. From the App Launcher, find and select **Omnistudio**.
3. Import the WarrantyClaimDisplayUploadedFiles and WarrantyClaimDisplayPaymentDetails Flexcards.
    1. From the navigation menu, select **Omnistudio Datapacks**.
    2. Click **Import From** > **From File**.
    3. Click **File** and browse to select the required file.
    4. Click **Next**, and click **Next**.
    5. Click **Next**, and click **Activate Now**.
    6. Click **Next**, and click **Done**.
4. Import the Warranty Claims Omniscript and the related Omnistudio Data Mappers.
    1. From the navigation menu, select **Omniscript**.
    2. Click **Import**, and select the WarrantyClaimSampleApp.json file that you downloaded.
    3. Click **Next**, and click **Next**.
    4. Click **Next**, and click **Activate Now**.
    5. Click **Next**, and click **Done**.