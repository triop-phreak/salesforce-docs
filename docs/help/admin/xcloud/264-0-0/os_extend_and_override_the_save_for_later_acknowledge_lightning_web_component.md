---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc082673cf7359c4331e2445d9a816b40164e406ca71f112cba4c426333bfee2
title: Extend and Override the Save for Later Acknowledge Lightning Web Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_extend_and_override_the_save_for_later_acknowledge_lightning_web_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_extend_and_override_the_save_for_later_acknowledge_lightning_web_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c0a732c53d4676f71de9f38b77e3a5dde3e9188a70d8f17ed109a3a1c6dcb9e
description: For the managed package runtime, customize the Save for Later messaging modal in Omniscript by extending and overriding the Save for later Acknowledge LWC.
products:
  - Omnistudio
release: "264"
---
# Extend and Override the Save for Later Acknowledge Lightning Web Component (Managed Package)

For the managed package runtime, customize the Save for Later messaging modal in Omniscript by extending and overriding the Save for later Acknowledge LWC.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d300622e46">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d300622e46 ">
              <p style="margin-bottom:0;">Available with Vlocity Insurance and Health Spring '20 and CME Fall
                '20.</p>
            </td>

          </tr>
        </tbody>
      </table>

Default Save for Later Acknowledge message:

![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/ootb_sfl_message.png)

1. Create a custom LWC that extends the `omniscriptSaveForLaterAcknowledge` LWC and add it to your Salesforce org. See [Extend an Omniscript Element's Lightning Web Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_extend_an_omniscript_element_s_lightning_web_component.htm&release=264.0.0&type=5 "For the managed package runtime, add custom behavior and styling to an Omniscript element while maintaining its core functionality. Replace an Omniscript element’s Lightning web component with a component that re-creates its properties and adds new ones.").
2. From Omniscript Setup or Script Configuration, scroll to the **Element Type to LWC Component Mapping** property.
3. In the **Element Type** field, enter SaveForLaterAcknowledge.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/customsflmapping.png)
4. In the **Lightning Web Component** field, enter the name of the custom LWC.
5. In **Save Options**, check **Allow Save For Later**.
6. Activate and preview the Omniscript to view the save for later override.