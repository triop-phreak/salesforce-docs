---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37ca19e020070a50f8ed8d3a7fe0ea4a88756d8d48d1920f7b2f6cbfee3ae14b
title: Custom Help in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customhelp_classic.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customhelp_classic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b99d83eb228a56df3dbcd552094de884b39738de8bf22ef42a9e1af139c8e2ee
description: In Salesforce Classic, object-level help replaces the links for a custom object or external object page. Replace built-in Salesforce Help with documentation that’s customized for your users.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Custom Help in Salesforce Classic

In Salesforce Classic, object-level help replaces the links for a custom object or external object page. Replace built-in Salesforce Help with documentation that’s customized for your users.

- **[Object-Level Help in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.customhelp_getting_started_olh.htm&release=264.0.0&type=5)**  
    Help your users by providing object-level help for all custom objects and external objects. This way, when your users click the **Help for this Page** link on your custom object, they’ll find useful information that’s relevant to your custom object. When you add custom help to a custom or external object, the **Help for this Page** link on those object pages displays your custom help instead of generic help. Your users can access the custom help content from the object home (overview), detail, and edit pages, list views, and related lists.
- **[Define Object-Level Help in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.customhelp_defining_object_level_help.htm&release=264.0.0&type=5)**  
    Object-level help overrides the **Help for this Page** links for a custom object or external object with your own help content contained in a Visualforce page. To make object-level help available to all your users, create a Visualforce page that contains your help content. Then edit the custom or external object definition to reference the page. Object-level help becomes available to all your users instantly.
- **[Create a Custom Object Help Page with Static Content in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.customhelp_create_olh_visualforce_simple.htm&release=264.0.0&type=5)**  
    If you know HTML, it’s easy to add help to your custom objects by writing the content in HTML and saving it in a Visualforce page. No need to learn Visualforce. Just use the template that we provide.
- **[Create Custom Object Help with a PDF File in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.customhelp_create_olh_visualforce_pdf.htm&release=264.0.0&type=5)**  
    Add help to your custom objects by creating Visualforce pages that redirect to PDF help files or a URL. No need to learn Visualforce. Just use the template that we provide.
- **[Object-Level Help Considerations in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.customhelp_create_olh_best_practices.htm&release=264.0.0&type=5)**  
    Before defining object-level help text for your custom or external objects, review these best practices and implementation considerations.
- **[Define Org-Level Help in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.replacing_online_help.htm&release=264.0.0&type=5)**  
    If you rename standard tabs, objects, fields, and other related user interface labels, you can also replace the built-in Salesforce Help with documentation that’s customized specifically for your users. To replace the built-in help, simply provide a URL to your custom help. This feature is available for Salesforce Classic only.