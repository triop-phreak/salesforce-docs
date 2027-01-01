---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cb796eac55d7ba7bb249ec42fb34fd51f0eaba1140176130d3b4f4d78bf128a
title: Lightning Page Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lightning_page_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lightning_page_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: daf1f8569b4cf0584f841f8686309d5bd159055a3f2b681a613a37816ba81c1f
description: You can create different types of Lightning pages with the Lightning App Builder. After you set a Lightning page’s type, you can’t change it.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Lightning Page Types

You can create different types of Lightning pages with the Lightning App Builder. After you set a Lightning page’s type, you can’t change it.

## App Page

App pages are supported both in the Salesforce mobile app and Lightning Experience.

Use an app page to create a home page for a third-party app that you can add directly into the Salesforce mobile app and Lightning Experience navigation menus. Your users then have an app home page where they can quickly access the most important objects and items.

Add global actions to an app page to enhance its functionality. Global actions allow a user to do things from your app page, such as add call details, create and update records, send email, and create a task. When a user visits a Lightning page in the Salesforce mobile app, the page’s actions appear in its action bar. In Lightning Experience, actions appear in the highlights panel at the top of the page.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)

Important Create actions in the full Salesforce site before adding them to your app page.

App pages support only global actions. Standard Chatter actions, such as Post, File, Link, and Poll, aren’t supported.

When a user visits an app page in the Salesforce mobile app or Lightning Experience, only the actions that you specify for the page are displayed. If you haven’t specified any actions, no actions appear.

## Command Center Page

Build role-specific Command Center experiences with the Command Center page type. Assign pages to user groups and arrange components in grid layouts. Create multiple specialized pages within an app, unlike standard home pages limited to one per app. Command Center pages are supported in Lightning Experience with Command Center. This feature is available for Enhanced Omni-Channel customers for supported editions. To enable this feature for your organization, contact Salesforce.

## Email Application Pane

Create custom email application panes to let users work with Salesforce content that’s most relevant to them in Microsoft® Outlook® and Gmail™. Custom email application panes are supported in Salesforce Classic and Lightning Experience.

## Forecasts Page

Create custom forecasts pages to include all the information that sales leaders require to drive accurate forecasts that support your unique business. The Forecasts Page type is available when Salesforce Forecasting is enabled, and is supported for desktop in Lightning Experience only.

## Home Page

Create Home pages with features relevant to specific types of users, and assign the customized pages to different apps or app-and-user-profile combinations. Custom Home pages are supported in Lightning Experience only.

## Omni Supervisor Page

Create custom Omni Supervisor tabs to present customized information to supervisors. Configure tabs, including custom tabs, on the Supervisor Configurations page. Custom Omni Supervisor tabs are supported in Lightning Experience and with Enhanced Omni-Channel only.

## Quick Action Page

A Lightning page that defines the UI for a page-based quick action. Configure the fields, sections, visibility rules, and layout that users see when they trigger the action. You can build a quick action page once in Lightning App Builder and associate it with multiple quick actions. When you update the quick action page, your changes apply to all actions that use it.

Quick action pages are supported for desktop only, and are supported for object-specific quick actions only, not global actions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note

Page-based quick actions and quick action pages is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

## Record Page

With a record page, you can create a customized version of an object’s record page, tailoring it to your users’ needs. Custom record pages are supported in Lightning Experience and the Salesforce mobile app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Actions you see on Lightning Experience record pages and the Home page are taken from object and global page layouts. You can’t add, edit, or remove actions on these pages using the Lightning App Builder.

#### See Also

- [Create an App Page with the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_app_page.htm&release=264.0.0&type=5 "Create a page for an app that you can add directly into Lightning apps and the Salesforce mobile app. Your users can then easily access the objects and items that are most important in that app.")
- [Create and Configure Lightning Record or Home Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&release=264.0.0&type=5 "Use the Lightning App Builder to add, remove, or reorder components on a record or Home page to give users a customized view.")