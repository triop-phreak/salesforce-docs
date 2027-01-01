---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16f56d4f9c0dc608a8f0b86926f81594a3e97e88ce68ec24c450f9899349c104
title: Import Order Visibility OmniStudio Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_ordervisibility_import_omnistudio_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_import_omnistudio_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2904ecc5937da918a7a80cad7a01ddc705580fd1c2a0600fd708bddf02bbb68
description: Import the Order Visibility OmniScript, FlexCard, Integration Procedures, and Omnistudio Data Mappers from your system to your target Salesforce org.
products:
  - Manufacturing
release: "264"
---
# Import Order Visibility OmniStudio Components

Import the Order Visibility OmniScript, FlexCard, Integration Procedures, and Omnistudio Data Mappers from your system to your target Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d74936e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74936e63 ">To import OmniStudio components</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74936e63 ">OmniStudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

Export the Order Visibility OmniStudio components from the Learning trial org to your system. See [Export Order Visibility OmniStudio Components](https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_export_omnistudio_components.htm&release=264.0.0&type=5 "The Order Visibility prebuilt app is made up of various OmniStudio components. To use the Order Visibility app in your Salesforce org, first export the Order Visibility OmniScript, FlexCard, Integration Procedures, and Omnistudio Data Mappers from your Learning trial org to your system.").

1. Log in to the Salesforce org where you want to set up the Order Visibility prebuilt app.
2. From the App Launcher, find and select **OmniStudio**.
3. Import the OrderVisibilityOrderSearch FlexCard.
    1. From the navigation menu, select **OmniStudio FlexCards**.
    2. Click **Import**, and select the OrderVisibilityOrderSearch.json file that you downloaded.
    3. Click **Next**, and click **Next**.
    4. Click **Next**, and click **Activate Now**.
    5. Click **Next**, and click **Done**.
4. Import the OrderVisibilityCreateCase OmniScript and the related Data Mappers and Integration Procedure.
    1. From the navigation menu, select **OmniScript**.
    2. Click **Import**, and select the OrderVisibilityCreateCase.json file that you downloaded.
    3. Click **Next**, and click **Next**.
    4. Click **Next**, and click **Activate Now**.
    5. Click **Next**, and click **Done**.
5. Import the FetchOrderDetailsAndOrderStatusValues Integration Procedure.
    1. From the navigation menu, select **OmniStudio Integration Procedure**.
    2. Click **Import**, and select the FetchOrderDetailsAndOrderStatusValues.json file that you downloaded.
    3. Click **Next**, and click **Next**.
    4. Click **Next**, and click **Activate Now**.
    5. Click **Next**, and click **Done**.