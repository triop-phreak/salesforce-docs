---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2616a31eb76e70c94766115c88a1d758064c98970307c18e20fdea01aaa759f8
title: Export Order Visibility OmniStudio Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_ordervisibility_export_omnistudio_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_export_omnistudio_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99a14c99c4913db7cae6d88e71c707a91957526febbe7bc2493351d141a0e5b3
description: The Order Visibility prebuilt app is made up of various OmniStudio components. To use the Order Visibility app in your Salesforce org, first export the Order Visibility OmniScript, FlexCard, Integration Procedures, and Omnistudio Data Mappers from your Learning trial org to your system.
products:
  - Manufacturing
release: "264"
---
# Export Order Visibility OmniStudio Components

The Order Visibility prebuilt app is made up of various OmniStudio components. To use the Order Visibility app in your Salesforce org, first export the Order Visibility OmniScript, FlexCard, Integration Procedures, and Omnistudio Data Mappers from your Learning trial org to your system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37294e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37294e63 ">To export OmniStudio components</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37294e63 ">OmniStudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Log in to your [Learning trial org](https://help.salesforce.com/s/articleView?id=ind.mfg_learn_trial_orgs.htm&release=264.0.0&type=5 "Get hands-on experience with Manufacturing Cloud and Rebate Management in a full-featured trial experience. Trial orgs are intended for proof of concept and guided self-exploration. Trial orgs expire in 30 days.").
2. From the App Launcher, find and select **OmniStudio**.
3. Export the OrderVisibilityOrderSearch FlexCard.
    1. From the navigation menu, select **OmniStudio FlexCards**.
    2. Select the OrderVisibilityOrderSearch (version 1) FlexCard.
    3. From the list view menu, click **Export**.
    4. Click **Next**, and click **Next**.
        
        ![The Review DataPack Export page for the OrderVisibilityOrderSearch flexcard.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/ordervisibility_flexcards.png)
    5. Click **Done**.
4. Export the OrderVisibilityCreateCase OmniScript and the related Data Mappers and Integration Procedure.
    1. From the navigation menu, select **OmniScripts**.
    2. Click ![Quick Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/quick_action.png) next to the OrderVisibilityCreateCase (Version 1) OmniScript, and select **Export**.
        
        ![The OmniScript page with the OrderVisibilityCreateCase omniscript highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/ordervisibility_omniscript.png)
    3. Click **Next**, and click **Next**.
    4. Click **Done**.
5. Export the FetchOrderDetailsAndOrderStatusValues Integration Procedure.
    1. From the navigation menu, select **OmniStudio Integration Procedure**.
    2. Click ![Quick Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/quick_action.png) next to the FetchOrderDetailsAndOrderStatusValues (Version 1) Integration Procedure, and select **Export**.
        
        ![The FetchOrderDetailsAndOrderStatusValues (Version 1) integration procedure highlighted on the OmniStudio Integration Procedure page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/ordervisibility_integrationprocedure.png)
    3. Click **Next**, and click **Next**.
    4. Click **Done**.

Import the Order Visibility OmniStudio components to your Salesforce org. See [Import Order Visibility OmniStudio Components](https://help.salesforce.com/s/articleView?id=ind.mfg_ordervisibility_import_omnistudio_components.htm&release=264.0.0&type=5 "Import the Order Visibility OmniScript, FlexCard, Integration Procedures, and Omnistudio Data Mappers from your system to your target Salesforce org.").