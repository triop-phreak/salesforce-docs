---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 330e7d32ccb7430c9592a511296b91a6085813770f71dd90d651cf686e83ad4e
title: Upload the Canvas Connected App Package
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/quick-start/quick-start-publish-canvas-app.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-publish-canvas-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54fbcac7832e695a7d249f27ff9bddcacdcee07d7d637043471b0a4948920cb1
products:
  - Salesforce Platform
---

# Upload the Canvas Connected App Package

Now that you packaged the canvas app, you’re ready to upload the package.

Uploading the package creates an installation link that you can provide to anyone who needs to install your canvas app in their org.

**note:** This task assumes that you completed the steps at [Package the Connected App for Canvas](https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-package-canvas-app.md).

1.  In Salesforce, from Setup, enter `Packaging` in the `Quick Find` box, then select **Package Manager**.

2.  In the Packages list, click the Hello World Package link.

3.  On the Package Detail page, click **Upload** to publish the managed package.

4.  In the `Version Name` field, enter Spring 2026 Beta. Keep the default Version Number of 1.0 and Release Type of Managed—Beta.

5.  Click **Upload**.

    **note:** A canvas app can be installed only in an org other than the one you’re developing in.


After the upload completes, the Version Detail page appears. The Installation URL field contains the URL that you can use to install the canvas app in another org. You also receive a notification email that contains the installation URL.

**See Also**  


-   [Quick Start—Advanced](https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-intro.md)
-   [Package the Connected App for Canvas](https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-package-canvas-app.md)
-   [Publishing Your App](https://salesforce.com/us/developer/docs/packagingGuide/index_Left.htm#StartTopic=Content/packaging_distributing.htm)
-   [Install the Canvas App](https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-install-canvas-app.md)

