---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2b8993df9341f21a8bd24e0664ce06b8f33bac1675da7162c4b72a9008168ef
title: Create Console Components in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console2_components_create_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console2_components_create_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a33d23014ef5ab9a310ed9cdb1c0f1c437103a50c37dde0ce84eb7744cbd9c1
description: Developers and administrators typically follow these steps when creating components for a Salesforce console.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Create Console Components in Salesforce Classic

Developers and administrators typically follow these steps when creating components for a Salesforce console.

Even though you can create a variety of console components to solve many types of business problems, the process for creating components generally follows these steps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/images/icon_note.png)

Note

Due to third-party cookie restrictions in modern web browsers, Visualforce pages can’t load in Salesforce Classic console apps when third-party cookies are disabled. See [Visualforce Limitations in Salesforce Classic When Third-Party Cookies are Blocked](https://help.salesforce.com/s/articleView?id=003786014&type=1&language=en_US).

1. Developers create a Visualforce page or a canvas app.
2. Administrators add the Visualforce page or canvas app to page layouts to display content on specific pages or console apps to display content across all pages and tabs.
3. Administrators who add a component to page layouts choose the sidebar in which the console displays, such as right, left, top, or bottom, then select whether to add multiple components to a sidebar and arrange them as either a stack, tabs, or accordion
4. Administrators who add a component to apps specify the look and feel of the button used to access the component from the console’s footer, then assign the component to each console where they want users to access it
5. Users view the component when they access page layouts or click a button in the footer of a console.

#### See Also

- [Console Component Implementation Tips in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.console2_components_impl_tips.htm&release=264.0.0&type=5 "Before you create a component for a Salesforce console, review these tips.")
- [Add Console Components to Page Layouts in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.console2_components_create_page_layouts.htm&release=264.0.0&type=5 "After you create a console component, you can add it to page layouts so that users can access it from a sidebar in a Salesforce Console.")
- [Add Console Components to Apps in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.console2_components_create_app.htm&release=264.0.0&type=5 "After you create a console component, you can add it as a button in the footer of Salesforce console so users have access to it.")