---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cb0e365fb703985f6cb9228945570c2c901979e935b3c238adf1ec94629ebe2
title: Complete Approval Work Items in Flow Builder While Debugging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_automated_approvals_complete_work_item_in_flow_builder_while_debugging.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_automated_approvals_complete_work_item_in_flow_builder_while_debugging.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5122d2ce8413b76f8e69a819caa9876a740d516647e99970d202de1348ede1f
description: While debugging a flow approval process, open an approval work item directly on the canvas from the approval step’s card. After you complete the work item, the orchestration run resumes. Completing approval work items via email or by using the Review option from the Approval Work Items quick menu is unchanged.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Complete Approval Work Items in Flow Builder While Debugging

While debugging a flow approval process, open an approval work item directly on the canvas from the approval step’s card. After you complete the work item, the orchestration run resumes. Completing approval work items via email or by using the Review option from the Approval Work Items quick menu is unchanged.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**Who:** To debug a flow approval process, you must have the Manage Flow user permission.

**How:** Open a flow approval process and click **Debug** on the button bar. From the Debug pane’s Setup tab, enter your input values, and if it isn’t already, deselect **Run automation in rollback mode**. Then click **Run**.

On the Details tab of the Debug pane, click **Continue in Work Guide** on the approval step card. The work item opens in the Work Guide tab on the canvas in Flow Builder.

#### See Also

- [_Salesforce Help_: Debug a Flow Approval Process and Keep Data Changes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_debug_flow_approval_process_default_mode.htm&type=5&language=en_US)
- [_Salesforce Help_: Debug a Flow Approval Process Without Changing Your Data](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_troubleshoot_debug_flow_approval_process_rollback_mode.htm&type=5&language=en_US)