---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43080710b859aa5267029f9f6a736e7054f6b84e55ae3c42665c8f40d034327c
title: Import and Display CMS Content in Marketing Cloud
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/cms/cms/guides/cms-dev-import-and-display-cms-content-in-marketing-cloud.md
canonical_url: https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-import-and-display-cms-content-in-marketing-cloud.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93f6e2b22b3a9a475545552385ac2cf55a63045b961bf49cfe8dcce09c3296f6
products:
  - Salesforce CMS
---
# Import and Display CMS Content in Marketing Cloud

In Marketing Cloud, Content Builder can use CMS content for CloudPages and other types of messaging. To import CMS content for use in Marketing Cloud, use public channels or develop a connected app that retrieves the content from CMS and copies it to Marketing Cloud. Alternatively, you can use the CMS Sync AppExchange package to take content directly from Salesforce CMS and put it into your email.

**tip:** A connected app is a framework that enables an external application to integrate with Salesforce using APIs and standard protocols. If you don’t want to use a connected app, use public channels or you can use [CMS Sync](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N3u00000MSz71EAD) from AppExchange.

## Before You Begin

Before you configure Marketing Cloud for access to CMS, complete steps 1 and 2 in [Display CMS Content in Other Systems](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-display-cms-content-in-other-systems.md).

## Step 1: Generate Authentication Credentials for CMS

In your connected app, use OAuth credentials to authenticate with CMS.

1.  From Setup, in the Quick Find box, enter `Apps`, and select **App Manager**.
2.  Click **New Connected App** and enter the details for your app.
3.  Enable OAuth for the connected app, and enter a callback URL. CMS directs the connected app to that address after authentication completes, so this URL must have corresponding code in your app.
4.  Click **Save** and then click **Continue**. In the API section, copy the Consumer Key and Consumer Secret because you need them in your app code.

## Step 2: Set Up the Destination Folder in Marketing Cloud

In Marketing Cloud, Content Builder assets are organized by folder.

1.  Create a [Content Builder folder](https://help.salesforce.com/articleView?id=mc_ceb_folder_management.htm&type=5) for the CMS content.

    **tip:** To improve organization, create subfolders for each type of shared CMS content.

2.  To get the ID for the new CMS content folder, select its parent folder and enable **Show Folders**. Click the gear icon and select the ID column. The connected app uses this ID to store the files in the correct location, so save it for later use.

## Step 3: Set Up the API Integration Component

Marketing Cloud packages use an API integration component to allow a package access to the API. Create a package and generate the API credentials.

1.  From Marketing Cloud Setup, in the Quick Find box, enter `Apps`, select **Installed Packages**, and add a package.
2.  Add an API integration component to the package.
3.  Save the Client ID, Client secret, Salesforce Marketing Cloud Authentication URL, and Salesforce Marketing Cloud REST URL for use in the connected app.

## Step 4: Develop Code to Access CMS Content

Now that CMS and Marketing Cloud are configured for access, develop the connected app. Use these guides to develop code that authenticates with CMS and retrieves CMS content.

- [Authenticate a Connected App with CMS](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-authenticate-a-connected-app-with-cms.md)
- [Retrieve CMS Channels with a Connected App](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-retrieve-cms-channels-with-a-connected-app.md)
- [Retrieve CMS Content with a Connected App](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-retrieve-cms-content-with-a-connected-app.md)
- [Search CMS Content with a Connected App](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-search-cms-content-with-a-connected-app.md)

## Step 5: Develop Code to Import CMS Content to Marketing Cloud

After your connected app retrieves content from CMS, you develop the code that imports your content to Marketing Cloud.

1.  [Authenticate with Marketing Cloud](https://developer.salesforce.com/docs/atlas.en-us.mc-app-development.meta/mc-app-development/access-token-s2s.htm) in Marketing Cloud Package Development.
2.  [Add Text CMS Content to Marketing Cloud](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-add-text-cms-content-to-marketing-cloud.md).
3.  [Add Image CMS Content to Marketing Cloud](https://developer.salesforce.com/docs/platform/cms/guide/cms-dev-add-image-cms-content-to-marketing-cloud.md).

## Step 6: Display Imported Content in Marketing Cloud

After the content is moved to Marketing Cloud you can use it in Content Builder. In Content Builder, select **Content**, and then select the destination folder that you created in [Step 2](#step-2-set-up-the-destination-folder-in-marketing-cloud).
