---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64c435e6b9d17e97db1b8c17df0f61a8770cb63d61efc9937f242537d36620ef
title: Set Up Approvers for Package Installation Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentexchange_set_up_approvers_for_package_install_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentexchange_set_up_approvers_for_package_install_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9addb53404e0b53934994c05eca7f602713560f1bcbe4c118032315efc0dd09a
description: Route package install requests to designated approvers so that requests don’t depend on a single administrator. When you enable Package Install Requests, you become an approver automatically. Add up to 100 users with permission to install apps, and search, sort, or remove them as needed. Your org always retains at least one approver.
products:
  - Cross Cloud
release: "264"
---
# Set Up Approvers for Package Installation Requests

Route package install requests to designated approvers so that requests don’t depend on a single administrator. When you enable Package Install Requests, you become an approver automatically. Add up to 100 users with permission to install apps, and search, sort, or remove them as needed. Your org always retains at least one approver.

**Where:** This change is available in Setup under AgentExchange.

**Who:** To add, remove, or manage approvers, you need permission to install apps.

**Why:** Approvers can share responsibility for reviewing requests, preventing requests from waiting on one administrator. The approver list shows each user’s profile, who added them and when, and whether they still have permission to install apps.

**How:** From Setup, in the Quick Find box, enter _Package Install Requests_, and then select **Package Install Requests**. Turn on the feature (1). On the Manage Approvers tab, click **Add User** (2).

![The Package Install Requests page in Setup with the feature toggle (1) and the Add User button on the Manage Approvers tab (2) called out.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/customization/rn_agentexchange_add_user.png)

Select the approvers to add (1), and then click **Add Approvers** (2).

![The Add Approvers dialog with the user selection (1) and the Add Approvers button (2) called out.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/customization/rn_agentexchange_select_approvers.png)

To remove an approver, click the ⋮ menu in the approver's row, and then select **Remove approver**. To remove several approvers at once, select them, and then click the trash icon.