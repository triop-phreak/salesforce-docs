---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1df3d7362b59b9bd40cc094a350f6f05c15ed7c131af13e89ae9988eaab58a3d
title: Debug a Mobile Component (Chrome)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/s1_branded_apps_playground_chrome_debug.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_playground_chrome_debug.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b8d3eeb93cd011b4d2571fa464f885bc859dec12e2dde99eb37a3d2b648ea7f
description: Use the virtual device builds to debug your Experience site app.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Debug a Mobile Component (Chrome)

Use the virtual device builds to debug your Experience site app.

1. On your desktop development machine, open Chrome.
2. Enter this URL into the location bar, and then press Enter: `chrome://inspect/#devices`.
    
    A list of remote debugging targets appears.
3. Find your active emulated device in the list. Then, select **Remote Target** | **Inspect**.
    
    Chrome opens a remote debugging window. On one side of the window is the current webview in the Android emulator, which is the page holding your mobile component. On the other side of the window are Chrome DevTools, which you can use to debug your component in the same way you debug it in Chrome running on your desktop.
    
    To learn more about Chrome DevTools, see [Remote debug Android devices](https://developer.chrome.com/docs/devtools/remote-debugging/).