---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6809ded5239b99b6f8c6986097345dcbc3b7dbc502db66674325b4cd1302faac
title: Access Custom Labels in an Omniscript Custom Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_access_custom_labels_in_an_omniscript_custom_lightning_web_component_20854.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_access_custom_labels_in_an_omniscript_custom_lightning_web_component_20854.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b39110bdbeb90b79f233722d58c626eab670e942969dbb36d463a410f82e6fae
description: Provide custom Lightning web components access to Salesforce custom labels in your Omniscript.
products:
  - Omnistudio
release: "264"
---
# Access Custom Labels in an Omniscript Custom Lightning Web Component

Provide custom Lightning web components access to Salesforce custom labels in your Omniscript.

Custom Lightning web components that extend the Omniscript Base Mixin component or an Omniscript element's Lightning web component can access both Omniscript custom labels and Salesforce custom labels. For information on custom LWCs in Omniscript, see [Create a Custom Lightning Web Component for Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_custom_lightning_web_component_for_omniscript_17512.htm&release=264.0.0&type=5 "Add custom HTML, JavaScript, and CSS to an Omniscript by creating a custom Lightning web component. The Custom LWC element enables custom components to either interact with the Omniscript or to act as a standalone component. Standalone components do not interact with the Omniscript or the Omniscript's data JSON.").

1. In the Omniscript, click **Edit as JSON**.
2. In the JSON, add the node "moreCustomLabels": and set the node's value equal to an array of the custom labels that do not exist in the OS.
    
    ```
    "moreCustomLabels" : ["myCustomLabel1","orgCustomLabel2"]
    ```
3. In your custom LWC's code, add a line of code to access a map of all the custom labels using the **allCustomLabels** attribute. Each component type requires a different attribute name to access the allCustomLabels attribute.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52681e83">
                  <p style="margin-bottom:0;">Component Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52681e89">
                  <p style="margin-bottom:0;">Syntax</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52681e83 ">
                  <p style="margin-bottom:0;">Component extending the Omniscript Base Mixin component</p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d52681e89 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>this.<strong class="uicontrol">omniScriptHeaderDef</strong>.allCustomLabels</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52681e83 ">
                  <p style="margin-bottom:0;">Component extending an Omniscript element's LWC</p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d52681e89 ">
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52681e157">
                  <p style="margin-bottom:0;">Component Type</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52681e163">
                  <p style="margin-bottom:0;">Syntax</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52681e157 ">
                  <p style="margin-bottom:0;">Component extending the Omniscript Base Mixin component</p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d52681e163 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>this.omniScriptHeaderDef.allCustomLabels.myCustomLabel</code></pre>
                </td>

              </tr>
              <tr class="">
                <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d52681e157 ">
                  <p style="margin-bottom:0;">Component extending an Omniscript element's LWC</p>
                </td>

                <td data-label="Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d52681e163 ">
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>this.scriptHeaderDef.allCustomLabels.myCustomLabel</code></pre>
                </td>

              </tr>
            </tbody>
          </table>
5. Deploy the custom Lightning components to a Salesforce org.
6. Activate and preview the Omniscript to ensure the label displays correctly.

#### See Also

- [Deploy Lightning Web Components](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_lightning_web_components_58289.htm&release=264.0.0&type=5 "Deploy new Lightning web components or change existing components from your local development environment with Visual Studio and Salesforce DX or IDX Workbench.")
- [Define Custom Label Translations in Multi-Language Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_define_custom_label_translations_in_multi_language_omniscripts_20774.htm&release=264.0.0&type=5 "Define translations in various languages for custom labels in multi-language Omniscripts. Create localized content so that users see the Omniscripts in the language based on their locale. Create custom labels in English first, followed by translations for other languages.")
- [Custom LWC Element](https://help.salesforce.com/s/articleView?id=xcloud.os_custom_lwc_element_17587.htm&release=264.0.0&type=5 "Add a custom Lightning web component that does not extend an Omniscript element component to an Omniscript using the Custom LWC element.")