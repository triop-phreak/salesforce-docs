---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07dfa32c7aab5f85e44986f2d7f0408217a6b1c78244e65a3d920ecbf5771f44
title: Limit Approval Work Item Visibility to Keep Review Steps Confidential
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_automated_approvals_work_item_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_automated_approvals_work_item_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c94bb8440da153ccef9c3802776d7b3f9720a1ce2bc82e09772a57630c3ee72
description: Prevent reviewers at one step from viewing the work items assigned to reviewers at other steps. You can now set the sharing model to private to control who can view each work item, independent of approval submissions. By default, access to an approval submission extends to all its associated work items. To grant read access to other users or groups, create criteria-based sharing rules on the approval work item object.
products:
  - Cross Cloud
release: "264"
---
# Limit Approval Work Item Visibility to Keep Review Steps Confidential

Prevent reviewers at one step from viewing the work items assigned to reviewers at other steps. You can now set the sharing model to private to control who can view each work item, independent of approval submissions. By default, access to an approval submission extends to all its associated work items. To grant read access to other users or groups, create criteria-based sharing rules on the approval work item object.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where Advanced Approvals or Flow Approval Processes is enabled.

#### See Also

- [_Salesforce Help_: Organization-Wide Default Access Settings](https://help.salesforce.com/s/articleView?id=platform.sharing_model_fields.htm&language=en_US)
- [_Knowledge Article_: Backfilling ApprovalWorkItem Object Permissions Post-Release 264 Upgrade](https://help.salesforce.com/s/articleView?id=005460904&type=1&language=en_US)