---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b77b6702cbf1849194459a2f1c4f6b496414eaa63fcdacd1f5248db581393ef5
title: UI Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ui_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3183b349fb30346a362082fc05821dcfe0f70c6098176784745317ad65931f3
description: A UI contract describes the UI in different design layers, and each layer is defined by a UI pattern. A UI pattern describes the recurring features, layouts, and controller structures, such as adding sections to a page. Add features and UI controls like calendar, images, and tables to a section or area. Use a UI contract to customize the appearance and features of an application page. Define layouts, fields, menus items, and their data sources.
products:
  - Consumer Goods
release: "264"
---
# UI Contract

A UI contract describes the UI in different design layers, and each layer is defined by a UI pattern. A UI pattern describes the recurring features, layouts, and controller structures, such as adding sections to a page. Add features and UI controls like calendar, images, and tables to a section or area. Use a UI contract to customize the appearance and features of an application page. Define layouts, fields, menus items, and their data sources.

A UI contract is called by a View action in a corresponding process contract. Both the UI contract and the process contract that calls it are stored in the same folder in the Modeler.

To add a UI contract to a new or existing module, run the `sf modeler add workspace` CLI command in your Modeler workspace. Make sure a valid process contract exists in the module before you run the command.

Here’s a sample snippet of the UI contract.

```markup
<UIDescription name="Application::OverviewUI" schemaVersion="0.0.0.5" xmlns="UISchema.xsd" simpleEditorOnly="true">
    <!-- UIDescription element definition-->
     <Page>
       <!-- Page element definition-->
	<PageHeader>
  	  <!-- PageHeader  element definition-->
   		<Section>
		    <!-- Section element definition-->
     		<Area >
		    <!-- Area element definition-->
          			 <GroupElement name="name">
         				<InputArea name="Coordinates" disabled="true">
 			   	<!-- UIControl element definition-->
        			</GroupElement>
</Area >
</Section>
</PageHeader>
      </Page>
</UIDescription>
```

- **[UIDescription](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_uidescription.htm&release=264.0.0&type=5)**  
    UIDescription contains all the elements that make up the UI contract and the meta information about the contract. The UIDescription element can contain the Page sub-element.
- **[Edit and Access Rights](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_edit_access_rights.htm&release=264.0.0&type=5)**  
    The call attribute in permission bindings for buttons and tabs determines the editability or visibility of the menu item or tab.
- **[Page](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contract_page.htm&release=264.0.0&type=5)**  
    The Page element defines the layout of the UI Contract. A page can cover multiple display screens, depending on the device type and device orientation.
- **[Section Control](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_section.htm&release=264.0.0&type=5)**  
    The Section element defines a generic section that encapsulates smaller logical units than pages and contains one or more areas. A section should never split across multiple display screens at run time. A section can cover a portion of a display screen or all of it.
- **[Area](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_area.htm&release=264.0.0&type=5)**  
    An area is a part of a section and describes a genetic area in the User interface. Areas contain one or more UI controls. You can use different area patterns to further define the layout of a section.
- **[UI Controls](https://help.salesforce.com/s/articleView?id=ind.ui_controls.htm&release=264.0.0&type=5)**  
    A UI control is any interface component displayed to the user that includes a range from simple labels to complex map or camera controls. UI controls define related elements such as touch events for buttons or text change events for text fields.
- **[UI Controls (Adaptive UI)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contro_adaptive_ui.htm&release=264.0.0&type=5)**  
    A UI control is any interface component displayed to the user that includes a range from simple labels to complex map or camera controls. Adaptive UI controls are specifically optimized for mobile touch interactions, offering dynamic layouts, collapsible sections, and touch-first responsive design.
- **[Bindings](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contract_bindings.htm&release=264.0.0&type=5)**  
    The `Bindings` element defines a container element that contains all resource and binding data for UI controls. It has no attributes.
- **[Use UIPluginV2](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_uipluginv2_parent.htm&release=264.0.0&type=5)**  
    A UIPluginV2 is an XML file that contains configurations for HTML, CSS, and JavaScript. You can create a single UIPluginV2 control element within a single occurrence of the Area or Card element. Use the UIPluginV2 control element in UI contracts for customizations, such as display images and text in the Consumer Goods Cloud Offline Mobile App. For example, you can place your logo in the app. However, we recommend that you use UIPluginV2 only if none of the core elements fit your need. Using UIPlugin impacts the runtime and memory because UIPlugin is an iFrame.