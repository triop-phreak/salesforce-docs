---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f98b2c4b7b59d7b28eec05dc157882b0bfabe670ffd42e7a6dd5a8eb2aa6a3cd
title: Launch LWC Omniscripts from Lightning and Experience Pages (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_launch_lwc_omniscripts_from_lightning_and_experience_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_launch_lwc_omniscripts_from_lightning_and_experience_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 302614e0ba616bf5c38a33b5105517eb6f5f1fe7d251d457e4211d41be63783c
description: For the managed package runtime, launch LWC Omniscripts in Experience and Lightning pages using the generated Omniscript Component or the LWC Omniscript Wrapper component.
products:
  - Omnistudio
release: "264"
---
# Launch LWC Omniscripts from Lightning and Experience Pages (Managed Package)

For the managed package runtime, launch LWC Omniscripts in Experience and Lightning pages using the generated Omniscript Component or the LWC Omniscript Wrapper component.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

## Generated LWC Omniscript Lightning Web Component or LWC Omniscript Wrapper?

Use this table to determine whether the LWC Omniscript Wrapper component or a generated LWC Omniscript component meets your requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d264281e55">
              <p style="margin-bottom:0;">Component Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d264281e61">
              <p style="margin-bottom:0;">Capabilities</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d264281e55 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">Generated Omniscript <span class="keyword">LWC</span>
                </strong>
              </p>
            </td>

            <td data-label="Capabilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d264281e61 ">
              <ul>
                <li>
                  <p>Automatically passes the RecordId for the page into the
                    Omniscript's Data JSON in the ContextId node</p>
                </li>

                <li>
                  <p>Displays one layout, Lightning or Newport</p>
                </li>

                <li>
                  <p>Not directly URL addressable</p>
                </li>

                <li>
                  <p>URL addressable through the Experience or Lightning page URL</p>
                </li>

                <li>
                  <p>Cannot accept parameters since it is not directly URL
                    addressable</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d264281e55 ">
              <p style="margin-bottom:0;">
                <strong class="uicontrol">Vlocity LWC Omniscript Wrapper</strong>
              </p>
            </td>

            <td data-label="Capabilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d264281e61 ">
              <ul>
                <li>
                  <p>Accepts additional URL parameters</p>
                </li>

                <li>
                  <p>Loads in different Omniscripts based on parameters</p>
                </li>

                <li>
                  <p>Accepts prefill information</p>
                </li>

                <li>
                  <p>Compatible with LWC Save For Later prefill functionality</p>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

- **[Add an LWC Omniscript to a Lightning or Experience Page (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_lwc_omniscript_to_a_lightning_or_experience_page.htm&release=264.0.0&type=5)**  
    For the managed package runtime, add an Omniscript to a Lightning or Experience page by adding the Lightning web component generated when you activate an Omniscript.
- **[Launch an LWC Omniscript with LWC Omniscript Wrapper (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_launch_an_lwc_omniscript_with_lwc_omniscript_wrapper.htm&release=264.0.0&type=5)**  
    For the managed package runtime, launch LWC Omniscripts on Community and Lightning pages using the Vlocity LWC Omniscript Wrapper component.
- **[Display Inline Omniscripts on Lightning and Community Pages (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_display_inline_omniscripts_on_lightning_and_community_pages.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable LWC Omniscripts to run inline without leaving the context of a page. An inline Omniscript renders as a button that, when clicked, launches the Omniscript inline. The record id of a page passes into an inline Omniscript as a Context Id automatically. You can render more than one inline Omniscript on a page beginning in Vlocity Insurance and Health Summer '20 and CME Fall '20 .