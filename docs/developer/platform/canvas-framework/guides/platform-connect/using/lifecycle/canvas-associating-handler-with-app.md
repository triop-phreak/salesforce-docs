---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c842d7f3930c6aa1d25d70d1d7361a94e651127a7b2271111bcefe479aa025fa
title: Associating Your CanvasLifecycleHandler with Your App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/using/lifecycle/canvas-associating-handler-with-app.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/canvas-associating-handler-with-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2620ad455f781c7094be9767d20947a76748b9eab35865055efc245973d7dcf2
products:
  - Salesforce Platform
---

# Associating Your CanvasLifecycleHandler with Your App

After you’ve created an Apex implementation class for CanvasLifecycleHandler, you need to associate it with your canvas app by adding the class name to your canvas app configuration settings.

Use the following steps to associate a Canvas.CanvasLifecycleHandler implementation with your canvas app.

1.  From Setup, enter `Apps` in the `Quick Find` box, then select **Apps**.

2.  Under Connected Apps, select the canvas app that you need to modify and click **Edit**.

3.  On the connected app edit page, under Canvas App Settings, add the Apex CanvasLifecycleHandler class name that you created into the `Lifecycle Class` field.


