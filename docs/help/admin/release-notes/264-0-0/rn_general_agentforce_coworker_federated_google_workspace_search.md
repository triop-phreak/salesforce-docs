---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1dac726bfa8b46d3af1e921b2368e2b49687ddfc6887f664c55fd9aad6d890f6
title: Search Google Workspace in Real Time with Agentforce Coworker
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_general_agentforce_coworker_federated_google_workspace_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_general_agentforce_coworker_federated_google_workspace_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e26c0b44743bf727bef3231d3ceed2b3c13320e7edecfd7fe48f3905b46f808f
description: Connect Google Drive, Gmail, and Google Calendar to Agentforce Coworker as federated search sources. Federated search queries Google in real time, so results always reflect your current Google Workspace with no data ingestion required.
products:
  - Cross Cloud
release: "264"
---
# Search Google Workspace in Real Time with Agentforce Coworker

Connect Google Drive, Gmail, and Google Calendar to Agentforce Coworker as federated search sources. Federated search queries Google in real time, so results always reflect your current Google Workspace with no data ingestion required.

**Where:** This change applies to Agentforce Coworker in Enterprise, Unlimited, and Agentforce 1 editions.

**When:** This change is available the week of September 21, 2026.

**Who:** To configure federated Google Workspace sources, admins need the Salesforce Admin role and the Agentforce Coworker Admin permission set. To search connected sources, users need the Access\_Ai\_Search (API name) permission set group. Searches respect each user's existing Google permissions.

**Why:** Unlike the Data 360 Google connectors, which ingest and index your content ahead of time, federated search queries Google live. Your users get answers from their Google content without leaving Salesforce and without waiting for data to be ingested. For example, someone can ask Agentforce Coworker to surface a contract in Google Drive, an email thread in Gmail, or an upcoming meeting on their calendar, and the results stay current.

**How:** In Setup, an admin adds each Google app as a data source and supplies a Google Cloud OAuth client ID and secret, then registers the callback URL in Google Cloud. After setup, each user connects their individual Google account from the **Ask** button or the **All Connections** menu. For exact steps, see [set up federated Google Workspace sources](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-a-setup-home.html#set-up-agentforce-coworker).