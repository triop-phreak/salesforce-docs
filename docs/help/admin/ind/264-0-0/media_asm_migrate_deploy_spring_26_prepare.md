---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 922fa5cf36d57abd71ff84bd9855fd25e362f60c8f1f5580e4dd5ac926db668b
title: Prepare to Deploy Advertising Sales Management Spring '26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_migrate_deploy_spring_26_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_deploy_spring_26_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 941c74b6c16e314f91fc7246eda64cb0ea9699b02964d79e13bf8fd855838fa1
description: Complete these prerequisite steps to set up your target org before you deploy Advertising Sales Management.
products:
  - Media
release: "264"
---
# Prepare to Deploy Advertising Sales Management Spring '26

Complete these prerequisite steps to set up your target org before you deploy Advertising Sales Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46289e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46289e62 ">To access Media Cloud advanced features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46289e62 ">MediaCloudPlusRuntime</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46289e62 ">To create, read, update, and delete Flexcards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46289e62 ">Omnistudio Admin</td>

          </tr>
        </tbody>
      </table>

Before you deploy Advertising Sales Management Spring '26, perform these steps.

1. If you haven't signed up for automatic upgrades, then manually upgrade your target org to the latest Communications, Media, and Energy managed package.
    
    You can view the latest release version in the [Industries Communications, Media, and Energy Release Summary](https://help.salesforce.com/s/articleView?id=ind.comms_industries_communications__media_and_energy_release_summary.htm&language=en_US).
2. Install the [Alpha version of IDX Workbench](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index-alpha.html).
    
    Salesforce recommends that you use macOS with the Alpha version of IDX Workbench.
3. Make sure that your user prodile has all the required permission sets and permission set licenses to complete the Advertising Sales Management deployment.
4. Download a Advertising Sales Management Spring '26 YAML file based on whether you use Omnistudio for Managed Packages or Omnistudio:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d46289e136-option" id="d46289e140">Omnistudio for Managed Packages</th><td style="vertical-align:top;" headers="d46289e136-desc d46289e140"><a href="https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/asm_all_mp.yaml" target="_blank">YAML file</a></td></tr><tr class=""><th style="vertical-align:top;" headers="d46289e136-option" id="d46289e151">Omnistudio</th><td style="vertical-align:top;" headers="d46289e136-desc d46289e151"><a href="https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/asm_all_std.yaml" target="_blank">YAML file</a></td></tr></tbody></table>
    
    The YAML files contain the list of Advertising Sales Management components available in this release.
5. [Manually update the Remote Site Settings for Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.os_manually_update_remote_site_settings_for_flexcards_43272.htm&language=en_US).
6. (Optional) Set up advanced visualizations for account relationships. See [Actionable Relationship Center (ARC) in Media Cloud](https://help.salesforce.com/s/articleView?id=ind.media_asm_Actionable_Relationship_Center_ARC_in_Media_Cloud.htm&language=en_US).