---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b43ebb412a35b820f21ecb571fecabd4634c3cc97ae697305b21a823a6db6b0
title: Assign Install Request Approvers in Your Org (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentexchange_add_install_approvers.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentexchange_add_install_approvers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9facb0afb584167b9d5328f3573d159e68bcf230f220f79ab4a1671bc205362
description: Add trusted users as Install Request Approvers. When you turn on the feature in Setup, you're added as an approver automatically, and you can add, search, or remove approvers anytime. Approvers get an email and an in-app notification when a builder submits an install or update request. The requester gets an email and an in-app notification when the install or update completes.
products:
  - Cross Cloud
release: "264"
---
# Assign Install Request Approvers in Your Org (Beta)

Add trusted users as Install Request Approvers. When you turn on the feature in Setup, you're added as an approver automatically, and you can add, search, or remove approvers anytime. Approvers get an email and an in-app notification when a builder submits an install or update request. The requester gets an email and an in-app notification when the install or update completes.

**Where:** This change is available in Setup, under AgentExchange.

**Who:** This change impacts users with permission to install apps who use this feature to configure the approver list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note This feature is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**How:** From Setup, in the Quick Find box, enter Install Request Approvers, and then select **Install Request Approvers** (1).

![Setup navigation with Install Request Approvers called out as step 1 under the AgentExchange section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/customization/rn_agentexchange_search_add_approvers_setting.png)

Turn on the feature, then click **Add Approver** (2). Add users who can install AgentExchange apps for others in your org, and search or remove them from the list anytime.

![Manage App Install Request Approvers page with the feature toggle called out as step 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/customization/rn_agentexchange_turn_on_add_approvers.png)

Approvers click Install in the email they receive for each install or update request (3). The email includes the requester, the asset they need, the app, and the org.

![Sample email received by the approver called out as step 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/customization/rn_agentexchange__approvers_email.png)