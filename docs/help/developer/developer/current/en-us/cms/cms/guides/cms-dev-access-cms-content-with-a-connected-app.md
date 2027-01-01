---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1cec312c01d4ebcb4f6e5cdb41118fb65baac4422cee75398a4a4b1a849e4e1b
title: Access CMS Content with a Connected App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-access-cms-content-with-a-connected-app.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-access-cms-content-with-a-connected-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1e188729b51df620a1a7d7c3aa3581c11d9430212729afaaab4ffa467c99834
products:
  - Salesforce CMS
---
# Access CMS Content with a Connected App

A connected app is a framework that enables an external application to integrate with Salesforce using APIs and standard protocols. To share CMS content with a system that doesn’t have a direct integration with CMS, develop a connected app. A connected app can access the CMS content and import it to the other system.

## Before You Begin

Before you develop a connected app, complete steps 1 and 2 in [Display CMS Content in Other Systems](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-display-cms-content-in-other-systems.md).

## Retrieve the CMS Content

To develop a connected app that copies CMS content to another system such as Marketing Cloud or Heroku, perform these steps.

- [Authenticate a Connected App with CMS](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-authenticate-a-connected-app-with-cms.md)
- [Retrieve CMS Channels with a Connected App](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-retrieve-cms-channels-with-a-connected-app.md)
- [Retrieve CMS Content with a Connected App](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-retrieve-cms-content-with-a-connected-app.md)
- [Search CMS Content with a Connected App](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-search-cms-content-with-a-connected-app.md)

## Import CMS Content to Another System

After you retrieve the CMS content, the remaining steps vary based on the system that you want to share content with. Converting the CMS content to another format is a possibility. To determine the necessary steps, read the receiving system’s documentation.

## See Also

- [Import and Display CMS Content in Marketing Cloud](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-import-and-display-cms-content-in-marketing-cloud.md)
- [_Salesforce Developers Blog_: Build Static Sites with Salesforce CMS Headless APIs](https://developer.salesforce.com/blogs/2020/10/build-static-sites-with-salesforce-cms-headless-apis-and-heroku.html)
