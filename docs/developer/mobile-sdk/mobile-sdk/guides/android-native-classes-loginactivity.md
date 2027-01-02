---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e47ab51f401c596a7a9359c4bfba0cdc1169703c394421cb1f86499df099d3f1
title: LoginActivity Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/android-native-classes-loginactivity.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/android-native-classes-loginactivity.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0369add8f6fd17ee370b16853e7b523b98722412b82761618c0f6453510cc32
products:
  - Mobile App
---
# LoginActivity Class

`LoginActivity` defines the login screen. The login workflow is worth describing because it explains two other classes in the activity package. In the login activity, if you press the Menu button, you get three options: **Clear Cookies**, **Reload**, and **Change Server**. **Change Server** launches an instance of the `ServerPickerActivity` class, which displays **Production** and **Sandbox** servers and an **Add Connection** option. When a user clicks **Add Connection**, `ServerPickerActivity` launches an instance of the `CustomServerURLEditor` class. This class displays a popover dialog that lets you type in the name of the custom server. Apps that subclass `LoginActivity` can override `onAuthFlowCancelled()` when the user leaves login with **Back** or by dismissing the login Custom Tab. Backgrounding, rotation, **Back** on a locked screen, the optional **Login for Admin** tab, and a successful OAuth redirect don't call `onAuthFlowCancelled()`.
