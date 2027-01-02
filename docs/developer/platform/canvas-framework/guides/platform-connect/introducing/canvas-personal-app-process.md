---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 138ab2d8ec044fc909fc74769530c4cd1ecca4e3890617adb2600a3a4dc4478b
title: Canvas Personal App Process
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/introducing/canvas-personal-app-process.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-personal-app-process.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b63c17841d606f901051a6b869db806d9714e9dd66749323ebb1ec0e37c4cb73
products:
  - Salesforce Platform
---

# Canvas Personal App Process

Creating a canvas personal app is similar to creating any canvas app. However, you distribute a canvas personal app directly to end users, who install it via a link that you provide, integrating the app with their Salesforce data. After the app is installed, end users run it right from the Chatter tab.

Here’s how to make canvas personal apps available to end users.

1.  You verify that the organization administrator has enabled personal apps within the destination organization. For details, see [Enabling Canvas Personal Apps within an Organization](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-personal-app-enable-org.md).
2.  You create the app, and specify that it’s a canvas personal app. For details, see [Making an App a Canvas Personal App](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-personal-app-create.md).
3.  The end user clicks the app link that you’ve provided. For example, the link could be a button on your website, or delivered in an email. Clicking the link invokes the OAuth approval process for the app. Here’s an example of what a link to the app looks like:

    ```nolang
    https://MyDomainName.my.salesforce.com/services/oauth2/authorize?response_type=code&client_id=<your_client_id>&redirect_uri=<your_redirect_uri>
    ```

4.  When prompted, the end user approves the app and allows access to Salesforce data.
5.  The OAuth approval flow triggers the canvas installer in asynchronous mode. The canvas installer gets context information for the app from the API, and installs the app’s metadata. The app is installed in the background, and the end user receives an email when installation is complete.

    **note:** Only the canvas personal app’s metadata is installed. Any additional components that are typically packaged with a canvas app are not installed with the app. This means that users get only the functionality they need, and installation is quick and lightweight. However, if the administrator chooses to install the canvas personal app for the entire organization, the additional package components are installed, as with any canvas app.

6.  The user starts using the canvas personal app by clicking the app’s icon from the Chatter tab.

**See Also**  


-   [Canvas App Process](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-app-process-overview.md)
-   [Making an App a Canvas Personal App](https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-personal-app-create.md)

