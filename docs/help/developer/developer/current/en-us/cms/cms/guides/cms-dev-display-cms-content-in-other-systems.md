---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a39a5fa89fc122c447d300134ce4fa6fd7ba49c37d546278a583e4bb12acaed8
title: Display Salesforce CMS Content
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-display-cms-content-in-other-systems.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-display-cms-content-in-other-systems.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 625d4b0f93c989430b5b3f206b409ab06c7e6e3287318da47499c2c9f5b66176
products:
  - Salesforce CMS
---
# Display Salesforce CMS Content

You can use CMS content in your Experience Builder sites and other systems by configuring CMS to allow access to the content and integrating other systems with CMS. For B2C Commerce Cloud, use built-in integration features to access the CMS content. For Experience Builder sites, add your site as a channel in your CMS workspace. For Marketing Cloud, Heroku, and other systems, use public channels or develop a connected app to access the CMS content.

## Step 1: Prepare CMS Content

Before you share CMS content, consider the content’s workspace and its content type.

When you assign a channel to a workspace, the channel can be used to select any content in that workspace. If your workspace contains content that you don’t want to share, place that content in a different workspace.

An integration uses content types to determine how to handle and display content. To ensure that content displays correctly, create custom content types for each type of content.

## Step 2: Set Up CMS for Sharing Content

Create a CMS channel to share content with the other system.

1.  Create a CMS channel that matches the type of integration.
2.  Assign the CMS channel to the desired workspaces.

## Step 3: Integrate CMS

The integration steps vary based on the system you want to share content with.

- [Display CMS Content in B2C Commerce Cloud](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-display-cms-content-in-b2c-commerce-cloud.md)

You can use CMS content in B2C Commerce Cloud on Page Designer pages or as assets for content slots. CMS channels provide the connection to CMS. B2C Commerce Cloud components allow Page Designer and content slots to access the content.

- [Display CMS Content in Experience Builder Sites](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-display-cms-content-in-sites.md)

After you set your Experience Builder site as a channel in your CMS workspace, add content to your site, and then display it by:

  - Using standard components for your Aura sites
  - Using data binding with components in Build Your Own (LWR) sites
  - Creating custom Lightning web components backed by CMS data

- [Import and Display CMS Content in Marketing Cloud](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-import-and-display-cms-content-in-marketing-cloud.md)

In Marketing Cloud, Content Builder can use CMS content for CloudPages and other types of messaging. To import CMS content for use in Marketing Cloud, use public channels or develop a connected app. This example uses a connected app to retrieve the content from CMS and copy it to Marketing Cloud.

- [Build Static Sites with Salesforce CMS Headless APIs and Heroku](https://developer.salesforce.com/blogs/2020/10/build-static-sites-with-salesforce-cms-headless-apis-and-heroku.html) (Salesforce Blog)

For external systems like Heroku, use public channels or develop a connected app. This blog shows how a connected app retrieves the content from CMS, converts it to a format that the other system can import, and imports the content.

If your integration uses a connected app, you can create an interface for users to initiate the connected app to copy new CMS content. For more information, see [Create a Panel to Initiate Content Sync](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-create-a-panel-to-initiate-content-sync.md).

## See Also

- [Custom Content Types](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-custom-content-types.md)
- [_Salesforce Help_: Create a Workspace](https://help.salesforce.com/articleView?id=cms_cmsworkspace-create.htm)
- [_Salesforce Help_: Create a CMS Channel](https://help.salesforce.com/articleView?id=cms_channel_create.htm)
- [_Salesforce Help_: Add a Channel to a CMS Workspace](https://help.salesforce.com/articleView?id=cms_cmsworkspace-adddestination.htm)
