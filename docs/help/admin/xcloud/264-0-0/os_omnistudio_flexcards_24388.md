---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a59e4a28507060c793072a707aa75e7169dda9a23c15cbaeca51ec41a70a9cd9
title: Omnistudio Flexcards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_omnistudio_flexcards_24388.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_flexcards_24388.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 304adc85b219670c135d2ead88dbd60ec1763387186e30bcac1b03a65281c228
description: Build industry-specific UI components and applications on the Salesforce platform by creating Omnistudio Flexcards in a visual editor. Show Salesforce object information with clickable actions that adapt to the context and type of data, helping your team handle tasks more efficiently. Flexcards are built with the Lightning Component framework.
products:
  - Omnistudio
release: "264"
---
# Omnistudio Flexcards

Build industry-specific UI components and applications on the Salesforce platform by creating Omnistudio Flexcards in a visual editor. Show Salesforce object information with clickable actions that adapt to the context and type of data, helping your team handle tasks more efficiently. Flexcards are built with the Lightning Component framework.

- **[Working with Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.flexcard_workflow.htm&release=264.0.0&type=5)**  
    Create and manage Flexcards in the designer in the Omnistudio standard runtime. The designer provides the standard components for building user interfaces within Salesforce. Create Flexcards in fewer steps. With the designer, Flexcards activation is instant.
