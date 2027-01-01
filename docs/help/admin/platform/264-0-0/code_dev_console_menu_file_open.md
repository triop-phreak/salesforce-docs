---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 433a9c86300895eb7ee0841454f3f9c3b905b0f77ceff373fc1518b08ae480ee
title: Open Types with the File Open Window
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/code_dev_console_menu_file_open.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.code_dev_console_menu_file_open.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64f138158aba41d4c3c5095100454d7ea582c4f74b77b2b371c28247658318f5
description: You can browse and open your application code and data objects from the Developer Console Open window.
products:
  - Salesforce Platform
release: "264"
---
# Open Types with the File Open Window

You can browse and open your application code and data objects from the Developer Console Open window.

![Developer Console open dialog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/code_dev_console_open_dialog.png)

To navigate to an item in the Open window:

1. In the Setup Entity Type column, click the type of the item you want to find.
2. In the Entities column, scroll and find the item to examine.
    
    To filter the displayed items, click the **Filter** text box and enter the filter criteria to match.
3. To see related items in the Related column, click the item once.
    
    For example, click an object to see the Apex classes that use it.
4. To open the item in a new tab, double-click it or select it and click **Open**.
    
    Code files open in the Source Code Editor, while data objects open in Object Inspector view.

You can browse and open the contents of packages in your org in the **File** | **Open** window. You can see the complete contents of packages and open the code files and custom objects contained in a package. You can see package items, such as custom fields and validation rules, in the list, but you can’t view them in detail.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)

Note

You can’t view or edit the contents of managed packages that you’ve installed in your org. You can browse, open, and edit the classes, objects, and other entities in your installed unmanaged packages as if you had created those entities yourself.

The Packages entity type includes only packages that you’ve created, not managed or unmanaged packages that you’ve installed.

#### See Also

- [Source Code Editor](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_view_code_editor.htm&release=264.0.0&type=5 "The Developer Console includes a Source Code Editor with a collection of features for editing Apex and Visualforce code.")
- [Log Inspector](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_view_system_log.htm&release=264.0.0&type=5 "The Log Inspector is a context-sensitive execution viewer in the Developer Console. It shows the source of an operation, what triggered the operation, and what occurred next. Use this tool to inspect debug logs that include database events, Apex processing, workflow, and validation logic.")
- [Object Inspector](https://help.salesforce.com/s/articleView?id=platform.code_dev_console_view_quick_schema.htm&release=264.0.0&type=5 "The Object Inspector provides a read-only reference for the fields of a standard or custom object, and their data types. To open the Object Inspector, click File > Open and select the object you want to view.")