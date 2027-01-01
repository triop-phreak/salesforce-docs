---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4993df26cb1bc7046fa686c581d21bbd67e0610e48dcde2df1cd304433b3efa8
title: View Control Center Audit Events in Log Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_cc_view_the_audit_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_cc_view_the_audit_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6697ae540728435589076975aa97f336d562a5ee750a5af753ea80f55efd3634
description: To monitor the state of your B2C instances, view Control Center audit events in Log Center, the centralized location for log management. Audit events show all Control Center activity, regardless of which user performs an action, and if necessary, take corrective action to solve any issues.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# View Control Center Audit Events in Log Center

To monitor the state of your B2C instances, view Control Center audit events in Log Center, the centralized location for log management. Audit events show all Control Center activity, regardless of which user performs an action, and if necessary, take corrective action to solve any issues.

The role you're assigned determines which events you can view. If your Account Manager role is Log Center External Administrator, you can see all events in your organization. If your Account Manager role is Log Center User, you can see only those events for instances assigned to you. For either role, an administrator must assign specific instances via Account Manager, so you can access the events.

This table lists the role assignments.

 
| If You have the Control Center role… | You also need the Log Center role… |
| --- | --- |
| Control Center User | Log Center User with tenant filter instanceID |
| Control Center Administrator | Log Center External Admin |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important Viewing Control Center events in Log Center is available as of June 2025. You can still view audit events in Control Center until February 2026, when access is removed.

To view the audit events, go directly to Log Center and select **Events**, or access Log Center from Control Center.

Here's an example of audit events in Log Center.

![Control Center audit events viewable in Log Center](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_audit_log_examples.png)

Each entry contains details about the event, including the action and who performed the action. In the left-side panel, select one or more filters to focus the results.