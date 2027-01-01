---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac0cdaa5da5499429163a70c3bbf5b9cc74b7a2b50e379c7bb39866779d970be
title: Create a Custom Lightning Web Component for Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_custom_lightning_web_component_for_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_custom_lightning_web_component_for_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5929169be8c9bc80eb61138a35d80bcaed3f571e2501c99f8e74dd08b36804dd
description: For the managed package runtime, add custom HTML, JavaScript, and CSS to an Omniscript by creating a custom Lightning web component.
products:
  - Omnistudio
release: "264"
---
# Create a Custom Lightning Web Component for Omniscript (Managed Package)

For the managed package runtime, add custom HTML, JavaScript, and CSS to an Omniscript by creating a custom Lightning web component.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note Before previewing an Omniscript that uses custom Lightning web components, you must activate the Omniscript. If the Omniscript isn’t active, custom Lightning web components don’t render in Preview. If you deploy changes to a custom Lightning web component embedded in an active Omniscript, the Omniscript displays the changes.

## Requirements

To make the custom Lightning web component compatible with Omnistudio for Managed Packages Lightning web components, you must set two metadata tags in your XML configuration file and meet other requirements:

- `runtimeNamespace`: If [Lightning Web Security (LWS)](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.security_lwsec_intro) is disabled, add the namespace of your Vlocity package to the XML metadata file in your component by using the runtimeNamespace metadata tag. Replace the namespace variable in the code example with the namespace of your Vlocity package, for example vlocity\_cmt or vlocity\_ins.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    If LWS is enabled, setting **runtimeNamespace** in your components causes errors similar to "Cannot use runtime namespace 'somename' in module c-someComponentName". To determine if LWS is enabled, see [Enable Lightning Web Security in an Org](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.security_lwsec_enable).
    
    ```
    <runtimeNamespace>namespace</runtimenamespace>
    ```
- `isExposed`: Set the **isExposed** metadata tag to true.
    
    ```
    <isExposed>True</isExposed>
    ```
- Custom Lightning web components built outside of the managed package can’t use any Salesforce Lightning web component that uses resources or affects the component at runtime. For more information, see [Salesforce Modules](https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.reference_salesforce_modules).
- To prevent JSON validation errors when passing data from Custom Lightning web components to Omnistudio Lightning web components, precede double quotes in the data with the backslash (`\`) escape character. Single quotes don't need to be escaped.

Custom Lightning Web Components don’t throw errors unless **Debug Mode** is enabled.

## Custom Omniscript Lightning Web Components

To create a custom Lightning web component, review these component types:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157154e147">
              <p style="margin-bottom:0;">Component Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d157154e153">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d157154e147 ">
              <p style="margin-bottom:0;">Omniscript element Lightning web component</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157154e153 ">
              <p style="margin-bottom:0;">Customize an Omniscript element by extending the element’s Lightning web
                component. LWC-compatible elements display a Lightning icon in the
                Available Components panel of an Omniscript.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d157154e147 ">
              <p style="margin-bottom:0;">OmniScriptBaseMixin component</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157154e153 ">
              <p style="margin-bottom:0;">Allow a custom component to interact with an Omniscript by extending the
                OmniScriptBaseMixin component.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Component Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d157154e147 ">
              <p style="margin-bottom:0;">Standalone component</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d157154e153 ">
              <p style="margin-bottom:0;">A custom standalone component. The component can’t extend the
                OmniScriptBaseMixin component or an Omniscript element Lightning web
                component.</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Custom LWC Element (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_custom_lwc_element.htm&release=264.0.0&type=5)**  
    For the managed package runtime, add a custom Lightning web component that does not extend an Omniscript element component to an Omniscript using the Custom LWC element.
- **[Extend an Omniscript Element's Lightning Web Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_extend_an_omniscript_element_s_lightning_web_component.htm&release=264.0.0&type=5)**  
    For the managed package runtime, add custom behavior and styling to an Omniscript element while maintaining its core functionality. Replace an Omniscript element’s Lightning web component with a component that re-creates its properties and adds new ones.
- **[Extend the OmniScriptBaseMixin Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_extend_the_omniscriptbasemixin_component.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable a custom Lightning web component to interact with an Omniscript by extending the OmniScriptBaseMixin component. The OmniScriptBaseMixin includes methods to update an Omniscript's data JSON, pass parameters, and more.
- **[Create a Standalone Custom Lightning Web Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_standalone_custom_lightning_web_component.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable custom Lightning web components to act independently from an Omniscript by adding it to the Omniscript as a standalone component.
- **[Communicate from Omniscript to a Lightning Web Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_communicate_with_omniscript_from_a_lightning_web_component_1.htm&release=264.0.0&type=5)**  
    For the managed package runtime, send data from Omniscript Actions and Steps to other Lightning web components using the Pub/Sub property.
- **[Make Remote Calls from Lightning Web Components using the LWC Omniscript Action Framework (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_make_remote_calls_from_lightning_web_components_using_the_lwc_omniscript_action_framework.htm&release=264.0.0&type=5)**  
    For the managed package runtime, beginning with Vlocity Insurance and Health Winter '20 and Vlocity CME Winter '20, LWC Omniscripts make remote calls using a new action framework built with JavaScript classes. The Action framework is available to all custom LWCs in your Salesforce org. Enable an LWC to make remote calls using specific functionalities by importing the **Common Action Utility** class into the LWC.
- **[Add Validation to a Custom Lightning Web Component in Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_validation_to_a_custom_lightning_web_component_in_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, add validation to custom Lightning web components that extend an Omniscript element's component by using Vlocity's built-in validation methods.
- **[Customize the Step Chart Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_customize_the_step_chart_component.htm&release=264.0.0&type=5)**  
    For the managed package runtime, add customizations to your Step Chart by extending the Step Chart Lightning web components, the StepChart component, and the Step Items component.
- **[Extend and Override an Omniscript Modal Lightning Web Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_extend_and_override_an_omniscript_modal_lightning_web_component.htm&release=264.0.0&type=5)**  
    For the managed package runtime, customize modals in Omniscript by extending and overriding the Modal LWC.
- **[Extend and Override the Save for Later Acknowledge Lightning Web Component (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_extend_and_override_the_save_for_later_acknowledge_lightning_web_component.htm&release=264.0.0&type=5)**  
    For the managed package runtime, customize the Save for Later messaging modal in Omniscript by extending and overriding the Save for later Acknowledge LWC.