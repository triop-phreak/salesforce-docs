---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2b81e1c2021c2a43eb45c5dba22f99309846b7be22c5ff1303126f496def715
title: Prerequisites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/quick-start/quick-start-prereqs.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-prereqs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11ad89572b39c1c81727cf1fa63ef26a8e05a1b660034c04606ae779dc921fb1
products:
  - Salesforce Platform
---

# Prerequisites

Get the appropriate access and tools to complete the quick start.

To get started, you must have these prerequisites.

-   Access to a Developer Edition organization for developing your canvas app. To install your canvas app, you need a Developer Edition org other than the one you use to create the canvas app.

    To create a Developer Edition org, go to [developer.salesforce.com/signup](https://developer.salesforce.com/signup) and follow the instructions for signing up for a Developer Edition organization.

    If you have an existing Developer Edition org, and, from Setup, you don’t see the menu item **Canvas App Previewer**, contact Salesforce.

-   “Customize Application” and “Modify All Data” user permissions. If you’re an admin, you most likely already have these permissions. Otherwise, you need to add them so that you can see the Canvas App Previewer and create canvas apps.
-   Git installed. Go here to install and configure Git: [https://help.github.com/articles/set-up-git](https://help.github.com/articles/set-up-git).

    After you install Git, you might need to configure SSH by using the keygen tool. See [https://help.github.com/articles/generating-ssh-keys](https://help.github.com/articles/generating-ssh-keys) for more information. If you’re using Windows, this tool is located in the Git \bin directory, which isn’t added to the path after you install Git. Add the \bin directory to your path by using Control Panel. Depending on your installation directory, the path might be something like C:\Program Files (x86)\Git\bin.

-   A GitHub account to clone the code example. Go here to set up a GitHub account: [https://github.com/plans](https://github.com/plans).
-   Maven 3.0 or greater installed to package the sample app. Go here to download and install Maven: [http://maven.apache.org/download.html](http://maven.apache.org/download.html).
-   A Heroku account if you want to run the app from Heroku. Go here to create a Heroku account: [https://api.heroku.com/signup](https://api.heroku.com/signup).
-   Heroku Toolbelt if you want to manage the Heroku app from the command line. Go here to download and install Heroku Toolbelt: [https://toolbelt.heroku.com](https://toolbelt.heroku.com/).

**note:** In Spring ’26, the ability to create new connected apps is disabled by default. We recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm) for all new Canvas integrations. To enable creation of new connected apps, contact Salesforce Customer Support.

**See Also**  


-   [Quick Start—Advanced](https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-intro.md)
-   [Supported Salesforce Editions](https://developer.salesforce.com/docs/platform/canvas-framework/introducing/canvas-framework-supported-editions.md)
-   [Clone the Project from GitHub](https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-clone-the-project.md)

