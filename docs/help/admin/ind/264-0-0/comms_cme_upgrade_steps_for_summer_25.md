---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 26320af64d8b89a61b252e3aaa1dfc5d57fe1587ce0ecc2c5a953683cc45ce3f
title: Upgrade Steps for Summer '25
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cme_upgrade_steps_for_summer_25.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cme_upgrade_steps_for_summer_25.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04605cfb855d5e2d9b72b75a9f7ef8da95d666066555a48cbd8850162448ae14
description: You must install the Industries Applications package to upgrade to the latest generally available (GA) release for an existing sandbox or production org.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Upgrade Steps for Summer '25

You must install the Industries Applications package to upgrade to the latest generally available (GA) release for an existing sandbox or production org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d371344e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d371344e69 ">To upgrade the CME Applications package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d371344e69 "><a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_admin_all_250846.htm&amp;type=5&amp;language=en_US" target="_blank"><u>All CPQ Admin permissions </u></a></td>

          </tr>
        </tbody>
      </table>

For Order Management Plus customers, part of upgrade planning requires a discussion between the customer, Engineering, and Services and Support to determine what package to upgrade to and to ensure all required fixes on the current release are implemented in the target release.

1. Click the installation URL for the major release package.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
              <col style="width:14.285714285714285%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d371344e127">
                  <p style="margin-bottom:0;">Release</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d371344e133">
                  <p style="margin-bottom:0;">Version</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d371344e139">
                  <p style="margin-bottom:0;">Date</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d371344e145">
                  <p style="margin-bottom:0;">Installation URL</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d371344e151">
                  <p style="margin-bottom:0;">Release Notes</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d371344e158">
                  <p style="margin-bottom:0;">Installation Instructions</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d371344e164">
                  <p style="margin-bottom:0;">Upgrade Instructions</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Release" class="slds-cell-wrap" style="vertical-align:top;" headers="d371344e127 ">Summer '25</td>

                <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d371344e133 ">256</td>

                <td data-label="Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d371344e139 ">April 7, 2025</td>

                <td data-label="Installation URL" class="slds-cell-wrap" style="vertical-align:top;" headers="d371344e145 ">
                  <p>
                    <a href="https://login.salesforce.com//packaging/installPackage.apexp?p0=04t5c000001ZbPWAA0" target="_blank">Production Package</a>
                  </p>
                  <p style="margin-bottom:0;">
                    <a href="https://test.salesforce.com//packaging/installPackage.apexp?p0=04t5c000001ZbPWAA0" target="_blank">Sandbox Package</a>
                  </p>
                </td>

                <td data-label="Release Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d371344e151 ">
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=release-notes.rn_communications_cloud.htm&amp;language=en_US" target="_blank">Communications Summer '25</a>
                  </p>
                  <p>
                    <a href="https://help.salesforce.com/s/articleView?id=release-notes.rn_media_cloud.htm&amp;language=en_US" target="_blank">Media Summer '25</a>
                  </p>
                  <p style="margin-bottom:0;">
                    <a href="https://help.salesforce.com/s/articleView?id=release-notes.rn_energy_and_utilities_cloud.htm&amp;language=en_US" target="_blank">Energy and Utilities Cloud Summer '25</a>
                  </p>
                </td>

                <td data-label="Installation Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d371344e158 ">
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_installation_guide_for__salesforce_industries_communications__media__and_energy.htm&amp;language=en_US" target="_blank">Installation Guide for ​Salesforce Industries Communications, Media, and
                    Energy</a>
                </td>

                <td data-label="Upgrade Instructions" class="slds-cell-wrap" style="vertical-align:top;" headers="d371344e164 ">
                  <a href="https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_guide_for_salesforce_industries_communications_media_and_energy.htm&amp;language=en_US" target="_blank">Upgrade Guide for ​Salesforce Industries Communications,
                    Media, and Energy</a>
                </td>

              </tr>
            </tbody>
          </table>
    
    You can also open the org you are upgrading in a new incognito window in your browser. In Google Chrome, the command is File → New Incognito Window. This ensures that the upgrade process won’t interfere with other Salesforce orgs that you might have open in other browser windows.
    
    You can also right-click the Installation URL, select **Copy link address** from the context menu, and paste the bolded portion of the URL containing the package ID as shown in the example below after the domain name in your URL, replacing the rest of your URL.
    
    `https://login.salesforce.com/packaging/installPackage.apexp?p0=04t1J000000mAMe`
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    Before you install the package, make sure you have selected the correct product.
    
    Complete index of Industries CME package downloads, including patch releases:
    
    [Salesforce Industries Communications, Media, and Energy Patch Links.](https://help.salesforce.com/s/articleView?id=ind.comms__salesforce_industries_communications__media__and_energy_package_links.htm&language=en_US)
2. Select a Salesforce install option. Salesforce recommends **Install for All Users**.
    
    If you selected **Install for Select Specific Profiles**, scroll down to the Select Specific Profiles section. Next to the user profiles that should have access to Industries Applications, change **No Access** to **Full Access**.
    
    This step maps preconfigured profiles to your existing profiles. Mapping profiles grants additive access to the new objects, page layouts, record types, and fields—it does not overwrite any existing access on your existing profiles. If you skip this step, you must manually configure your profiles. There is no post-install option to apply profiles; it must be done at this stage of installation.
    
    If you chose the wrong install setting, wait for the package installation to complete, then install the same package again using the correct install setting. When prompted to select Profiles, you will have the opportunity to set these manually again. Salesforce recommends installing for All Profiles and limiting Profile access post-upgrade.
3. Click **Upgrade**.
4. If you see the Approve Third Party Access window, select the option to grant access and click **Continue**.
    
    Salesforce Industries packages are large and take longer to install than Salesforce's timeout window allows.
5. Click **Done**.
    
    When the Salesforce Industries installation is finished, you will receive an email informing you that the upgrade was successful.
    
    You can check the progress of your deployment.
    
    1. Click **Setup**.
    2. Type Environments in the **Quick Find** field.
    3. From the search results, click **Deployment Status**.
        
        Once the deployment is complete, the status automatically turns green and the version number updates. You do not have to refresh your browser.