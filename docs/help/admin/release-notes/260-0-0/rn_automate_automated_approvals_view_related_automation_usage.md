---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c65352059b59c3af033f2314a0c94f00f03b5964623aa584121fac1343dca013
title: View Flow Approval Process Automation Usage in the Approvals Lightning App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_automated_approvals_view_related_automation_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_automated_approvals_view_related_automation_usage.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fce5178fa502e2c6e2003c29d9c3566e5b6298c69a1fc411b9234453b89e7d0
description: Quickly identify dependencies for your flow approval processes with the new Usage subtab. Select the Manage All Flow Approval Processes tile to open the All Flow Approval Processes list view. Select a flow approval process or version, then click Usage. The subtab shows automations that the selected item uses or automations that use the selected item.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# View Flow Approval Process Automation Usage in the Approvals Lightning App

Quickly identify dependencies for your flow approval processes with the new Usage subtab. Select the Manage All Flow Approval Processes tile to open the All Flow Approval Processes list view. Select a flow approval process or version, then click Usage. The subtab shows automations that the selected item uses or automations that use the selected item.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**Who:** To view the flows that a flow approval process version uses or the flow versions that use a flow approval process, you must have the Manage Flow user permission.

**How:** On the Usage subtab for a selected flow approval process, view the flows versions that use the flow approval process and how they reference it.

On the Usage subtab for a selected flow approval process version, view the flows that the version uses and how it references them.

![A screenshot that shows an example the flow that a flow approval process version uses](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/automate/rn_automate_automated_approvals_flow_approval_process_flow_usage.png)

#### See Also

- [_Salesforce Help_: Determine Flow Usage in a Flow Approval Process Version](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_flow_approval_process_flow_usage.htm&type=5&language=en_US)
- [_Salesforce Help_: Determine Flow Approval Process Usage in Flow Versions](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_flow_approval_process_usage.htm&type=5&language=en_US)
- [_Salesforce Help_: Add the Automation Usage Component to View Flow Approval Process Dependencies](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_manage_add_usage_component.htm&type=5&language=en_US)