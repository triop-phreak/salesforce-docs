---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0487c7afe1a4936050ad76f06f126cd0390f17153e23ad724938460dae7dcd40
title: Create a Third-Party Configurator UI Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_third_party_configurator_ui_component_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_ui_component_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a78ba158ca9e5e678b6246e27fb8b849a5167feb68797a2f78a58254b9f65daf
description: Create a Lighting web component (LWC) to use as a custom third-party configurator UI component and add the custom component to the product configuration flow.
products:
  - Revenue Cloud
release: "264"
---
# Create a Third-Party Configurator UI Component

Create a Lighting web component (LWC) to use as a custom third-party configurator UI component and add the custom component to the product configuration flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d232416e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d232416e83 ">To add a custom component to a product configuration flow</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d232416e83 ">Product Configurator</td>

          </tr>
        </tbody>
      </table>

1. Use Salesforce Developer Experience (Salesforce DX) to create an LWC to use as a custom UI component. See [Create Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-introduction.html).
2. To add the custom component to the product configuration flow and define the logic for sending and receiving data, in the custom component folder add the required HTML, JavaScript, and js-meta.xml files.
3. To enable the custom component to communicate with the Data Manager component in the product configuration flow, trigger Lightning Message Service (LMS) events. Make sure that the custom component doesn't directly call the configurator API or any Save APIs. See [Communicate Across the DOM with Lightning Message Service](https://developer.salesforce.com/docs/platform/lwc/guide/use-message-channel).
4. In Flow Builder, drag the custom component from the sidebar to the Product Configurator Flow layout. See [Flow Builder Tour](https://help.salesforce.com/s/articleView?id=platform.flow_builder.htm&type=5&language=en_US).
5. In the Flow Builder sidebar, open the Data Manager component to view the available outputs, and then link the appropriate data manager outputs to the custom component.

#### See Also

- [Third-Party Configurator UI Component HTML File](https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_ui_component_html_file.htm&release=264.0.0&type=5 "Every UI Lightning web component (LWC) has an HTML file with the root tag <template>. The HTML file follows the naming convention componentName.html, for example, myComponent.html.")
- [Third-Party Configurator UI Component JavaScript File](https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_ui_component_javascript_file.htm&release=264.0.0&type=5 "Every component has a JavaScript file. For the third-party configurator UI component, this file contains all the logic for sending and receiving data and interacting with the configurator.")
- [Third-Party Configurator UI Component Metadata Configuration File](https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_ui_component_metadata_file.htm&release=264.0.0&type=5 "The configuration file defines the metadata values for the component, including supported targets and the design configuration.")