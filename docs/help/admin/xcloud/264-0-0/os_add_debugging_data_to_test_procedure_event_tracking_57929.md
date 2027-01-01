---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43150f7b0adea0423709d6d143ed2d4dd327a7d6df53a989825086d66a13b62d
title: Add Debugging Data to Test Procedure Event Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_debugging_data_to_test_procedure_event_tracking_57929.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_debugging_data_to_test_procedure_event_tracking_57929.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4114e84f1cb2f00763aa0b8d12f09ea33e35be5265e93bae30d9f0a95e727fe5
description: When you run a Test Procedure in the Preview tab, JSON data for debugging is included in the Errors/Debug Output pane. To include this debugging data in VlocityTrackingEntry__c object records under the StepDebugInfo JSON node, you can set the value of the OmniAnalyticsTrackingDebug custom setting to True.
release: "264"
---
# Add Debugging Data to Test Procedure Event Tracking

When you run a Test Procedure in the Preview tab, JSON data for debugging is included in the Errors/Debug Output pane. To include this debugging data in `VlocityTrackingEntry__c` object records under the `StepDebugInfo` JSON node, you can set the value of the OmniAnalyticsTrackingDebug custom setting to `True`.

These steps apply if you use Omnistudio.

1. Go to Setup.
    
    - In Lightning Experience, click the gear icon and select **Setup** from the menu.
    - In Salesforce Classic, click the user menu and select **Setup** from the menu.
2. In the **Quick Find** box, type omni, then select **Omni Interaction Configuration**.
3. Click **New Omni Interaction Configuration**.
4. In the **Label** field, type OmniAnalyticsTrackingDebug.
5. In the **Value** field, type True.
6. Click **Save**.