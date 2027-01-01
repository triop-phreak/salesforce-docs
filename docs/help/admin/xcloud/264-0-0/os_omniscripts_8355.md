---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cccd34f952393c1e5d758d632c7cdbc8fb1c87573bcb84fc5086095a73a6c6a3
title: Omniscripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omniscripts_8355.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_8355.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79f6bfcbfbebadf53fca3482b0c2a414190630fe01adac4729938d6fabb6e34c
description: Omniscripts help you create dynamic customer interactions with low code and deploy them to multiple channels and devices. You can create an Omniscript and then deploy it on a Salesforce application, a mobile device, an Experience Cloud site, or a web page.
products:
  - Omnistudio
release: "264"
---
# Omniscripts

Omniscripts help you create dynamic customer interactions with low code and deploy them to multiple channels and devices. You can create an Omniscript and then deploy it on a Salesforce application, a mobile device, an Experience Cloud site, or a web page.

Create Omniscripts to guide users through sales and service processes with fast, personalized responses. Omniscripts also integrate seamlessly with enterprise applications and data.

## Why use Omniscripts?

Create interactive experiences with Omniscripts to move quickly from development to production. With a fast drag-and-drop editor, add data inputs, outputs, and actions to an Omniscript without having to create custom coding or styling. If you need a branded or custom design, you can also easily customize Omniscripts. For a good customer experience, your Omniscript shows their task progress and guides them, like help text or helpful error messages.

Omniscripts are easy to develop, too. You can build reusable Omniscripts for common tasks in different workflows. You can also create one Omniscript to use across different channels, as shown in this diagram.

![Diagram of the multichannel options for Omniscripts in Experience Cloud Pages, Mobile, Lightning Pages, and web pages & apps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/omniscript_multi_channel_deployment.png)

## What are Omniscripts?

Think of an Omniscript as a guided workflow or process, such as a customer updating their contact or healthcare information. They first enter their patient or personal identifying information, and the Omniscript gets and displays their current information. A customer then updates their address or current medications. The customer’s data is transformed to a specific format, such as the customer's date of birth converted to a specific date format. Their changes and new data are saved, including deletions. If a customer deletes a payment method or a medication they no longer take, their changes are saved. The Omniscript then sends them an email with the updates and confirmation.

An Omniscript has elements to complete those basic tasks: Get data, display data, update data, write data, and take an action.

An Omniscript can get or update data from a Salesforce object or from internal and external data sources. It can use an Omnistudio Data Mapper to retrieve data from sObjects or an Integration Procedure. To get data from other sources, an Omniscript can work with REST APIs or Apex.

![Diagram of the available data sources for Omniscript input and output from Salesforce objects and other external or internal sources](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/omniscript_data_inputs_outputs.png)

- **[Working with Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.omniscript_workflow.htm&release=264.0.0&type=5)**  
    Use the Omniscript Builder to create and manage guided, interactive processes. Retrieve, update, and add data to a variety of sources with elements for Data Mappers, Integration Procedures, REST APIs, and Apex. Or allow users to add or modify data with input fields. Drag Omnscript elements to the canvas and edit properties without changing tabs. Omniscript activation is instant.
- **[Create an Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_create_an_omniscript_8570.htm&release=264.0.0&type=5)**  
    Create an Omniscript to build a form in the Omniscript Designer.
- **[Create Multi-Language Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_create_multi_language_omniscripts_20695.htm&release=264.0.0&type=5)**  
    Enable a single Omniscript to run in multiple languages using custom labels.
- **[Build an Omniscript with Elements](https://help.salesforce.com/s/articleView?id=xcloud.os_build_an_omniscript_with_elements.htm&release=264.0.0&type=5)**  
    For guided workflows, Omniscripts use basic tasks: Get, save, modify, and display data from Salesforce objects and other data sources. They can also allow users to add, change, or remove data and can take actions, such as getting a DocuSign signature, sending an email, or opening a web page.
- **[Configure Omniscript Settings](https://help.salesforce.com/s/articleView?id=xcloud.os_set_up_an_omniscript_8598.htm&release=264.0.0&type=5)**  
    Configure optional settings for your Omniscript in the Setup panel of the Omniscript Designer, such as making your Omniscript reusable or enabling logging.
- **[Integrate DocuSign with Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_integrate_docusign_with_omniscripts_23535.htm&release=264.0.0&type=5)**  
    Enable users to either sign DocuSign forms in an Omniscript or email a user a copy of the document to sign at their convenience. DocuSign integration requires an active DocuSign account.
- **[Customize Omniscript Behaviors, Style, and Elements](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscipts_customize_behavior_style.htm&release=264.0.0&type=5)**  
    To meet your business needs and improve user experience, you can customize Omniscripts for their style and appearance and for their actions. Apply custom styling via static resources, global stylesheets, or SLDS design tokens. Modify Omniscripts to conditionally hide or show elements and errors and to trigger platform events. For more complex customization, you can extend Omniscript elements to add custom behavior and styling. Finally, you can create custom Lightning web components (LWCs) to add custom HTML, JavaScript, and CSS.
- **[Preview and Test an Omniscript](https://help.salesforce.com/s/articleView?id=xcloud.os_preview_an_omniscript_8849.htm&release=264.0.0&type=5)**  
    View the Omniscript's appearance and functionality by previewing the Omniscript in the Omniscript Designer.
- **[Activate and Launch Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_activate_and_deploy_omniscripts_19760.htm&release=264.0.0&type=5)**  
    Make Omniscripts available to Experience Sites, Lightning Pages, custom LWCs, and Lightning tabs by activating and launching the Omniscript. If an error occurs during deployment, the Omniscript is deactivated.
- **[Omniscript Element Reference](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscript_element_reference_10533.htm&release=264.0.0&type=5)**  
    The available elements are Omniscripts are organized as groups, Data Mapper actions, standard actions, display elements, functions, input, and Omniscripts (to embed reusable Omniscripts). Each element uses an extendable Lightning web component (LWC).