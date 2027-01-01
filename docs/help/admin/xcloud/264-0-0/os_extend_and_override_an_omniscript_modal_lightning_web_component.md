---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed7a3da33ab7197d25c6d9fd4ecd9343089ab5015d2a6d4d77f6182776be37d4
title: Extend and Override an Omniscript Modal Lightning Web Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_extend_and_override_an_omniscript_modal_lightning_web_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_extend_and_override_an_omniscript_modal_lightning_web_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64336d5a9d79c1bed003f099e7dc2d29358d655dcd67de4d7c520d40b0197bf2
description: For the managed package runtime, customize modals in Omniscript by extending and overriding the Modal LWC.
products:
  - Omnistudio
release: "264"
---
# Extend and Override an Omniscript Modal Lightning Web Component (Managed Package)

For the managed package runtime, customize modals in Omniscript by extending and overriding the Modal LWC.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55872e46">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d55872e46 ">
              <p style="margin-bottom:0;">Available with Vlocity Insurance and Health Spring '20 and CME Fall
                '20.</p>
            </td>

          </tr>
        </tbody>
      </table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55872e81">
              <p style="margin-bottom:0;">Default Modal</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55872e87">
              <p style="margin-bottom:0;">Default Error Modal</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Default Modal" class="slds-cell-wrap" style="vertical-align:top;" headers="d55872e81 ">
              <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/default_modal.png" alt="image"></div>
            </td>

            <td data-label="Default Error Modal" class="slds-cell-wrap" style="vertical-align:top;" headers="d55872e87 ">
              <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/default_error_modal.png" alt="image"></div>
            </td>

          </tr>
        </tbody>
      </table>

1. Create a custom LWC that extends the `omniscriptModal` LWC and add it to your Salesforce org. See [Extend an Omniscript Element's Lightning Web Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_extend_an_omniscript_element_s_lightning_web_component.htm&release=264.0.0&type=5 "For the managed package runtime, add custom behavior and styling to an Omniscript element while maintaining its core functionality. Replace an Omniscript element’s Lightning web component with a component that re-creates its properties and adds new ones.").
2. The custom modal LWC must have these three slots for Omniscript to insert content into the modal:
    
    ```
    <slot name="header></slot>
    <slot name="content></slot>
    <slot name="footer"></slot>
    ```
3. In Omniscript Setup , scroll to the **Element Type to LWC Component Mapping** property.
4. In the **Element Type** field, enter Modal.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/override_modal.png)
5. In the **Lightning Web Component** field, enter the name of the custom LWC.
6. Activate and preview the Omniscript to view your modal changes.