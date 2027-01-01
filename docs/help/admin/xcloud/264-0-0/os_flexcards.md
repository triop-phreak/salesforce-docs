---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 446463f9d4d8e9fdb4c5d9e629e393979301aecb3689f6b447f50057eb6598fe
title: Flexcards (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_flexcards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 529a8e8102984db024c9e416c995ebb3f6638874783c8fc8bf60d8ad3cc7d4cc
description: For the managed package runtime, build customer-centric, industry-specific UI components and applications on the Salesforce platform with Flexcards. Display Salesforce object information along with distinct, clickable actions that change according to the context in which they appear and based on the information that they contain.
products:
  - Omnistudio
release: "264"
---
# Flexcards (Managed Package)

For the managed package runtime, build customer-centric, industry-specific UI components and applications on the Salesforce platform with Flexcards. Display Salesforce object information along with distinct, clickable actions that change according to the context in which they appear and based on the information that they contain.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Create and design Flexcards with the Flexcard Designer, a declarative tool with a drag interface, WYSIWYG editing, and graphic user interfaces to style individual elements.

Flexcards are built with the Lightning Web Components programming model.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21468e52">
              <p style="margin-bottom:0;">Required Versions</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required Versions" class="slds-cell-wrap" style="vertical-align:top;" headers="d21468e52 ">
              <p style="margin-bottom:0;">Available beginning with Vlocity Insurance and Health Summer '20 and CME
                Fall '20.</p>
            </td>

          </tr>
        </tbody>
      </table>

Creating UI components with Flexcards is all about sourcing the data and displaying and organizing the returned information in a meaningful way.

## Cards

The Flexcard component contains a combination of pertinent information and links to processes within a specific context based on the data source provided.

By default, a Flexcard loops through records returned from its data source and displays the list of records in containers called cards. These rendered cards are visible at run time in the Flexcard Designer in Preview and on an active Flexcard component published on a Lightning or Community page.

An account card, for example, can include unique account information, such as:

- Status
- Priority or service level agreement
- Creation date
- Company logo

Actions on an account card might include:

- Closing a case
- Opening a new case
- Creating a task

Each action can launch an Omniscript. Depending on the action type, an action can also update an Omniscript, fire an event, open a web address or web app, display a flyout, or update a field value.

## Flyouts

You can design a card to launch an action that when clicked, opens a child card, Custom LWC, or an Omniscript embedded in a popover or window. A card flyout contains additional information and actions related to the parent card.

## Data Sources

Choose from a number of data source options to retrieve data to display data from a Salesforce object or API on your Flexcard.

## Design and Layout

Build a Flexcard by dragging elements onto its canvas. Add data fields, action, data tables, charts, menus, icons, images, and more.

Update the look of each element with the graphic user interfaces available in the Style panel when an element is clicked. For example, to update the text for a data field, you can enter the name of a font, and change the text color with a color picker interface.

Make your Flexcard responsive by setting widths for available viewport breakpoints.

## Publish Options

After activating your Flexcard, which generates a Lightning web component to add to a Lightning or Community page, you can configure publishing options. For example, configure your component's icon, and where your component is allowed to be published.

## Deploy and Publish Flexcards

After activating a Flexcard, you can add the generated LWC to a Lightning or Experience page.

Beginning Summer '21, see [OmniOut](https://help.salesforce.com/s/articleView?id=xcloud.os_omniout.htm&release=264.0.0&type=5 "For the managed package runtime, run LWC Omniscripts and Flexcards off-platform on third-party websites with OmniOut for Omniscripts and OmniOut for Flexcards. Display Omniscripts and Flexcards and connect to Salesforce from a content management system's (CMS) external website. Run an Omniscript or Flexcard on your external site by adding the component to the OmniOut project, integrating OmniOut into your application, and deploying your application to your CMS.").

- **[Flexcard Designer (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_designer.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Flexcard Designer is a declarative tool with a drag interface and WYSIWYG editing that makes it easy to build user interface (UI) Lightning web components without code. Build interfaces rich in information and with actions relevant to your customer's context. You can also create the look and feel of your Flexcard by styling individual elements from graphic user interfaces (GUIs) built into the designer.
- **[Get Started with Flexcards (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_get_started_with_flexcards.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Flexcards provide a set of components for building UI components and applications on the Salesforce platform. Here are some key resources to help you navigate the Flexcard Designer and guide you through common tasks.
- **[Managed and Unmanaged Components in Managed Packages (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_managed_and_unmanaged_components_in_managed_packages.htm&release=264.0.0&type=5)**  
    For the managed package runtime, managed Flexcard components visible in the Lighting App and Community Builders and shipped in the managed package in your org, work as-is. As in, you can add them to a Lightning or Community page without having to use the Flexcard Designer.
- **[Flexcard Designer Changes and Enhancements (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_designer_changes_and_enhancements.htm&release=264.0.0&type=5)**  
    For the managed package runtime, changes in functionality affect how you must configure your Flexcard and how your Flexcard performs.
- **[Flexcard Designer Considerations (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_designer_considerations.htm&release=264.0.0&type=5)**  
    For the managed package runtime, the Flexcard Designer doesn’t support all functions, features, and data sources available in the Vlocity Cards Designer.
- **[Create a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, configure basic settings and data source options when creating a Flexcard in the Flexcard Designer. After creating a Flexcard you can update additional options and start building your user experience.
- **[Activate, Configure, and Publish Flexcards (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_activateconfigureand_publish_flexcards.htm&release=264.0.0&type=5)**  
    For the managed package runtime, after creating a Flexcard, activate it to generate a custom-generated LWC, which you can then add to a Lightning or Experience page.
- **[Run Flexcards Outside of Salesforce with OmniOut (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_run_flexcards_outside_of_salesforce_with_omniout.htm&release=264.0.0&type=5)**  
    For the managed package runtime, run Flexcards off-platform on third-party websites with OmniOut for Flexcards. Display Flexcards and connect to Salesforce from a content management system's (CMS) external website. Run a Flexcard on your external site by adding the component to the OmniOut project, integrating OmniOut into your application, and deploying your application to your CMS.
- **[Flexcard Elements (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_elements.htm&release=264.0.0&type=5)**  
    For the managed package runtime, build a Flexcard in the Flexcard Designer by dragging elements from the Build panel onto the canvas. Each element can be styled and properties configured within the Designer. For example, add an action link styled as a button with or without an icon.
- **[Flexcard States (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_states.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Flexcards have states. Each state displays a list of fields, a data source, and one or more actions. You can also associate a state with one or more flyouts, which show supplemental data displayed as a modal or popover.
- **[Work With Data in the Flexcard Designer (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_work_with_data_in_the_flexcard_designer.htm&release=264.0.0&type=5)**  
    For the managed package runtime, in the Flexcard Designer, you can get data from a variety of data sources and view the data JSON returned. You can then display the data automatically using specific elements, such as a datatable, or manually using variables.
- **[Set Up a Flexcard in the Flexcard Designer (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_set_up_a_flexcard_in_the_flexcard_designer.htm&release=264.0.0&type=5)**  
    For the managed package runtime, configure optional settings for your Flexcard in the Setup panel of the Flexcard Designer. For example, update a data source, create an event listener, add session variables, and so on.
- **[Style Flexcard Elements (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_style_flexcard_elements.htm&release=264.0.0&type=5)**  
    For the managed package runtime, configure the look and feel of a Flexcard by styling individual elements, fields inside elements, and entire states. From the Style panel in the Flexcard Designer, design backgrounds, text, and borders; adjust heights, widths, and spacing inside and between elements; apply classes and inline styles; make your element responsive; and more.
- **[Pass Concatenated Strings As Values in Flexcards (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_pass_concatenated_strings_as_values_in_flexcards.htm&release=264.0.0&type=5)**  
    For the managed package runtime, pass concatenated strings as the value for supported Flexcard element properties. For example, pass a breadcrumbs path like {Parent.parentPath}>{Parent.type}>{Name} in the **Value** property of an **Attribute** of a child Flexcard.
- **[Set a Private Variable at Runtime in a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_set_a_private_variable_at_runtime_in_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, set a private variable in a Flexcard to define and evaluate its value only at runtime, when the Flexcard is accessed in Preview or on a record page. Use the Set Values action to set the value of the `Flex.varname` private variable. You can then create a condition to display or hide content depending on the variable's value.
- **[Enable Tracking on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_tracking_on_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, enable user interaction tracking from a Flexcard action or child Flexcard element to publish tracked data with OmniAnalytics. The tracking feature sends tracked information from the Flexcard element to the Vlocity Tracking Service, which is then published by OmniAnalytics.
- **[Flexcard Designer Preview (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcard_designer_preview.htm&release=264.0.0&type=5)**  
    For the managed package runtime, preview your Flexcard's appearance and test functionality before publishing it to a Lightning or Community page. Test how your Flexcard looks on multiple devices. Test the functionality of interactive elements such as actions. Debug your Flexcard's data output, events, and actions.
- **[View a Flexcard at Different Viewport Breakpoints (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_view_a_flexcard_at_different_viewport_breakpoints.htm&release=264.0.0&type=5)**  
    For the managed package runtime, adjust the size of your Flexcard's canvas to test for responsiveness. Use the Viewport Dropdown in the Flexcard Designer to mimic the sizes of a desktop, laptop, and smaller mobile devices.
- **[Download a Flexcard LWC from the Flexcard Designer (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_download_a_flexcard_lwc_from_the_flexcard_designer.htm&release=264.0.0&type=5)**  
    For the managed package runtime, download your Flexcard LWC from the Flexcard designer. Download your LWC to debug and inspect issues.
- **[Download an Off-Platform Flexcard LWC from the Flexcard Designer (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_download_an_off_platform_flexcard_lwc_from_the_flexcard_designer.htm&release=264.0.0&type=5)**  
    For the managed package runtime, download an off-platform Flexcard LWC from the Flexcard designer. Download your LWC to inspect code.
- **[Create a Public Property for a Flexcard LWC in the Flexcard Designer (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_public_property_for_a_flexcard_lwc_in_the_flexcard_designer.htm&release=264.0.0&type=5)**  
    For the managed package runtime, in the Flexcard Designer, define an attribute that creates a public property whose value is set in the Lighting App Builder and Experience Builder. Call the attribute within the Flexcard as a session variable (`{Session.AttName}`) where merge fields are supported, such as in a Text element and a data source parameter.
- **[Add Custom Labels to Supported Fields on a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_custom_labels_to_supported_fields_on_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, add custom labels to supported Flexcard element fields with the `{Label}` merge field. Custom labels are custom text values that can be accessed from Apex classes, Visualforce pages, or Lightning components. Add custom labels if your Flexcard supports multiple languages. The values can be translated into any language Salesforce supports.
- **[Pass Data from an LWC Omniscript to an Embedded Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_pass_data_from_an_lwc_omniscript_to_an_embedded_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, to populate data fields and perform actions on a Flexcard embedded in an LWC Omniscript, you can pass data from an Omniscript's data JSON to the Flexcard. Embed a Flexcard inside an LWC Omniscript with the Custom Lighting Web Component element.
- **[Reload a Flexcard After Updating an LWC Omniscript in a Flyout (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_reload_a_flexcard_after_updating_an_lwc_omniscript_in_a_flyout.htm&release=264.0.0&type=5)**  
    For the managed package runtime, update information on a Flexcard after saving changes to an LWC Omniscript embedded in a flyout. Add a flyout action on a Flexcard that triggers an event, and create an event listener on the card to refresh. When the card you want to refresh hears the event, it executes a Card Reload action.
- **[Access the ContextId of a Flexcard on an Experience Site (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_access_the_contextid_of_a_flexcard_on_an_experience_site.htm&release=264.0.0&type=5)**  
    For the managed package runtime, on an Experience site, to view record data on a Flexcard that uses the `{recordId}` context variable in an Input Map to pass a ContextId to an Apex Remote, Omnistudio Data Mapper, or Integration Procedure data source, you must add and configure a recordId property. Add the recordId property in your Flexcard's configuration file, then configure the property on the Experience page.
- **[Configure Community Profiles for Flexcards (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_community_profiles_for_flexcards.htm&release=264.0.0&type=5)**  
    For the managed package runtime, ensure that your users see Flexcards on Experience Builder sites by configuring user profile settings. Enable the appropriate interface first. Then configure custom object permissions and Apex class access.
- **[Flexcards Versioning and Cloning (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_versioning_and_cloning.htm&release=264.0.0&type=5)**  
    For the managed package runtime, Flexcards supports versioning and cloning. You can create an identical copy of a Flexcard based on how you want to use the new version.
- **[Delete a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_delete_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, delete a Flexcard from the Flexcards home tab in your org. Once deleted it cannot be retrieved.
- **[Import a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_import_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, import a Flexcard as a data pack from another environment into your org.
- **[Download Flexcard Sample Data Packs (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_download_flexcard_sample_datapacks.htm&release=264.0.0&type=5)**  
    For the managed package runtime, download sample Flexcard data packs with configured Flexcard elements and settings to import into your org. For example, download a Flexcard data pack that displays how to pass data from a parent Flexcard to a child Flexcard.
- **[Export a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_export_a_flexcard.htm&release=264.0.0&type=5)**  
    For the managed package runtime, export a Flexcard as a data pack to import to other environments. You can export one or more Flexcards from the Flexcards home tab or from within the Flexcard Designer.
- **[Flexcards Context Variables (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_context_variables.htm&release=264.0.0&type=5)**  
    For the managed package runtime, global and local context variables are available to a Flexcard to provide context to data sources, actions, and other components. All variables are case sensitive.
- **[Flexcards Troubleshooting Considerations (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards_troubleshooting_considerations.htm&release=264.0.0&type=5)**  
    For the managed package runtime, when working within the Flexcard Designer, you may run into issues that require some troubleshooting to resolve. Before contacting support, consider these troubleshooting articles.