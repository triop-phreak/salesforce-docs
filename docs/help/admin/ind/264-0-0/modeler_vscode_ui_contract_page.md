---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a45073bf062b29ed364e2c5ed238fd4b5e2b28578ac595c28b67df9e19dceaa
title: Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ui_contract_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ui_contract_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47b93855bbcc7096516fc866402f6782ef8d222a85c980717fa090d05465c4d1
description: The Page element defines the layout of the UI Contract. A page can cover multiple display screens, depending on the device type and device orientation.
products:
  - Consumer Goods
release: "264"
---
# Page

The Page element defines the layout of the UI Contract. A page can cover multiple display screens, depending on the device type and device orientation.

- **[pagePattern](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_pagepattern.htm&release=264.0.0&type=5)**  
    The value of the pagePattern attribute determines which section types and how many you can use within a page.
- **[Bindings](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_pageheader_binding.htm&release=264.0.0&type=5)**  
    The Bindings element defines a container element that contains all the resource and binding data for UI controls.
- **[SplitScreenPage Pattern](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_splitscreenpage_pattern.htm&release=264.0.0&type=5)**  
    Use the SplitScreenPage pattern to divide the page into two sections, called LeftSection and RightSection.
- **[SingleSectionPage Pattern](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_singlesectionpage_pattern.htm&release=264.0.0&type=5)**  
    The SingleSectionPage pattern describes a page with only one section, called masterSection. The entire page is visible on all devices and doesn’t split to multiple device screens. Use the SingleSectionPage pattern to display a comprehensive overview of data from different sources, such as dashboard and cockpit on a single page.
- **[SingleSectionDialogPage Pattern](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_singlesectiondialogpage_pattern.htm&release=264.0.0&type=5)**  
    Use the SingleSectionDialogPage pattern to display a section in a popup dialog. The SingleSectionDialogage pattern allows only one section, called the masterSection.
- **[MultiSectionPage Pattern](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_multisectionpage_pattern.htm&release=264.0.0&type=5)**  
    The MultiSectionPage pattern consists of two vertical sections with no dependencies between them. It dynamically displays or hides a second section with a multi-area. The MultiSectionPage pattern requires one or more sections.
- **[MasterDetailSectionPage Pattern](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_masterdetailsectionpage_pattern.htm&release=264.0.0&type=5)**  
    Use the MasterDetailSectionPage pattern when data in one section influences data in another section. The two data sources must be linked to other data in the process context. A typical use case is a list view that contains overview data and a detail section that contains information about the selected item.
- **[HeaderLine](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_header.htm&release=264.0.0&type=5)**  
    The HeaderLine element indicates a new control section. HeaderLine is optional, and you can use it only one time on a page. It can contain any number of image buttons and dropdowns.