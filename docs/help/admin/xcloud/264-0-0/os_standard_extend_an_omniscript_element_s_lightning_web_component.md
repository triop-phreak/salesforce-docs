---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3269457419eb0166caddee1707f1477f2dc4c10492e05ab0a4b519ac1f559237
title: Extend an Omniscript Element’s Lightning Web Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_standard_extend_an_omniscript_element_s_lightning_web_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_standard_extend_an_omniscript_element_s_lightning_web_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abc84bbf469f0ca58a91e5faa5ed1186999530200d609f3ff44a4108e261dfa2
description: Add custom behavior and styling to an Omniscript element while maintaining its core functionality. Replace an Omniscript element's Lightning web component with a component that re-creates its properties and adds new ones.
products:
  - Omnistudio
release: "264"
---
# Extend an Omniscript Element’s Lightning Web Component

Add custom behavior and styling to an Omniscript element while maintaining its core functionality. Replace an Omniscript element's Lightning web component with a component that re-creates its properties and adds new ones.

Before you begin:

See [Set Up Your Environment for Customizing Omniscript Elements](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_set_up_your_environment_for_customizing_omniscript_elements.htm&type=5&language=en_US).

A Lightning web component provides the HTML, JavaScript, XML, and CSS files for an Omniscript element. For example, a Text element has an extendable component named omniscriptText. For information about creating custom Lightning web components for Omniscripts that aren't element extensions, see [Create a Custom Lightning Web Component for Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_custom_lightning_web_component_for_omniscript_17512.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)

Note

Custom Lightning web components built outside of the managed package can’t use any Salesforce Lightning web component that uses Salesforce resources or affects the component at run time. See [Salesforce Modules](https://developer.salesforce.com/docs/platform/lwc/guide/reference-salesforce-modules.html). If you turn off the Managed Package Runtime setting in Setup, we recommend that you don't extend Lightning web components such as Block or TypeAhead. Extending these components can introduce incompatibilities between Omnistudio and Omnistudio for Managed Packages.

1. In the `lwc` folder of your project, create a subfolder named lwcName.
    
    For example, create a subfolder named customText.
2. In the new subfolder, create a file named `lwcName.js`.
    
    For example, create a file named customText.js.
3. Paste this code into the JavaScript file. Substitute the name of your new component and the namespace of the Omniscript element's LWC.
    
    This example customizes `omniscriptText` with a custom component called `customText`. For Omnistudio, the namespace is `c`.
    
    `import OmniscriptText from 'c/omniscriptText'; import tmpl from './customText.html'; export default class customText extends OmniscriptText {     render() {         return tmpl;     } }`
4. In the subfolder, create a file named lwcName.js-meta.xml.
    
    For example, create a file named customText.js-meta.xml.
5. Paste this code into the XML file.
    
    `<?xml version="1.0" encoding="UTF-8"?> <LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata" fqn="omniscript">     <apiVersion>60.0</apiVersion>     <isExposed>false</isExposed>     <masterLabel>Custom Text</masterLabel> </LightningComponentBundle>`
6. In the unzipped file structure, locate the folder of the Lightning web component for the Omniscript element that you want to extend.
    
    For example, locate the folder named omniscriptText.
7. Edit the HTML file.
    1. Right-click the HTML file and select **Open With Visual Studio Code**.
    2. Copy the content of the HTML file.
    3. Create a file in the custom component subfolder named `lwcName.html`.
        
        For example, create a file named `customText.html`
    4. Paste the copied content of the HTML file for the Lightning web component into the new HTML file.
8. To deploy the custom component to your Salesforce org, right-click the subfolder and select **Deploy Source to Org**.
    
    For more information, see [Deploy Lightning Web Components](https://help.salesforce.com/s/articleView?id=xcloud.os_deploy_lightning_web_components_58289.htm&type=5&language=en_US).
9. Add the custom component to an Omniscript in one of these ways:
    - Override an individual element by using **LWC Component Override**.
    - Map all Omniscript elements of the type you're extending to the custom component.

- **[Override an Omniscript Element with a Custom Lightning Web Component](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_override_an_omniscript_element.htm&release=264.0.0&type=5)**  
    Override an Omniscript element with custom Lightning web components (LWCs) to add custom behavior and styling to the Omniscript element.
- **[Override all Elements of an Omniscript Element Type with a Custom Lightning Web Component](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_override_all_elements_of_an_omniscript_element_type_with_a_custom_lwc.htm&release=264.0.0&type=5)**  
    To override all elements of a type in an Omniscript, map the element to the custom Lightning web component. You can't directly drag these components to the Omniscript canvas and map them to their custom Lightning web component. These components include Step Chart, Save for Later Acknowledge, and Modal.