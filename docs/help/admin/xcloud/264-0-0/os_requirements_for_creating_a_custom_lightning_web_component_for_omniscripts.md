---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 748f3e919eb31fbbe53f1955a9ed4cee8d5082958f342726b9d268a9126b1dc7
title: Requirements for Custom Lightning Web Components for Omniscripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_requirements_for_creating_a_custom_lightning_web_component_for_omniscripts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_requirements_for_creating_a_custom_lightning_web_component_for_omniscripts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 315f3f3fdc4bb4ad1d5795bb5d0139d6a044fba1058ba74ce306d511a668f014
description: Review the requirements for making a custom Lightning web component compatible with Omnistudio Lightning web components.
products:
  - Omnistudio
release: "264"
---
# Requirements for Custom Lightning Web Components for Omniscripts

Review the requirements for making a custom Lightning web component compatible with Omnistudio Lightning web components.

- Custom Lightning web components extending the OmniscriptBaseMixin component cannot extend or override an Omniscript element Lightning web component.
- Custom Lightning web components extending the OmniscriptBaseMixin must use the **Custom LWC** input element in Omniscript. For more information about using the Custom LWC element, see [Custom LWC Element](https://help.salesforce.com/s/articleView?id=xcloud.os_custom_lwc_element_17587.htm&release=264.0.0&type=5 "Add a custom Lightning web component that does not extend an Omniscript element component to an Omniscript using the Custom LWC element.").
- Custom Lightning Web Components don’t throw errors unless **Debug Mode** is enabled. For more information, see [Debug Lightning Web Components](https://developer.salesforce.com/docs/component-library/documentation/lwc/lwc.debug_intro).
- A standalone component cannot extend an Omniscript element's Lightning web component.
- A standalone component cannot extend the OmniscriptBaseMixin component.
- A standalone component can only interact with Omniscript through the omniscriptaggregate event.
- To make the custom Lightning web component compatible with Omnistudio Lightning web components, set the **isExposed** metadata tag to `true` in your XML configuration file:
    
    `<isExposed>True</isExposed>`
- To prevent JSON validation errors when passing data from Custom Lightning web components to Omnistudio Lightning web components, precede double quotes in the data with the backslash (`\`) escape character. Single quotes don't need to be escaped.
- Install the package with the custom components. See [Set Up Your Environment to Customize Omniscript Elements](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_set_up_your_environment_for_customizing_omniscript_elements.htm&release=264.0.0&type=5 "Set up your developer environment by downloading the Omniscript elements that you want to customize and by deploying these elements in a Salesforce org.").
- View all of the component's properties, attributes, and methods in the [Omniscript ReadMe Reference](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_readme_reference_24281.htm&release=264.0.0&type=5 "This page lists the Lightning web components ReadMes available for Omniscripts. Extend Lightning web components to add custom behavior and styling.").