- **[Open a Flexcard in a Canvas Instead of the Record Page Detail](https://help.salesforce.com/s/articleView?id=xcloud.os_update_the_flexcard_object_s_default_lightning_record_page_to_access_the_flexcard_designer_43333.htm&release=264.0.0&type=5)**  
    Omnistudio provides an intuitive canvas to easily set up Flexcards. If canvas view isn't available when you open a Flexcard, update the default Lightning record page for the Omni UI Card object. For example, the default record page is sometimes different after you migrate from the custom object data model to the standard object data model.
- **[Create a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_flexcard_25432.htm&release=264.0.0&type=5)**  
    Create a Flexcard by specifying a unique name and author. Optionally, save the Flexcard as a child card to embed it in other Flexcards. In the designer for a managed package, you can also configure its data sources and test parameters.
- **[Configure Flexcard Settings](https://help.salesforce.com/s/articleView?id=xcloud.os_set_up_a_flexcard_in_the_flexcard_designer_37646.htm&release=264.0.0&type=5)**  
    Specify your Flexcard’s behavior with the setup options. For example, add or update a data source, create an event listener, or add session variables.
- **[Add Elements to a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_add_elements_to_a_flexcard_25561.htm&release=264.0.0&type=5)**  
    Build your card by dragging elements into a state on the canvas. Add data fields, display, and input elements to your Flexcard. Show data generated dynamically from the Flexcard’s data source, or add static information. Rearrange, clone, delete, and adjust the widths of your elements as needed. Style an element and configure its properties in the Flexcard designer.
- **[Set Up Actions on a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_action_to_a_flexcard_25672.htm&release=264.0.0&type=5)**  
    Configure actions that users can complete on Flexcards to improve the self-service experience, and save time on manual tasks. Add actions to supported elements or add an action element to a Flexcard, and then configure the action settings. For example, you want to have a button that opens a URL for additional information. To do so, add an action to an existing image or add an action element for which you select an image. You can also set up sequential actions and configure each action’s trigger.
- **[Display Data on Flexcards Based on Conditions](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_display_data_on_flexcards_based_on_conditions.htm&release=264.0.0&type=5)**  
    Determine whether to apply conditions to individual Flexcard elements, to the entire Flexcard, or to both. Use states to control what’s available to users at the Flexcard level. For a more granular configuration, apply conditions to specific elements, fields, events, and more. For example, to show an alert icon for escalated cases, apply conditions to that icon. To show different Flexcards based on the payment status of an insurance account, create states for each status.
- **[Style a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_style_flexcard_elements_38751.htm&release=264.0.0&type=5)**  
    Configure the look and feel of a Flexcard by styling individual elements, fields inside elements, and entire states. Configure backgrounds, text, and borders; adjust dimensions and element spacing; apply classes and inline styles; make your element responsive; and more.
- **[Preview and Debug a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_preview_a_flexcard_41051.htm&release=264.0.0&type=5)**  
    Preview a Flexcard's appearance and test its functionality before you publish it to a Lightning page or to a page in an Experience Builder Aura site. Review how the Flexcard looks on multiple devices and test the functionality of interactive elements such as actions. Debug the Flexcard's data output, events, actions, and more.
- **[Activate and Publish a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_activateconfigureand_publish_flexcards_24744.htm&release=264.0.0&type=5)**  
    After you confirm that the Flexcard is ready, activate it. After activation, add the Flexcard to a Lightning page or to a page in an Experience Builder site.
- **[Export and Import Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.transfer_flexcards_and_sample_data_packs.htm&release=264.0.0&type=5)**  
    Import or export Flexcards to use them in another org, such as when you create them in a sandbox or to use sample data packs that Salesforce provides. When exporting or importing data packs for Flexcards, if you encounter Apex limit errors such as heap or CPU limits, reduce the size of the data pack by unselecting dependencies during the export process. Additionally, break the data pack into multiple smaller data packs. As a best practice, we recommend including no more than 10 elements in each data pack.
- **[Flexcards Context Variables](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_context_variables_42922.htm&release=264.0.0&type=5)**  
    To provide context to data sources, actions, and other components, add global and local context variables to a Flexcard. All variables are case-sensitive.
- **[Flexcards Omni Interaction Access Configuration](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_omni_interaction_access_configuration_38429.htm&release=264.0.0&type=5)**  
    In Omnistudio, limit access to data sources and update cache settings for the Omni UI Card object (Flexcard) across your org. Enable and disable data source types for an org, profile, or user level. Disable caching on the Platform Cache for all Flexcards. Enable Flexcards to cache asynchronously without waiting for the full caching process to finish.

## Flexcard Designer

Starting with Winter '25, create and manage Flexcards in the new designer included in Omnistudio standard runtime. The new designer provides the standard components for building user interfaces within Salesforce. It doesn’t require any package installation and is available with the Salesforce platform after the permissions are enabled. These designers are available to all new customers of Omnistudio. The existing designer on the managed package remains unchanged.

## Flexcard Workflow

Starting with Winter '25, use this workflow to create, configure, and publish Flexcards in the new designer included in Omnistudio standard runtime.

![Flexcard workflow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/Flexcard_Flowchart.png)

1. Create a Flexcard with a unique combination of name and author.
    
    See [Create a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_flexcard_25432.htm&release=264.0.0&type=5 "Create a Flexcard by specifying a unique name and author. Optionally, save the Flexcard as a child card to embed it in other Flexcards. In the designer for a managed package, you can also configure its data sources and test parameters.").
2. Configure the behavior, visual elements, and interactions that the Flexcard offers to your users. For example, configure settings, add fields for input data, navigation elements to open links, specify the elements’ responsiveness, and more. If needed, modify the style elements such as background and size to provide a customized experience to your users.
    
    See [Configure Flexcard Settings](https://help.salesforce.com/s/articleView?id=xcloud.os_set_up_a_flexcard_in_the_flexcard_designer_37646.htm&release=264.0.0&type=5 "Specify your Flexcard’s behavior with the setup options. For example, add or update a data source, create an event listener, or add session variables."), [Add Elements to a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_add_elements_to_a_flexcard_25561.htm&release=264.0.0&type=5 "Build your card by dragging elements into a state on the canvas. Add data fields, display, and input elements to your Flexcard. Show data generated dynamically from the Flexcard’s data source, or add static information. Rearrange, clone, delete, and adjust the widths of your elements as needed. Style an element and configure its properties in the Flexcard designer."), [Set Up Actions on a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_action_to_a_flexcard_25672.htm&release=264.0.0&type=5 "Configure actions that users can complete on Flexcards to improve the self-service experience, and save time on manual tasks. Add actions to supported elements or add an action element to a Flexcard, and then configure the action settings. For example, you want to have a button that opens a URL for additional information. To do so, add an action to an existing image or add an action element for which you select an image. You can also set up sequential actions and configure each action’s trigger."), [Set Up Conditions to a Flexcard Element](https://help.salesforce.com/s/articleView?id=xcloud.os_add_conditions_to_a_flexcard_element_35370.htm&release=264.0.0&type=5 "Apply conditions to Flexcards elements to show only relevant information to your users based on data field values. For example, on a Flexcard that summarizes the terms of a contract, only show reminder text when the contract renewal date is within a defined range."), and [Style a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_style_flexcard_elements_38751.htm&release=264.0.0&type=5 "Configure the look and feel of a Flexcard by styling individual elements, fields inside elements, and entire states. Configure backgrounds, text, and borders; adjust dimensions and element spacing; apply classes and inline styles; make your element responsive; and more.").
3. Preview the Flexcard, test its look and feel, and resolve issues as needed.
    
    See [Preview and Debug a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_preview_a_flexcard_41051.htm&release=264.0.0&type=5 "Preview a Flexcard's appearance and test its functionality before you publish it to a Lightning page or to a page in an Experience Builder Aura site. Review how the Flexcard looks on multiple devices and test the functionality of interactive elements such as actions. Debug the Flexcard's data output, events, actions, and more.").
4. After you confirm that the Flexcard is ready, activate it. Then, add the Flexcard as a standard component to a target page, such as an app page or community page.
    
    See [Activate and Publish a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_activateconfigureand_publish_flexcards_24744.htm&release=264.0.0&type=5 "After you confirm that the Flexcard is ready, activate it. After activation, add the Flexcard to a Lightning page or to a page in an Experience Builder site.").

## Flexcard Workflow in the Designer on a Managed Package

Use this workflow to create, configure, and publish Flexcards in the designer on a managed package.

To enable this designer, contact your account executive.

![Flexcard workflow in the designer on a managed package](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/flexcard_workflow_package_designer.png)

1. Create a Flexcard with a unique combination of name and author and, if needed, configuring the data source type and testing data retrieval.
    
    See [Create a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_flexcard_25432.htm&release=264.0.0&type=5 "Create a Flexcard by specifying a unique name and author. Optionally, save the Flexcard as a child card to embed it in other Flexcards. In the designer for a managed package, you can also configure its data sources and test parameters.") and [Configure Flexcard Settings](https://help.salesforce.com/s/articleView?id=xcloud.os_set_up_a_flexcard_in_the_flexcard_designer_37646.htm&release=264.0.0&type=5 "Specify your Flexcard’s behavior with the setup options. For example, add or update a data source, create an event listener, or add session variables.").
2. Configure the visual elements and interactions that the Flexcard offers to your users. For example, add fields for input data, navigation elements to open links, specify the elements’ responsiveness, and more. If needed, style elements such as for the background or the size to provide a customized experience for your users.
    
    See [Configure Flexcard Settings](https://help.salesforce.com/s/articleView?id=xcloud.os_set_up_a_flexcard_in_the_flexcard_designer_37646.htm&release=264.0.0&type=5 "Specify your Flexcard’s behavior with the setup options. For example, add or update a data source, create an event listener, or add session variables."), [Add Elements to a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_add_elements_to_a_flexcard_25561.htm&release=264.0.0&type=5 "Build your card by dragging elements into a state on the canvas. Add data fields, display, and input elements to your Flexcard. Show data generated dynamically from the Flexcard’s data source, or add static information. Rearrange, clone, delete, and adjust the widths of your elements as needed. Style an element and configure its properties in the Flexcard designer."), [Set Up Actions on a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_add_an_action_to_a_flexcard_25672.htm&release=264.0.0&type=5 "Configure actions that users can complete on Flexcards to improve the self-service experience, and save time on manual tasks. Add actions to supported elements or add an action element to a Flexcard, and then configure the action settings. For example, you want to have a button that opens a URL for additional information. To do so, add an action to an existing image or add an action element for which you select an image. You can also set up sequential actions and configure each action’s trigger."), [Set Up Conditions to a Flexcard Element](https://help.salesforce.com/s/articleView?id=xcloud.os_add_conditions_to_a_flexcard_element_35370.htm&release=264.0.0&type=5 "Apply conditions to Flexcards elements to show only relevant information to your users based on data field values. For example, on a Flexcard that summarizes the terms of a contract, only show reminder text when the contract renewal date is within a defined range."), and [Style a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_style_flexcard_elements_38751.htm&release=264.0.0&type=5 "Configure the look and feel of a Flexcard by styling individual elements, fields inside elements, and entire states. Configure backgrounds, text, and borders; adjust dimensions and element spacing; apply classes and inline styles; make your element responsive; and more.").
3. Preview the Flexcard, test its look and feel, and resolve issues as needed.
    
    See [Preview and Debug a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_preview_a_flexcard_41051.htm&release=264.0.0&type=5 "Preview a Flexcard's appearance and test its functionality before you publish it to a Lightning page or to a page in an Experience Builder Aura site. Review how the Flexcard looks on multiple devices and test the functionality of interactive elements such as actions. Debug the Flexcard's data output, events, actions, and more.").
4. Publish and deploy the Flexcard. After you confirm that the Flexcard is ready, activate it. Then, publish that component to a Lightning page, an Experience Cloud page, or an external site, depending on your Omnistudio version.
    
    See [Activate and Publish a Flexcard](https://help.salesforce.com/s/articleView?id=xcloud.os_activateconfigureand_publish_flexcards_24744.htm&release=264.0.0&type=5 "After you confirm that the Flexcard is ready, activate it. After activation, add the Flexcard to a Lightning page or to a page in an Experience Builder site.").