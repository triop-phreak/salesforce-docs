---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9424b03e7e749bdfa12ced80e957b83f5dffe4e1e434d5d35c95bfdd52ef10ef
title: Get Started Developing for CMS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-developer-guide.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-developer-guide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06254efc4ee8730c0620110922ea936b9a2da5c990527ce8e3dfab0f6e086317
products:
  - Salesforce CMS
---
# Get Started Developing for CMS

Content management systems (CMS) give you the power to reuse content rather than having to duplicate it. Using a CMS, you can provide content to multiple sites and also centrally update it to keep it current everywhere. Experience Cloud has two CMS options. Salesforce CMS is built into your org for curating and sharing content with multiple channels. Salesforce CMS allows you to manage different language versions of your content and control who creates content. The second option is CMS Connect, a tool for embedding content from a third-party CMS in your site.

Use Salesforce APIs to perform different tasks programmatically in CMS.

## Key CMS Concepts

Before developing for CMS, learn about these key concepts.

### Content types

When a user creates content, such as a blog or event, the content type determines its fields and how each field behaves. For example, a blog has a field dedicated to the author’s name to separate it from the body. For more information, see [CMS Content types](https://help.salesforce.com/articleView?id=cms_customcontenttypes.htm) in Salesforce Help.

### Channels

You can share content in your CMS workspaces with other endpoints via a CMS channel. You use a CMS channel to connect to B2C Commerce Cloud, Marketing Cloud, Heroku, LEX apps, or a third-party site using headless APIs. Public channels manage content intended for a public audience, such as marketing emails, websites, custom apps, and more. For more information, see [CMS Channels in Salesforce CMS](https://help.salesforce.com/articleView?id=cms_channel_overview.htm) in Salesforce Help.

### Content Delivery Network (CDN)

For high-performance delivery of public content, use a content delivery network (CDN). Use our CDN partner, or use a CDN of your own. The easiest way to get started is to use a default domain hosted by our CDN partner. For more information, see [Salesforce's CDN for Digital Experiences Overview](https://help.salesforce.com/s/articleView?id=platform.community_builder_cdn_overview.htm) in Salesforce Help.

### Workspaces

CMS workspaces are the primary organizing and security principle in the Digital Experiences app. Use CMS workspaces to create and organize your content, set languages, and select contributors. Then, share your curated content to Experience Builder sites or other endpoints, including Marketing Cloud, Heroku, custom apps, and more. Workspaces also help limit access to the content. For more information, see [CMS Workspaces](https://help.salesforce.com/articleView?id=cms_cmsworkspace_overview.htm) in Salesforce Help.

### Contributors

A contributor is a user that has access to CMS. Contributors are either content admins or content managers. Content admins have access to perform administrative tasks in the workspace, and content managers have access to create and modify content. For more information, see [Role-Based Access in Salesforce CMS](https://help.salesforce.com/articleView?id=cms_access_control_overview.htm) in Salesforce Help.

### Importing content

Import images, news, documents, or custom content types, into a workspace in Salesforce CMS by uploading a .zip archive of JSON files. Transfer content from an external source or CMS, or mass-import images from an external digital asset manager (DAM), for product enrichment. For more information, see [Import Content into Salesforce CMS](https://help.salesforce.com/articleView?id=cms_import_content.htm) in Salesforce Help.

## APIs

You can use these APIs to perform different tasks programmatically in CMS.

### Tooling API

Use Tooling API to create custom content types from JSON objects and retrieve content node types. For more information, see [ManagedContentType](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_managedcontenttype.htm) in _Tooling API_.

### Metadata API

Use Metadata API to create custom content types from XML components. To make calls to Metadata API with the Salesforce command-line interface (CLI), use [mdapi](https://developer.salesforce.com/docs/atlas.en-us.sfdx_cli_reference.meta/sfdx_cli_reference/cli_reference_force_mdapi.htm#cli_reference_force_mdapi) commands. For more information, see [ManagedContentType](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_managedcontenttype.htm) in _Metadata API Developer Guide_.

### Connect REST API

Use Connect REST API to retrieve content from CMS for use in other systems. For more information, see [CMS Managed Content Resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_managed_content_resources.htm) and [Enhanced CMS Workspaces Resources](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_resources_managed_content_enhanced_resources.htm) in _Connect REST API Developer Guide_.

### Connect in Apex

Use Connect in Apex to retrieve content from CMS for use in other systems. For more information, see [ManagedContent Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContent_static_methods.htm#apex_ConnectAPI_ManagedContent_static_methods) and [ManagedContentDelivery Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContentDelivery_static_methods.htm#apex_ConnectAPI_ManagedContentDelivery_static_methods) in _Apex Reference Guide_.

### Third-Party APIs

In Salesforce’s enhanced CMS, use third-party APIs to create custom components for the CMS content editor. Use sidebar extensions to add productivity features, such as spell checkers, grammar and tone editors, content recommendations, and translation services, to your content workflow. For more information, see [Build and Deploy Sidebar Extensions in the CMS Content Editor](https://developer.salesforce.com/blogs/2022/08/build-and-deploy-sidebar-extensions-in-the-cms-content-editor) in _Salesforce Developers’ Blog_.
