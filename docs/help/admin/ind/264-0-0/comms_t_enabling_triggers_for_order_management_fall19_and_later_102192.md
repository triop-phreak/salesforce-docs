---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d45cf15fea89f2346d7fd1c8d5b7abd45874de454871abd69fb19a38166c4f7f
title: Enabling Triggers for Order Management Fall '19 and Later
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_enabling_triggers_for_order_management_fall19_and_later_102192.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_enabling_triggers_for_order_management_fall19_and_later_102192.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b19c9701acbaf601b833047a6a458bce2d66a66b42e070c8ba7ee7e73ef379f8
description: Setting XOMTriggers is only required for fresh installations of Industries Order Management.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enabling Triggers for Order Management Fall '19 and Later

Setting XOMTriggers is only required for fresh installations of Industries Order Management.

Before you begin, review these considerations for Order Management triggers:

- XOM.EnableXOMTriggers: Turn on for both Order Management Standard and Order Management Plus.
- XOMTrackingTriggers: Turn off for Order Management Standard and on for Order Management Plus. Turn off XOMTrackingTriggers before a package upgrade.

To enable Order Management triggers:

1. From Setup, in the Quick Find box, enter Custom Settings.
2. Click Custom Settings. The Custom Settings page appears.
3. Navigate to Trigger Setup.
4. Next to Trigger Setup, click Manage. The Custom Setting page for the Trigger Setup appears.
5. Create the _XOM.EnableXOMTriggers_ trigger.
    1. Click New.
    2. On the Trigger Setup Edit page, for the name, enter XOM.EnableXOMTriggers.
    3. Select: TriggerOn.
6. Click Save.
7. Create the _XOMTrackingTriggers_ trigger.
    1. Click New.
    2. On the Trigger Setup Edit page, enter the name as XOMTrackingTriggers.
    3. For Order Management Standard, select TriggerOff. For Order Management Plus, select TriggerOn.
    4. For Order Management Plus, select TriggerOn. If this trigger is not enabled for Order Management Plus, then the Sync Delta Object is not created for Salesforce entities. Turn off XOMTrackingTriggers before a package upgrade.
8. Click Save.
9. Create the XOM.EnableSuspendPropagation trigger:
    1. Click New.
    2. On the Trigger Setup Edit page, enter the name: XOM.EnableSuspendPropagation.
    3. Select TriggerOn to enable Suspend/Resume propagation.