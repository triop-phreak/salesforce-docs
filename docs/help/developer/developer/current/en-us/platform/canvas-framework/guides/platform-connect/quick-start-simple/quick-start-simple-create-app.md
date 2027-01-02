---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e67eccc7f6ec232654edfb0ddcd2df33a66224602379aa583dd98f9fc9abc04
title: Create the App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/quick-start-simple/quick-start-simple-create-app.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-simple-create-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aea91c4c59877c7e09ec9ddf4baed95baa577949b038981a37e961dbed822413
products:
  - Salesforce Platform
---

# Create the App

Create the Heroku “hello world” app and the associated canvas app in Salesforce.

1.  In Salesforce, from Setup, enter `Canvas App Previewer` in the `Quick Find` box, then select **Canvas App Previewer**.

2.  Click **Heroku Quick Start**.

3.  The `Framework` field is **External Client App**. You can’t change the framework selection. Your canvas app is created using the [external client app framework](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm).

    Creation of a canvas app using the connected app framework is disabled by default and is no longer recommended. To enable creation of new connected apps, contact Salesforce Customer Support.

4.  In the `Template` field, select **Java – Quick Start Template**.

5.  In the `Canvas App Name` field, enter a unique name of up to 30 characters.

6.  In the `Heroku App Name` field, enter a unique name of up to 30 characters that begins with a letter and contains only lowercase letters, numbers, and dashes. The _newappName_ must be unique across all Heroku apps. This name becomes part of the URL for your app, for example, _newappName_.herokuapp.com.

7.  In the `Auth Type` field, select **API Key**. Find the API key associated with your account on the Heroku `My Account` page.

8.  Click **Create**. The app displays in the left navigation pane.

    If you see the error “Error [Read timed out] executing POST to Heroku clone REST service,” then the operation timed out when it tried to contact Heroku. You can check the status of Heroku at [http://status.heroku.com](http://status.heroku.com).

9.  Click the link to your new app.

    The app appears, and you see the message `Hello User.FullName`, as well as other information about the current user.


You just created a canvas app—congratulations! You can see your canvas app only in the Canvas App Previewer until you set the locations where it can appear by following the steps in:

-   [Set the Canvas App Location for External Client Apps](https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-simple-set-app-location-eca.md)—Use an external client app for all new Canvas integrations after Spring ’26.
-   [Set the Canvas App Location for Connected Apps](https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-simple-set-app-location.md)—Older Canvas integrations can use connected apps, but new connected app creation is disabled after Spring ’26.

The location setting defines where a user sees your app after it’s installed in their org.

Behind the scenes, Heroku Quick Start sets the canvas app’s `Permitted Users`, which includes admin-approved users and your profile. For example, if your user profile is System Administrator, that profile is added to the canvas app you created, and any users with that profile can access the canvas app.

We recommend that you inspect the code to see how the canvas app works. The source code for the app is available in the [canvas-quickstart-java](https://github.com/forcedotcom/canvas-quickstart-java) public GitHub repository. Use the example code to learn how to decode and validate the canvas signed request in your app.

**See Also**  


-   [Quick Start](https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-simple-intro.md)
-   [Prerequisites](https://developer.salesforce.com/docs/platform/canvas-framework/guide/quick-start-simple-prereqs.md)
-   [Canvas Limits](https://developer.salesforce.com/docs/platform/canvas-framework/reference/canvas-framework-limits.md)

