---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ca0867b9e0885e63b42a163dc6ff21937ef9bcd71ce31c9b2a80b0fb4c946c8
title: Access Custom Labels in an Omniscript Custom Lightning Web Component (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_access_custom_labels_in_an_omniscript_custom_lightning_web_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_access_custom_labels_in_an_omniscript_custom_lightning_web_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dddef343a908706ea6294ac477580a492f261a6fbc3ad14ff631238fbda5a4c
description: For the managed package runtime, provide custom Lightning web components access to Salesforce custom labels in your Omniscript.
products:
  - Omnistudio
release: "264"
---
# Access Custom Labels in an Omniscript Custom Lightning Web Component (Managed Package)

For the managed package runtime, provide custom Lightning web components access to Salesforce custom labels in your Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Custom Lightning web components that extend the Omniscript Base Mixin component or an Omniscript element's Lightning web component can access both Omniscript custom labels and Salesforce custom labels. For information on custom LWCs in Omniscripts, see [Create a Custom Lightning Web Component for Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_custom_lightning_web_component_for_omniscript.htm&release=264.0.0&type=5 "For the managed package runtime, add custom HTML, JavaScript, and CSS to an Omniscript by creating a custom Lightning web component.").

Before You Begin

View the Omniscript's default custom labels or create custom labels in Salesforce. See [Omniscript Custom Label Reference (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_custom_label_reference.htm&release=264.0.0&type=5 "For the managed package runtime, this page contains tables listing the Omniscript element properties for which you must define custom labels and translations for multi-language Omniscripts, such as Omnistudio Data Mapper actions. To use a default translation, clear the property.") and [Create and Edit Custom Labels](https://help.salesforce.com/articleView?id=cl_edit.htm&language=en_US).

1. In the Omniscript's Script Configuration, click **Edit as JSON**.
2. In the JSON, add the node "moreCustomLabels": and set the node's value equal to an array of the custom labels that don’t exist in the Omniscript.
    
    ```
    "moreCustomLabels" : ["myCustomLabel1","orgCustomLabel2"]
    ```
3. In your custom LWC's code, add a line of code to access a map of all the custom labels using the allCustomLabels attribute. Each component type requires a different attribute name to access the allCustomLabels attribute.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d307606e108">
                  <p style="margin-bottom:0;">Component Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d307606e114">
                  <p style="margin-bottom:0;">Syntax</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d307606e108 ">
                  <p style="margin-bottom:0;">Component extending the Omniscript Base Mixin component</p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d307606e114 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>this.<strong class="uicontrol">omniScriptHeaderDef</strong>.allCustomLabels</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d307606e108 ">
                  <p style="margin-bottom:0;">Component extending an Omniscript element's LWC</p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d307606e114 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>this.<strong class="uicontrol">scriptHeaderDef</strong>.allCustomLabels</code></pre>
                </td>

              </tr>
            </tbody>
          </table>
4. Using dot notation, append the name of the attribute the custom LWC requires to access the label.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d307606e182">
                  <p style="margin-bottom:0;">Component Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d307606e188">
                  <p style="margin-bottom:0;">Syntax</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d307606e182 ">
                  <p style="margin-bottom:0;">Component extending the Omniscript Base Mixin component</p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d307606e188 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>this.omniScriptHeaderDef.allCustomLabels.myCustomLabel</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d307606e182 ">
                  <p style="margin-bottom:0;">Component extending an Omniscript element's LWC</p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d307606e188 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>this.scriptHeaderDef.allCustomLabels.myCustomLabel</code></pre>
                </td>

              </tr>
            </tbody>
          </table>
5. Deploy the custom Lightning web components to a Salesforce org. See [Deploy Lightning Web Components (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_lightning_web_components.htm&release=264.0.0&type=5 "For the managed package runtime, deploy new Lightning web components or change existing components from your local development environment with Visual Studio and Salesforce DX or IDX Workbench.").
6. Activate and preview the Omniscript to ensure the label displays correctly.