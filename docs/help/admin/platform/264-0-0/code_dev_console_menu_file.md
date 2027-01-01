---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 967362381d525c612f8a39b7a425739151fd8db42a4cfe23cf140667b7c1058d
title: Developer Console File Menu
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_dev_console_menu_file.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_dev_console_menu_file.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d4669c25bd1ecfab1a9e474f21d9507f6fe45fc346429e4b39a5691b7403eaf
description: The Developer Console File menu allows you to manage your Apex triggers and classes, Visualforce pages and components, and static resources (text, XML, JavaScript, or CSS). It includes these options.
products:
  - Salesforce Platform
release: "264"
---
# Developer Console File Menu

The Developer Console **File** menu allows you to manage your Apex triggers and classes, Visualforce pages and components, and static resources (text, XML, JavaScript, or CSS). It includes these options.

- **New**: Creates a resource and opens it in the Source Code Editor. You can create these resources:
    - Apex class or trigger; To create an Apex trigger, first select the object to associate with the trigger.
    - Lightning application, component, event, interface, or tokens bundle
    - Visualforce page or component
    - Static resource file (text, XML, JavaScript, or CSS)
- **Open**: Launches a File Open window that allows you to browse and open your application code and data objects.
- **Open Resource**: Launches an Open Resource window that allows you to search for files by name.
- **Open Lightning Resources**: Launches an Open Lightning Resources window that allows you to search for Lightning components resources by name.
- **Open Log**: Opens the selected log in the Log Inspector. You can also access logs from the Logs tab.
- **Open Raw Log**: Opens the selected log, in plain text.
- **Download Log**: Saves a text copy of the selected log to your local machine.
- **Save**: Saves the item in the active tab.
- **Save All**: Saves changes in all the tabs open in your workspace. Use this option to save a set of dependent changes.
- **Delete**: Deletes the item in the active tab. You can only delete Apex classes, triggers, Visualforce pages, and static resource files.
- **Close**: Closes the active tab.
- **Close All**: Closes all the tabs open in your workspace. If any tab contains unsaved changes, you are prompted to save them.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)

Note As of API version 45.0, you can build Lightning components using two programming models: Lightning Web Components, and the original model, Aura Components. Lightning web components are custom HTML elements built using HTML and modern JavaScript. Lightning web components and Aura components can coexist and interoperate on a page. You cannot develop Lightning web components in the Developer Console.

#### See Also

- [Open Types with the File Open Window](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_menu_file_open.htm&release=264.0.0&type=5 "You can browse and open your application code and data objects from the Developer Console Open window.")
- [Source Code Editor](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_view_code_editor.htm&release=264.0.0&type=5 "The Developer Console includes a Source Code Editor with a collection of features for editing Apex and Visualforce code.")
- [Object Inspector](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_view_quick_schema.htm&release=264.0.0&type=5 "The Object Inspector provides a read-only reference for the fields of a standard or custom object, and their data types. To open the Object Inspector, click File > Open and select the object you want to view.")