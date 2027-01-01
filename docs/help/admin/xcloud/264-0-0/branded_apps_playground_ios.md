---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: debe8dd8338d1fa22188d6e9ee25808d4806914fbff40bbc8e17b3076a4e07e6
title: Playground App for iOS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_playground_ios.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_playground_ios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63d9f85e2b84f1770574e7c4571edcc367479ca38b094411e0c6534deb7e9aed
description: There are some additional steps to get the app installed and set up for testing on iOS.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Playground App for iOS

There are some additional steps to get the app installed and set up for testing on iOS.

1. Install the Apple TestFlight app ([https://apps.apple.com/us/app/testflight/id899247664](https://apps.apple.com/us/app/testflight/id899247664)) from the App Store onto each test device.
2. Install the Playground app from Apple TestFlight ([https://testflight.apple.com/join/H5ShLSZs](https://testflight.apple.com/join/H5ShLSZs)).
3. Alternatively, you can install the Playground app using this QR code.
    
    Open the camera on your device and hold it in front of the QR code to scan it.
    
    ![Playground App QR Code](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_playground_qr.png)
    
    Tap on the notification at the top of the screen after the QR code is scanned, then tap **Install** on the TestFlight page..
4. Open the Playground app.
5. Tap **Accept** on the End-User License Agreement page.
6. After the Experience Cloud Site Information page loads, tap **Specify Experience Cloud Site Details**.
7. Enter the URL of the Experience Cloud site into the first field. Optionally, if your org uses its own unique login URL you can enter it here.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)
    
    Note Make sure that you provide a complete Experience Cloud site URL that begins with ‘https://’ and ends with ‘/s/’.
    
    Required: Experience Cloud URL
    
    Optional: Login URL
8. Tap **Continue**.

That’s it. Now your Playground app is configured for your Experience Cloud site and testing can begin on iOS.

- **[Enable Cross-Website Tracking for the Publisher Playground App (iOS)](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_playground_cross_site_tracking.htm&release=264.0.0&type=5)**  
    With iOS 14, Apple placed additional tracking restrictions on third-party applications. These tracking restrictions can prevent your custom web content from appearing in the Publisher Playground app.
- **[Show or Hide Login Bar](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_playground_login_bar.htm&release=264.0.0&type=5)**  
    The Publisher Playground app lets you show a login bar so you can see when a login page is loaded within a webview. When the login into an Experience Cloud site is successful, the login bar automatically disappears.