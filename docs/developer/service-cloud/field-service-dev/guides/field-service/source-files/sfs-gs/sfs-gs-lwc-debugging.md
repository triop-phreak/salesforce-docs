---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46f34d780637b43cc6cad2fd9629df6493844eaecf9ce1899733ea9886f894d5
title: Debug Lightning Web Components in the Field Service Mobile App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/sfs-gs/sfs-gs-lwc-debugging.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/sfs-gs-lwc-debugging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5dd9f50f03e10427c1ac2a30cfeaca27fb2f211ec677643dc9942a5ccb5df65
products:
  - Field Service
---

# Debug Lightning Web Components in the Field Service Mobile App

The best way to develop and debug your Lightning web components is the same way you develop and debug *anything* built with HTML, CSS, and JavaScript: with the debugging tools built into your web browser.

-   For debugging on Android, use [Chrome DevTools](https://developer.chrome.com/docs/devtools/)
-   For debugging on iOS, use [Safari Web Inspector](https://developer.apple.com/safari/tools/)

Next, this section walks you through connecting your desktop browser’s developer tools to the WebView within the Field Service mobile app. From there, debugging an LWC running on a mobile device is like any other web app debugging session.

-   **[Install Local Development Server Plugin](https://developer.salesforce.com/docs/service/field-service-dev/guide/sfs-gs-lwc-debugging-setup.md)**  


    Whether you’re debugging your component for iOS or Android, you must first install the LWC Development Server for mobile.

-   **[Debug in iOS](https://developer.salesforce.com/docs/service/field-service-dev/guide/sfs-gs-lwc-debugging-ios.md)**  


    Connect Safari Web Inspector on your desktop to the WebView in the Field Service mobile app where your LWC is running.

-   **[Debug in Android](https://developer.salesforce.com/docs/service/field-service-dev/guide/sfs-gs-lwc-debugging-android.md)**  


    Connect Chrome DevTools on your desktop to the WebView in the Field Service mobile app where your LWC is running.


