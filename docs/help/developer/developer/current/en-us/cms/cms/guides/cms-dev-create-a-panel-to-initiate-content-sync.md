---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90889c86b3e2b922411a9eaad06aabc42c10e12a6cdf0689be64e76c0deaa674
title: Create a Panel to Initiate Content Sync
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-create-a-panel-to-initiate-content-sync.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-create-a-panel-to-initiate-content-sync.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e10dcf4fbd5e0baf278052145695c409975410e8aa10cf2d91cc8d1194c6e6db
products:
  - Salesforce CMS
---
# Create a Panel to Initiate Content Sync

After you develop a connected app that copies CMS content to another system, you can create an interface for users to initiate the connected app to copy new content.

Here’s a screenshot of a sample content sync panel:

## Before You Begin

To create a content sync panel, you need these items.

- A connected app that syncs content from CMS to Marketing Cloud, Heroku, or another system
- An HTTPS endpoint that triggers your connected app to initiate the sync

## Create a Panel

- [Step 1: Configure a Remote Site](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-step-1__configure-a-remote-site.md)
- [Step 2: Write Apex to Send an HTTP Call to the Connected App](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-step-2__write-apex-to-send-an-http-call-to-the-connected-app.md)
- [Step 3: Create a Lightning Web Component for the Content Sync Panel](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-step-3__create-a-lightning-web-component-for-the-content-sync-panel.md)
- [Step 4: Add a Tab for the Content Sync Panel](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-step-4__add-a-tab-for-the-content-sync-panel.md)

## See Also

- [Display Salesforce CMS Content](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-display-cms-content-in-other-systems.md)
- [Access CMS Content with a Connected App](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-access-cms-content-with-a-connected-app.md)
