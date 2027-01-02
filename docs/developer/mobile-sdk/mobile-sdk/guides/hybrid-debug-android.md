---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 20e2dba233075d9ac5f90102c0bc590ab8b11fd2f2a094da1bf32365c6b12256
title: Debugging a Hybrid App On an Android Device
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/hybrid-debug-android.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/hybrid-debug-android.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8200eaec9e5a67c2fb3134f1721683df417297f8b8dd255cb91ac4b28f517a9a
products:
  - Mobile App
---
# Debugging a Hybrid App On an Android Device

To debug hybrid apps on Android devices, use Google Chrome.

The following steps summarize the full instructions posted at [https://developer.chrome.com/docs/devtools/remote-debugging](https://developer.chrome.com/docs/devtools/remote-debugging)

1.  Enable USB debugging on your device: [https://developer.chrome.com/docs/devtools/remote-debugging](https://developer.chrome.com/docs/devtools/remote-debugging)

2.  Open Chrome on your desktop (development) machine and navigate to: `chrome://inspect`

3.  Select **Discover USB Devices**.

4.  Select your device.

5.  To use your device to debug a web application that’s running on your development machine:

    1.  Click **Port forwarding…**.

    2.  Set the device port and the localhost port.

    3.  Select **Enable port forwarding**. See [https://developer.chrome.com/docs/devtools/remote-debugging/local-server](https://developer.chrome.com/docs/devtools/remote-debugging/local-server) for details.
