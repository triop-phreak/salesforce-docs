---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d137879211129bb467e6c48ecefc3eb92264c7940186f21091218886b039d3c
title: Display Inline Omniscripts on Lightning and Community Pages (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_display_inline_omniscripts_on_lightning_and_community_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_display_inline_omniscripts_on_lightning_and_community_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b09f0a1d86c2b6098c78e2ba145299850a4f8d8bf3c03e8efc39ffeb5c441ce0
description: For the managed package runtime, enable LWC Omniscripts to run inline without leaving the context of a page. An inline Omniscript renders as a button that, when clicked, launches the Omniscript inline. The record id of a page passes into an inline Omniscript as a Context Id automatically. You can render more than one inline Omniscript on a page beginning in Vlocity Insurance and Health Summer '20 and CME Fall '20 .
products:
  - Omnistudio
release: "264"
---
# Display Inline Omniscripts on Lightning and Community Pages (Managed Package)

For the managed package runtime, enable LWC Omniscripts to run inline without leaving the context of a page. An inline Omniscript renders as a button that, when clicked, launches the Omniscript inline. The record id of a page passes into an inline Omniscript as a Context Id automatically. You can render more than one inline Omniscript on a page beginning in Vlocity Insurance and Health Summer '20 and CME Fall '20 .

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d277494e46">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d277494e46 ">
              <p style="margin-bottom:0;">Available beginning with Vlocity Insurance and Health Spring '20 and
                Vlocity CME Summer '20.</p>
            </td>

          </tr>
        </tbody>
      </table>

Ensure your Omniscript is active.

Running Omniscripts in inline mode disables SEO Enabled and Save For Later.

1. From the Community or App Builder, add an activated Omniscript to a page.
2. In the Omniscript component, check the **inline** checkbox.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/owc_inline.png)
3. In the **inlineLabel** field, enter the text to display on the button.
4. (Optional) Choose an **inlineVariant** to alter the button's appearance.
5. (Optional) Enable events to fire by enabling Cancel Options.
6. Click **Save**, and preview the Omniscript.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/owc_inline_example.png)