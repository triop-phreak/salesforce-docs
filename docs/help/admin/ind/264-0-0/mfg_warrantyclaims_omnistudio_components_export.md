---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 368f9e8b81ed690baf23e51d88d3bf53823311705a9e3dda92f50f25a7fdf99c
title: Export Warranty Claims Omnistudio Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warrantyclaims_omnistudio_components_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warrantyclaims_omnistudio_components_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 755f75f471d07737f02b1799d39c321ad41873ab09b663e2b89318709c0f1e3c
description: The Warranty Claims prebuilt app includes various Omnistudio components. To use the Warranty Claim app in your Salesforce org, first export the Warranty Claim Omniscript and Flexcard from your Learning trial org to your system.
products:
  - Manufacturing
release: "264"
---
# Export Warranty Claims Omnistudio Components

The Warranty Claims prebuilt app includes various Omnistudio components. To use the Warranty Claim app in your Salesforce org, first export the Warranty Claim Omniscript and Flexcard from your Learning trial org to your system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41555e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41555e63 ">To export Omnistudio components</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41555e63 ">Omnistudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. Log in to your [Learning trial org](https://help.salesforce.com/s/articleView?id=ind.mfg_learn_trial_orgs.htm&release=264.0.0&type=5 "Get hands-on experience with Manufacturing Cloud and Rebate Management in a full-featured trial experience. Trial orgs are intended for proof of concept and guided self-exploration. Trial orgs expire in 30 days.").
2. From the App Launcher, find and select **Omnistudio**.
3. Export the WarrantyClaimDisplayUploadedFilesWarranty and ClaimDisplayPaymentDetails Flexcards.
    1. From the navigation menu, select **Omnistudio DataPacks**.
    2. Select **WarrantyClaimSampleAppFlexcards Multipack**.
    3. Click **Download**.
    4. Click **Next**, and click **Next**.
    5. Click **Done**.
4. Export the Warranty Claim Omniscript and the related Omnistudio Data Mappers.
    1. From the navigation menu, select **Omniscripts**.
    2. Click ![Quick Action button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/quick_action.png) next to the Warranty Claim (Version 1) Omniscript, and select **Export**.
    3. Click **Next**, and click **Next**.
    4. Click **Done**.

Import the Warranty Claim Omnistudio components to your Salesforce org. See [Import Warranty Claims Omnistudio Components](https://help.salesforce.com/s/articleView?id=ind.mfg_warrantyclaims_omnistudio_components_import.htm&release=264.0.0&type=5 "Import the Warranty Claim Omniscript and Flexcards from your system to your Salesforce org.").