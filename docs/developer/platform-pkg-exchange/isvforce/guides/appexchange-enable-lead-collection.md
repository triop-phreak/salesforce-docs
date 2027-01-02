---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff7fb3294ccaa4b68e13cf20763b48b9f30b08f43607099d85d0c92a9475ea98
title: Enable AgentExchange Lead Collection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/appexchange-enable-lead-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-enable-lead-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d580d61478c3e594cf83b3e72943be45bd46bdea3c382205fc57a177361640f8
products:
  - AppExchange
---

# Enable AgentExchange Lead Collection

Collect leads when customers interact with your AgentExchange listings.

## Before You Begin

Before you enable lead collection, verify that the Salesforce org that receives leads is ready.

-   You must receive leads in a standard Salesforce org, not a Developer Edition org.
-   The org where you receive leads must have Web-to-Lead enabled.
-   Require reCAPTCHA Verification must be disabled in your Web-to-Lead settings.

|User Permissions Needed| |
|-----------------------|--|
|To edit AgentExchange listings:|Manage Listings|

## Steps

1.  Go to the Partner Console.

    See [Access the AgentExchange Partner Console](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-launch-partner-console.md).

2.  On the Listings tab, click a listing tile.

3.  Click **Grow Your Business**.

4.  Specify the Salesforce org where you want to receive the leads. We recommend using your partner business org so that you can manage leads and licenses from a single, convenient location.

5.  Enable lead collection for one or more activities, and complete any required setup. If customers must contact you for installation instructions, select **Install the solution**. To check the installation method for this listing, go to the Link Your Solution step (1).

    ![A screenshot of the Installation Method section of the Link Your Solution Listing Builder step](https://developer.salesforce.com/docs/media/appexchange_installation_method.png)

6.  Save your changes.


**See Also**  


-   [Installation Methods for AgentExchange Solutions](https://developer.salesforce.com/docs/platform/isvforce/guide/appexchange-install-apps.md)

