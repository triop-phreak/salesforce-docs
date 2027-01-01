---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 850a2d94e32edaa9e011fdcd7747b4375c3d70c591cb9cfa1877b4615e49126e
title: Upgrade Communications, Media, and Energy Applications Package to Winter '26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cme_upgrade_communications_media_and_energy_applications_package_to_winter_26.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cme_upgrade_communications_media_and_energy_applications_package_to_winter_26.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8528ffc65c711ed99f886e632c02c28c93cc26593907119aa0af435bf77bf176
description: Use the instructions in these topics to upgrade any release of Industries CME since Winter '18 directly to Winter '26. If you’re looking for installation links for previous versions, contact Salesforce Customer Support for help.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Upgrade Communications, Media, and Energy Applications Package to Winter '26

Use the instructions in these topics to upgrade any release of Industries CME since Winter '18 directly to Winter '26. If you’re looking for installation links for previous versions, contact Salesforce Customer Support for help.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69961e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69961e69 ">To upgrade the CME Applications package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69961e69 "><a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_admin_all_250846.htm&amp;type=5&amp;language=en_US" target="_blank"><u>All CPQ Admin permissions </u></a></td>

          </tr>
        </tbody>
      </table>

When upgrading to a release, upgrade to the latest patch package for that release. For example, when upgrading to the Spring '22 release, upgrade to the latest patch available for Spring '22. For a list of the patches and their package information, see [Salesforce Industries Communications, Media, and Energy Patch Links.](https://help.salesforce.com/s/articleView?id=ind.comms__salesforce_industries_communications__media__and_energy_package_links.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note If you've updated to the latest patch package, you must redeploy the Flexcard components, cpqAttributeConfigFieldsfilters and cpqConfigureCartChildProducts, for Omnistudio Standard runtime to complete the setup. For reference see, [Deploy Industries CPQ in LWC with Standard OmniStudio](https://help.salesforce.com/s/articleView?id=ind.comms_deploy_industries_cpq_in_lwc_with_omnistudio_enabled.htm&language=en_US).

If you're upgrading across multiple releases, follow any unique post-upgrade steps for each release. Say, you're upgrading from Spring '21 (230) to Spring '22 (236). In addition to running the post-upgrade steps for Spring '22, ensure that you also run any unique post-upgrade steps for releases Summer '21 (232) and Winter '22 (234).

1. Perform the steps in the [Pre-Upgrade](https://help.salesforce.com/s/articleView?id=ind.comms_cme_pre_upgrade_steps_for_winter_26.htm&release=264.0.0&type=5 "Perform the steps in this section to complete pre-upgrade tasks for Industries CME before you install the managed package.") topic to complete pre-upgrade tasks for Industries CME before you install the managed package.
2. Perform the steps in the [Upgrade](https://help.salesforce.com/s/articleView?id=ind.comms_cme_upgrade_steps_for_winter_26.htm&release=264.0.0&type=5 "You must install the Industries Applications package to upgrade to the latest generally available (GA) release for an existing sandbox or production org.") topic to install the Industries Applications package to upgrade to the latest generally available (GA) release for an existing sandbox or production org.
3. Perform the steps in the [Post-Upgrade](https://help.salesforce.com/s/articleView?id=ind.comms_cme_post_upgrade_steps_for_winter_26.htm&release=264.0.0&type=5 "Perform the steps in this section to complete upgrade tasks for Industries Communications, Media, and Energy after you have installed the managed package.") topic to complete upgrade tasks for Industries CME after you have installed the managed package.

- **[Pre-Upgrade Steps for Winter '26](https://help.salesforce.com/s/articleView?id=ind.comms_cme_pre_upgrade_steps_for_winter_26.htm&release=264.0.0&type=5)**  
    Perform the steps in this section to complete pre-upgrade tasks for Industries CME before you install the managed package.
- **[Upgrade Steps for Winter '26](https://help.salesforce.com/s/articleView?id=ind.comms_cme_upgrade_steps_for_winter_26.htm&release=264.0.0&type=5)**  
    You must install the Industries Applications package to upgrade to the latest generally available (GA) release for an existing sandbox or production org.
- **[Post-Upgrade Steps for Winter '26](https://help.salesforce.com/s/articleView?id=ind.comms_cme_post_upgrade_steps_for_winter_26.htm&release=264.0.0&type=5)**  
    Perform the steps in this section to complete upgrade tasks for Industries Communications, Media, and Energy after you have installed the managed package.