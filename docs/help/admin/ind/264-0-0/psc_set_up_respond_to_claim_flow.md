---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bbdd38f2825fd24c310c6eee82f84729c2d6ac0b6f3daf61840451e079e5f95
title: Set Up the Respond to Claim Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_respond_to_claim_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_respond_to_claim_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 240d3df126b4f5bfbd593555ac3fa3237b721eefce846b799d68a7d71b2c513e
description: Activate the Integration Procedures and the Omniscript guided flow that employer representatives use to verify claims and provide required information. Configure the custom setting that makes the flow available on your social insurance Experience Cloud site.
products:
  - Public Sector
release: "264"
---
# Set Up the Respond to Claim Flow

Activate the Integration Procedures and the Omniscript guided flow that employer representatives use to verify claims and provide required information. Configure the custom setting that makes the flow available on your social insurance Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11714e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11714e63 ">To activate Integration Procedures and Omniscripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11714e63 ">OmniStudio Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11714e63 ">To edit custom settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11714e63 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11714e63 ">To access the Benefit Recertification Flow custom setting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11714e63 ">Program and Benefit Management Access</td>

          </tr>
        </tbody>
      </table>

## Activate the Integration Procedures to Get Employee-Provided Information

1. From the App Launcher, find and select **Omnistudio Integration Procedures**.
2. Expand **SocialInsurance/CheckClaimResponseStatus**, and then select **CheckClaimResponseStatus (Version 1)**.
3. In the Structure panel, select **Procedure Configuration**.
4. Click **Activate Version**.
5. Repeat the steps to activate these Integration Procedures.
    - SocialInsurance/LoadEmployeeResponsesForVerification - LoadEmployeeResponsesForVerification (Version 1)
    - SocialInsurance/GetContentDocumentsForEmployeeFiles - GetContentDocumentsForEmployeeFiles (Version 1)

## Activate the Integration Procedure to Capture Employer Responses

1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
2. Make note of the namespace prefix for the Omnistudio package.
3. From the App Launcher, find and select **Omnistudio Integration Procedures**.
4. Expand **SocialInsurance/CreateIndividualApplicationForClaimResponse**, and then select **CreateIndividualApplicationForClaimResponse (Version 1)**.
5. At the bottom of the Structure panel, select **Save-Responses**.
6. In the Properties panel, confirm that the Remote Class is <Omnistudio-namspace-prefix>.StoreResponses. If necessary, edit it to include the namespace prefix for your installed Omnistudio package.
7. In the Structure panel, select **Procedure Configuration**.
8. Click **Activate Version**.

## Activate the Respond to Claim Omniscript

1. From the App Launcher, find and select **Omniscripts**.
2. Expand **SocialInsurance/RespondToClaim**, and then select **Respond to Claim (Version 1)**.
3. Click **Activate Version**.

## Make the Respond to Claim Flow Available to Employer Representatives

The Social Insurance Claim Flow custom setting determines the Omniscript guided flow that’s available to employer representatives when they respond to a claim on your Experience Cloud site. Update the custom setting to specify the type, subtype, and name of the Omniscript.

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. For Social Insurance Claim Flow, click **Manage**.
3. To specify the custom setting data for the first time, click **New**. To edit existing data, click **Edit**.
4. Specify these details about the Omniscript.
    1. For Language, enter English.
    2. For Subtype, enter RespondToClaim.
    3. For Type, enter SocialInsurance.
5. Save your changes.

Make sure to enable access to the Social Insurance Claim Flow custom setting in the profile that you set up for your Experience Cloud site users.