---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4ddfe941481cb7d8713861534b7dbfeb5361ca674c5338db7dc4de160efafd1
title: Extend a Template to Create a Custom LWC Layout Template (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_extending_a_template_to_create_a_custom_lwc_layout_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_extending_a_template_to_create_a_custom_lwc_layout_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91a96af5bdfb861c8096655853e2f747ea89427262cb13c6c00946621088842e
description: For the managed package runtime, extend a template to create a custom LWC layout template. For example, use the CardCanvasLayout LWC template to overwrite methods and HTML templates. To see what methods can be overwritten for your extended component, view its ReadMe file. See Vlocity Cards LWC ReadMe Reference and Base Omnistudio LWC ReadMe Reference.
products:
  - Omnistudio
release: "264"
---
# Extend a Template to Create a Custom LWC Layout Template (Managed Package)

For the managed package runtime, extend a template to create a custom LWC layout template. For example, use the CardCanvasLayout LWC template to overwrite methods and HTML templates. To see what methods can be overwritten for your extended component, view its ReadMe file. See Vlocity Cards LWC ReadMe Reference and Base Omnistudio LWC ReadMe Reference.

Before extending a template:

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

- See [Set Up Lightning Web Components (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_set_up_lightning_web_components.htm&release=264.0.0&type=5 "For the managed package runtime, to manage and develop Omnistudio Lightning web components, use Visual Studio Code with Salesforce DX or IDX Workbench. Both development approaches have source control. Salesforce DX integrates with Visual Studio Code. IDX Workbench lets you deploy components from one sandbox or dev org to another, such as a production org, and compare source and target files.").
- Create a component in your local development environment. See [Create Lightning Web Components](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-introduction.html).

## Update the JS File

To see what methods can be overwritten for your extended component, view its ReadMe file.

See [Vlocity Cards LWC ReadMe Reference (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_cards_lwc_readme_reference.htm&release=264.0.0&type=5 "For the managed package runtime, this page lists the Lightning web component ReadMes available for LWC Cards. For details about the layout for each card and card layout component, see Base LWC Card and Layout Templates.") and [Base Omnistudio LWC ReadMe Reference](https://help.salesforce.com/s/articleView?id=xcloud.os_base_omnistudio_lwc_readme_reference_58383.htm&type=5&language=en_US).

1. In the JS file: Import the LWC template you want to extend from your Vlocity namespace. See [Viewing the Namespace and Package Version of Omnistudio for Managed Packages (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_viewing_the_namespace_and_version_of_the_omnistudio_vlocity_package.htm&release=264.0.0&type=5 "For the managed package runtime, to check the namespace and version of your Omnistudio for Managed Packages installation.").
    
    For example, to extend the CardCanvasLayout LWC template:
    
    `import cardCanvasLayout from "vlocity_cmt/cardCanvasLayout";`
2. Import your custom HTML template file.
    
    For example, if your HTML file name is threeColumnCanvas.html:
    
    `import temp from "./threeColumnCanvas.html";`
3. To overwrite the HTML template of the extended LWC template, use the `render()` method to return your custom HTML template.
    
    For example:
    
    `render() {     return temp; }`
4. Confirm that your class declaration has the `extends` keyword.
    
    For example, if your class is threeColumnCanvas:
    
    `export default class threeColumnCanvas extends cardCanvasLayout {`

![Example JS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_example.png)

Example JS

The following example overwrites the `render()` method that returns the HTML template, and the `searchCard()` method that searches for a record name.

`import { LightningElement } from "lwc"; import cardCanvasLayout from "vlocity_cmt/cardCanvasLayout"; import temp from "./threeColumnCanvas.html"; export default class threeColumnCanvas extends cardCanvasLayout {     // your properties and methods here          render() {         return template;     }      searchCard = (event) => {        const recordName = event.target.value;        setTimeout(this.searchName(recordName), 500);     }      searchName(recordName) {         this.allRecords = this.allRecords ? this.allRecords : this.records;         if (this.allRecords) {             if (recordName) {                 let data = [...this.allRecords];                 let filteredRecords = [];                 data.forEach(element => {                     let val = element['Name'];                     if (val && typeof val == "string" && val.indexOf(recordName) !== -1) {                         filteredRecords.push(element);                     }                 });                 this.records = filteredRecords;             } else {                 this.records = [...this.allRecords];             }             this.setCardsRecords();         }          } }`

## Create the HTML Template

In the HTML template file, if you choose to overwrite the HTML from the extended LWC template, enter the HTML to create the structure and display the content of your custom LWC layout template.

![Example HTML](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_example.png)

Example HTML

This example shows a basic card that extends the CardCanvasLayout LWC template. The template shows how to reference Vlocity base components, such as [Input LWC](https://help.salesforce.com/s/articleView?id=xcloud.os_input_lightning_web_component_readme.htm&release=264.0.0&type=5 "For the managed package runtime, this page contains an Input LWC ReadMe for each Vlocity release.").

`<template>   <div class="via-slds">       <div class="slds-grid slds-gutters">         <div class="slds-col">           <vlocity_cmt-input             oninput={searchCard}             size="x-small"             icon-name-left="utility:search"             placeholder="Search name."           ></vlocity_cmt-input>         </div>         <div class="slds-col"></div>       </div>     <slot></slot>   </div> </template>`

## Update the Metadata Configuration XML

In the metadata configuration XML, if [Lightning Web Security (LWS)](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.security_lwsec_intro) is disabled, set the **runtimeNamespace** metadata tag to your org's namespace. This setting enables your custom LWC layout template to run within the Vlocity namespace, and access the extended LWC layout template and other components. See [Viewing the Namespace and Package Version of Omnistudio for Managed Packages (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_viewing_the_namespace_and_version_of_the_omnistudio_vlocity_package.htm&release=264.0.0&type=5 "For the managed package runtime, to check the namespace and version of your Omnistudio for Managed Packages installation.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important If LWS is enabled, setting **runtimeNamespace** in your components causes errors similar to "Cannot use runtime namespace 'somename' in module c-someComponentName". To determine if LWS is enabled in your org, see [Enable Lightning Web Security in an Org](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.security_lwsec_enable).

After deploying your LWC to your org, you can set or update other metadata values, such as targets, masterLabel, apiVersion, and isExposed, using Show XML Interface in the Card designer. See [Configuring the Metadata Values for an LWC Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configuring_the_metadata_values_for_an_lwc_card.htm&release=264.0.0&type=5 "For the managed package runtime, configure the metadata values for an LWC card from a visual editor in the card layout instead of updating the configuration file manually."). The runtimeNamespace can’t be set or updated in the Card designer.

![Example XML](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_example.png)

Example XML

This example shows an LWC configured for visibility on a record page, app page, and home page.

`<?xml version="1.0" encoding="UTF-8"?> <LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">     <apiVersion>46.0</apiVersion>     <isExposed>true</isExposed>     <masterLabel>threeColumnCardCanvas</masterLabel>     <runtimeNamespace>vlocity_cmt</runtimeNamespace> </LightningComponentBundle>`