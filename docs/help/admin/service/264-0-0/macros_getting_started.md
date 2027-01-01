---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f71f644c2336c134a639ff92dc5f80f3a01435ca331fe4bc3f4ba8fbd7a91a9a
title: Prerequisites for Macros
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/macros_getting_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.macros_getting_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b72c49a13e21f523c556a4160a7a8b590f21cf666ad7b69af4eaa08404a1b130
description: Before you create and run macros, ensure that your org meets the prerequisites for using macros and then add the macros widget or utility to your app.
products:
  - Service Cloud
release: "264"
---
# Prerequisites for Macros

Before you create and run macros, ensure that your org meets the prerequisites for using macros and then add the macros widget or utility to your app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Support for macros is different in Salesforce Classic and Lightning Experience.

In Salesforce Classic, macros are supported on objects with both feed-based layouts and quick actions. Typically, this support includes (but is not limited to): accounts, cases, contacts, and leads. You can only add the Macros widget to the Salesforce Console for Service.

In Lightning Experience, macros are supported on all standard objects except Campaign, and on custom objects that allow quick actions and have a customizable page layout. You can add the Macros utility to any Lightning app, including apps with standard navigation and console navigation such as the Sales and Service Console apps.

The following prerequisites apply to Salesforce Classic and Lightning Experience:

- Make sure that the record page you want to use macros with includes a publisher, like the Chatter component, and the actions you want to use, like Email or Log a Call. To customize the page layout, edit the page in Setup.
- Add the Macros widget or utility to the app.
    
    In Salesforce Classic, add the Macros widget to the app from the Apps page in Setup. Look for the Choose Custom Console Components section and add the widget there.
    
    In Lightning Experience, add the Macros utility to the app from the App Manager in Setup.
- Users must have the appropriate user permissions to create and run macros. We recommend that you create a permission set with your desired permissions for the macro object.
    
    To allow users to create and manage their own macros, give them create, edit, and delete permission on the macro object. To allow users to run irreversible macros, such as macros that send emails or update field values, go to the Administrative Permissions section, and select **Manage Macros Users Can’t Undo**.

If you are using macros in Salesforce Classic, there are two more prerequisites:

- Enable feed tracking on the object that you want to run macros on.
- Use a feed-based layout on the object that you want to run macros on.

#### See Also

- [Customize Actions with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.adding_actions_using_ple.htm&type=5&language=en_US)
- [Create Macros in Lightning Experience](https://help.salesforce.com/s/articleView?id=service.macros_create_lightning.htm&release=264.0.0&type=5 "To create a macro in Lightning Experience, use the Macro Builder—an easy-to-use point-and-click builder.")
- [Create Macros in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.macros_create.htm&release=264.0.0&type=5 "To create macros in Salesforce Classic, use the macro widget.")