---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2d47e1b1358752b998365d8865a2a9da6ca495905383f520cb9642606148aac
title: Review and Resolve Package Installation Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentexchange_review_and_resolve_package_install_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentexchange_review_and_resolve_package_install_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed602deab61a99d5acf5c8513a4217feaa376456a90d96ced3316f05b03f4941
description: Approvers receive email and in-app notifications when users request an AgentExchange app. In Setup, approvers can review the request details and message, then install or decline the app. They can monitor installations, retry failed installations, cancel installations in progress, and review completed requests in Resolved Requests.
products:
  - Cross Cloud
release: "264"
---
# Review and Resolve Package Installation Requests

Approvers receive email and in-app notifications when users request an AgentExchange app. In Setup, approvers can review the request details and message, then install or decline the app. They can monitor installations, retry failed installations, cancel installations in progress, and review completed requests in Resolved Requests.

**Where:** This change is available in Setup under AgentExchange.

**Who:** To review and resolve package install requests, you need permission to install apps and must be an assigned approver.

**Why:** Approvers can see who needs an app and why before making a decision, helping them control access. They can manage requests, installations, and failures in one list. Requests nearing expiration are marked in the list.

**How:** From Setup, open **Package Install Requests**, and then select the Install Requests tab (1). Find a request, click the ⋮ in its row (2), and then select **View Details**.

![The Install Requests tab with the tab (1) and a request row’s menu (2) called out.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/customization/rn_agentexchange_view_details.png)

Read the requester's message. Select **Install App** or **Decline Request** (1), and then enter a reason for the requester (2). Then complete the action:

- **Install App.** Click **Install for All Users** or **Install for Admins Only**.
- **Decline Request.** Click **Decline Request**.

![The request details page with the Install App and Decline Request options (1), the reason field (2), and the action buttons (3) called out.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/customization/rn_agentexchange_install_request_decision.png)