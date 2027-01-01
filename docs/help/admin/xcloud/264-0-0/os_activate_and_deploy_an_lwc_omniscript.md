---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 652e12fbf856d77dc004b2f71d9d73911d420f9573c01dc894f1b2526b11c513
title: Activate and Deploy an LWC Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_activate_and_deploy_an_lwc_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_activate_and_deploy_an_lwc_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12e1cc8d5a0c81ccc12a610eb5bb95d227413e6be1fd315bf78c6e28557cef26
description: For the managed package runtime, activate and deploy Omniscripts to make them available to Experience sites, Lightning pages, custom LWCs, and Lightning tabs.
products:
  - Omnistudio
release: "264"
---
# Activate and Deploy an LWC Omniscript (Managed Package)

For the managed package runtime, activate and deploy Omniscripts to make them available to Experience sites, Lightning pages, custom LWCs, and Lightning tabs.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. In an Omniscript, click **Activate** to activate and deploy the Omniscript automatically.
2. (Optional) Click **Deactivate** and then **Activate** to redeploy the Omniscript and apply updates or resolve a deployment issue.
3. (Optional) In the Classic Designer only, if there is an issue with the deployment, redeploy the Omniscript by clicking **Deploy LWC** in the Script Configuration properties.
    
    Ensure that the Omniscript is active, and then click **Deploy LWC** to redeploy the Omniscript.
4. After deploying your Omniscript, launch it from one of these experiences:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221400e94">
                  <p style="margin-bottom:0;">Experience</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d221400e100">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d221400e94 ">
                  <p style="margin-bottom:0;">Lightning pages</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d221400e100 ">
                  <p style="margin-bottom:0;">Launch an Omniscript from a Lightning page the using Omniscript's
                    generated LWC, or the Vlocity LWC Omniscript Wrapper component.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d221400e94 ">
                  <p style="margin-bottom:0;">Experience pages</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d221400e100 ">
                  <p style="margin-bottom:0;">Launch an Omniscript from an Experience page using Omniscript's
                    generated LWC, or the Vlocity LWC Omniscript Wrapper component.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d221400e94 ">
                  <p style="margin-bottom:0;">Embedded inside of a custom component</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d221400e100 ">
                  <p style="margin-bottom:0;">Launch an Omniscript from a custom Lightning web component by
                    embedding the Omniscript's LWC.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Experience" class="slds-cell-wrap" style="vertical-align:top;" headers="d221400e94 ">
                  <p style="margin-bottom:0;">Off-Platform</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d221400e100 ">
                  <p style="margin-bottom:0;">Run Omniscripts off-platform using OmniOut. <span>Available beginning with Vlocity
                      Insurance and Health and Vlocity CME Summer ’20.</span>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
5. (Optional) If an error occurs when an Omniscript initially loads, in the Omniscript, click **Deactivate** and then **Activate** to redeploy the Omniscript.
6. (Optional) Map deployment errors using the Error Handling Framework. Available beginning with Vlocity Insurance and Health Winter ’20 and Vlocity CME Fall ’20 .
    
    Error Mapping Example:
    
    Original error
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/owc_deploy_error.png)
    
    Error Message Mapping a Path and Value to a new message
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/owc_deployment_error_mapping.png)
    
    New error message
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/owc_error_message.png)
7. (Optional) Click the dropdown arrow, and then click **Download LWC** to view the metadata for the Omniscript.

What’s next: [Add an LWC Omniscript to a Lightning or Experience Page (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_lwc_omniscript_to_a_lightning_or_experience_page.htm&release=264.0.0&type=5 "For the managed package runtime, add an Omniscript to a Lightning or Experience page by adding the Lightning web component generated when you activate an Omniscript.").