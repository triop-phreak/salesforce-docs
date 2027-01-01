---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73bd6190d3bb5ac299985e558c860aa29dd46da55989c292a6e39515e78e1085
title: Import Product Registration OmniStudio Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_productregistration_omnistudio_components_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_productregistration_omnistudio_components_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 043f593df74e24ff2662d30f0f4ef4edbb5ec7c53766439cd7f53643e97d4537
description: Import the Product Registration OmniScript, FlexCard, Integration Procedures, and Omnistudio Data Mappers from your system to your Salesforce org.
products:
  - Manufacturing
release: "264"
---
# Import Product Registration OmniStudio Components

Import the Product Registration OmniScript, FlexCard, Integration Procedures, and Omnistudio Data Mappers from your system to your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113567e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113567e63 ">To import OmniStudio components</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113567e63 ">OmniStudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

Export the Product Registration OmniStudio components from the Learning trial org to your system. See [Export Product Registration OmniStudio Components](https://help.salesforce.com/s/articleView?id=ind.mfg_productregistration_omnistudio_components_export.htm&release=264.0.0&type=5 "The Product Registration prebuilt app is made up of various OmniStudio components. To use the Product Registration app in your Salesforce org, first export the Product Registration OmniScript, FlexCard, Integration Procedures, and Omnistudio Data Mappers from your Learning trial org to your system.").

1. Log in to the Salesforce org where you want to set up the Product Registration app.
2. From the App Launcher, find and select **OmniStudio**.
3. Import the AssetWarranties FlexCard.
    1. From the navigation menu, select **OmniStudio FlexCards**.
    2. Click **Import**, and select the AssetWarranties.json file that you downloaded.
    3. Click **Next**, and click **Next**.
    4. Click **Next**, and click **Activate Now**.
    5. Click **Next**, and click **Done**.
4. Import the Product Registration OmniScript and the related Data Mappers and Integration Procedures.
    1. From the navigation menu, select **OmniScript**.
    2. Click **Import**, and select the Product Registration.json file that you downloaded.
    3. Click **Next**, and click **Next**.
    4. Click **Next**, and click **Activate Now**.
    5. Click **Next**, and click **Done**.
5. Import the CalculateAdditionalAssetWarrantyEndDate Integration Procedure.
    1. From the navigation menu, select **OmniStudio Integration Procedure**.
    2. Click **Import**, and select the CalculateAdditionalAssetWarrantyEndDate.json file that you downloaded.
    3. Click **Next**, and click **Next**.
    4. Click **Next**, and click **Activate Now**.
    5. Click **Next**, and click **Done**.
6. Import the DREXGETProductInfo and DREXGetProductInfoUsingScanner Data Mappers.
    1. From the navigation menu, select **OmniStudio Data Mappers**.
    2. Click **Import**, and select the Omni Data Transformations Multipack.json file that you downloaded.
    3. Click **Next**, and click **Next**.
    4. Click **Next**, and click **Activate Now**.
    5. Click **Next**, and click **Done**.

#### See Also

- [Importing OmniScripts](https://help.salesforce.com/s/articleView?id=xcloud.os_importing_omniscripts.htm&type=5&language=en_US)