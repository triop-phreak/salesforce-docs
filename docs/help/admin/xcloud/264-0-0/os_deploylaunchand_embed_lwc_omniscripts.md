---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66aace347b4180c6c884547ca1e45ee220ad3407c595c6de2069bed9c1d384d4
title: Deploy, Launch, and Embed LWC Omniscripts (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_deploylaunchand_embed_lwc_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_deploylaunchand_embed_lwc_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2eaba2b5eed86063fccf8426c7d509b9fbda0af2ea78ba25a40673be4bd02b81
description: For the managed package runtime, deploy your Omniscript and launch it from an Experience page, Lightning page, custom LWC, or off-platform application.
products:
  - Omnistudio
release: "264"
---
# Deploy, Launch, and Embed LWC Omniscripts (Managed Package)

For the managed package runtime, deploy your Omniscript and launch it from an Experience page, Lightning page, custom LWC, or off-platform application.

Generate the Omniscript's Lightning web component by deploying your Omniscript. Add the generated LWC to Lightning pages, Experience pages, third-party applications, and custom LWCs to launch your Omniscripts.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Deploy your Omniscript.
2. After deploying your Omniscript, launch your Omniscript from one of these experiences: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d90938e51-option" id="d90938e55">
              <strong class="uicontrol">Lightning pages</strong>
            </th>

            <td style="vertical-align:top;" headers="d90938e51-desc d90938e55">Launch an Omniscript from a Lightning page using the Omniscript's
              generated LWC or the Vlocity LWC Omniscript Wrapper component.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d90938e51-option" id="d90938e67">
              <strong class="uicontrol">Experience pages</strong>
            </th>

            <td style="vertical-align:top;" headers="d90938e51-desc d90938e67">Launch an Omniscript from an Experience page using the Omniscript's
              generated LWC or the Vlocity LWC Omniscript Wrapper component.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d90938e51-option" id="d90938e79">
              <strong class="uicontrol">Embedded inside a custom component</strong>
            </th>

            <td style="vertical-align:top;" headers="d90938e51-desc d90938e79">Launch an Omniscript from a custom Lightning web component by embedding
              the Omniscript's LWC.</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d90938e51-option" id="d90938e91">
              <strong class="uicontrol">Off-Platform</strong>
            </th>

            <td style="vertical-align:top;" headers="d90938e51-desc d90938e91">
              <p>Run Omniscripts off-platform using OmniOut. <span>Available beginning with Vlocity
                  Insurance and Health and Vlocity CME Summer '20.</span>
              </p>
            </td>

          </tr>
        </tbody></table>

- **[Activate and Deploy an LWC Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_activate_and_deploy_an_lwc_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, activate and deploy Omniscripts to make them available to Experience sites, Lightning pages, custom LWCs, and Lightning tabs.
- **[Launch LWC Omniscripts from Lightning and Experience Pages (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launch_lwc_omniscripts_from_lightning_and_experience_pages.htm&release=264.0.0&type=5)**  
    For the managed package runtime, launch LWC Omniscripts in Experience and Lightning pages using the generated Omniscript Component or the LWC Omniscript Wrapper component.
- **[Embed an Omniscript Lightning Web Component in a Lightning Web Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_embed_an_omniscript_lightning_web_component_in_a_lightning_web_component.htm&release=264.0.0&type=5)**  
    For the managed package runtime, embed an LWC Omniscript in a Lightning Web Component by copying the LWC Omniscript component tag and adding it directly into the Lightning Web Component.