---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 397fb7d219fe3472b677fa91a94ca32ad6eea6b5a82343ceaa269649e57251d4
title: Install the Canvas App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/quick-start/quick-start-install-canvas-app.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-install-canvas-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b4f8eb679aaa8abe184bf939a53432b078059c8c63b6711ac856a223b708fcd
products:
  - Salesforce Platform
---

# Install the Canvas App

Uploading the packaged canvas app creates the installation link. You can then use this link to install the canvas app in another org.

Beta packages can be installed only in sandbox or Developer Edition orgs, otherwise, you receive an error.

**note:** This task assumes that you completed the steps at [Upload the Canvas Connected App Package](https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-publish-canvas-app.md).

1.  Open a browser and enter the canvas app installation URL in the browser address bar. If you’re in the process of developing your canvas app, be sure to log out of your development org before you install the app.

    The installation URL looks something like: `https://login.{instance}.salesforce.com/services/packaging/installPackage.apexp?p0=04eU0000000AWNA`.

2.  When prompted, enter your login credentials for the org in which you’re installing the package.

3.  The Package Installation Details page appears. In the Package Components list, you should see the Hello World canvas app. Click **Continue**.

4.  Click **Next** and then click **Install**.

After the package installation completes successfully, you receive an email notification.

**See Also**

- [Quick Start—Advanced](https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-intro.md)
- [Upload the Canvas Connected App Package](https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-publish-canvas-app.md)
- [Supported Salesforce Editions](https://developer.salesforce.com/docs/platform/canvas-framework/introducing/canvas-framework-supported-editions.md)
- [Configure Who Can Access the Installed Canvas App](https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-config-who-can-access-installed-canvas-app.md)
