---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d36b826515e7c193967b80dee0232d17d730467116fbb996421692d1f77b3df
title: Request App Installs and Updates From Your Admin (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentexchange_request_app_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentexchange_request_app_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7632e1601c5a433ae96d84951b3158da0abd1779273117eb8b5eb43f96fbca37
description: If you don't have permission to install apps, send a request to install or update an app directly from Agentforce Builder, with a business justification. Your admin gets an email and can install or reject the request. You're notified by email either way.
products:
  - Cross Cloud
release: "264"
---
# Request App Installs and Updates From Your Admin (Beta)

If you don't have permission to install apps, send a request to install or update an app directly from Agentforce Builder, with a business justification. Your admin gets an email and can install or reject the request. You're notified by email either way.

**Where:** This change is available in Agentforce Builder and Agentforce Registry for free and free-trial AgentExchange listings in non-production orgs.

**Who:** This change impacts Agentforce Builder users who don't have permission to install apps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note This feature is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

**Why:** Agent builders without install permission previously had no way to request installation directly. Their only option was to mark interest and hope the publisher followed up, with no visibility into status or who to ask internally. This feature gives them a direct path to request installs and track progress.

**How:** To browse and request an app from AgentExchange, from the App Launcher, find and select Agentforce Studio, and then open your agent. To browse subagents, from Explorer, click the **+** icon. To browse actions, from Explorer, select a subagent, then click the **+** icon. Select **Add from Asset Library**, then **Browse AgentExchange**. Open a listing and click **Send Request** (1).

![Request access dialog for a subagent, showing a business justification field and the Send Request button called out as step 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/customization/rn_agentexchange_from_agent_builder_send_request.png)