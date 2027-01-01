---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d3a2d879f7ffa8c2d72e763d68bdccb69182da2e49299fef7739bc36fefdb7a
title: Configure Your Audio Device and Incoming Work Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_enable_work_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_enable_work_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42ba83c1ea119bee9202dd82ec67371339ac1d19bff4c54e481f9175f8f2ef99
description: If you receive phone calls on the wrong audio device, change the device. Also, to ensure that you don't miss an incoming work item in Omni-Channel, enable audible signals. In case you navigate away from the Omni-Channel component window, set up visual notifications as well.
products:
  - Service Cloud
release: "264"
---
# Configure Your Audio Device and Incoming Work Notifications

If you receive phone calls on the wrong audio device, change the device. Also, to ensure that you don't miss an incoming work item in Omni-Channel, enable audible signals. In case you navigate away from the Omni-Channel component window, set up visual notifications as well.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

1. To change the audio device, click the Settings icon on the Omni-Channel component and choose your preferred devices under Input and Output.
    
    The devices you choose are set only for your current browser. For example, if you choose a device for Google Chrome, that device isn’t set for Mozilla Firefox. This feature isn’t available in the Apple Safari browser. By default, phone calls are taken through the same speakers and microphone your system device uses.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)
    
    Tip Selecting audio devices in the Omni-Channel Settings doesn't guarantee their use. To troubleshoot audio device output or input issues, check browser and computer audio settings. For more help, contact your Salesforce admin, Salesforce Voice telephony provider, or IT rep.
2. To be notified about new work, turn on settings in the operating system and browser applications so that you can receive the notifications.
3. To see visual alerts, click the Settings icon in the Omni-Channel component, and then turn on **Show new work notifications in the browser**.
    
    When a new work item is assigned and the browser window isn’t in focus, you receive the alert.
4. To choose a preferred device for receiving notification sounds from Omni-Channel, click the Settings icon again and, under Ringer Output, choose the device.
    
    The device you choose is only set for your current browser. For example, if you choose a device for Google Chrome, that device isn’t set for Mozilla Firefox. This feature isn’t available in Apple’s Safari browser.
5. To check for the expected Ringer Output sound, click **Test Notification Sound**.