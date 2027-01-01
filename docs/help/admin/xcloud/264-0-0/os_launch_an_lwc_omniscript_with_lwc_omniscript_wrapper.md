---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc61bc019ae7a654f8972bdeaf9e0eb4faaf2af5a75db01cc795a81bc026094b
title: Launch an LWC Omniscript with LWC Omniscript Wrapper (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_launch_an_lwc_omniscript_with_lwc_omniscript_wrapper.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_launch_an_lwc_omniscript_with_lwc_omniscript_wrapper.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ccea20963fc894064b2c54ef3859de3fa4efac1dfaef2289729c39acbcf501b
description: For the managed package runtime, launch LWC Omniscripts on Community and Lightning pages using the Vlocity LWC Omniscript Wrapper component.
products:
  - Omnistudio
release: "264"
---
# Launch an LWC Omniscript with LWC Omniscript Wrapper (Managed Package)

For the managed package runtime, launch LWC Omniscripts on Community and Lightning pages using the Vlocity LWC Omniscript Wrapper component.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d357933e46">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d357933e46 ">
              <p style="margin-bottom:0;"> Available beginning with the Vlocity Insurance and Health Winter '20,
                and Vlocity CME Winter '20. </p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, deploy an LWC Omniscript to make it available in Experience and Lightning App Builders. Then, review the options for launching an LWC Omniscript from a Lightning or Experience Page. See [Activate and Deploy an LWC Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_activate_and_deploy_an_lwc_omniscript.htm&release=264.0.0&type=5 "For the managed package runtime, activate and deploy Omniscripts to make them available to Experience sites, Lightning pages, custom LWCs, and Lightning tabs.") and [Launch LWC Omniscripts from Lightning and Experience Pages (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launch_lwc_omniscripts_from_lightning_and_experience_pages.htm&release=264.0.0&type=5 "For the managed package runtime, launch LWC Omniscripts in Experience and Lightning pages using the generated Omniscript Component or the LWC Omniscript Wrapper component.").

The wrapper component makes the Omniscript URL addressable to enable the passing of additional parameters to the Omniscript. The Vlocity LWC Omniscript Wrapper component and the vlocityLWCOmniWrapper are Aura components that wrap an Omniscript to make the Omniscript URL addressable.

If the LWC Omniscript Wrapper component exists on a record page, the record Id passes into the Omniscript as the Context Id automatically.

- **[Launch Omniscripts in Communities from URLs (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launch_omniscripts_in_communities_from_urls.htm&release=264.0.0&type=5)**  
    For the managed package runtime, launch any LWC Omniscript on a Community Page by sending a URL to the Vlocity LWC Omniscript Wrapper component on the page.
- **[Launching an LWC Omniscript in Lightning (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launching_an_lwc_omniscript_in_lightning.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to make an Omniscript URL addressable using the vlocityLWCOmniWrapper:
- **[Launching an LWC Omniscript from a Layout Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launching_an_lwc_omniscript_from_a_layout_action.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to launch the LWC Omniscript from a layout action: