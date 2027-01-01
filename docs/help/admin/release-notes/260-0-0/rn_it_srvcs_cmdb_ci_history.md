---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54fc73cc2e34dd3dbe9b8b3a8e22a9c31767e2b2d04a89da9d9fee7f70cd42f3
title: Track Configuration Changes with the CI History Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_it_srvcs_cmdb_ci_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_cmdb_ci_history.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e70f8380c5dbdc8e5dd3c9e795c1e422c4b2788b511e20f3ee5f75d8130469e
description: Review how Configuration Items (CIs) change over time by using the CI History tab in a CI record page. The History tab shows who made each update, when it occurred, and what changed. Discovery updates also appear as part of the audit trail. Validate data accuracy, troubleshoot unexpected changes, and maintain a clear record of CI activity across manual edits and discovery processes.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Track Configuration Changes with the CI History Tab

Review how Configuration Items (CIs) change over time by using the CI History tab in a CI record page. The History tab shows who made each update, when it occurred, and what changed. Discovery updates also appear as part of the audit trail. Validate data accuracy, troubleshoot unexpected changes, and maintain a clear record of CI activity across manual edits and discovery processes.

**Where:** This change applies to Lightning Experience in Unlimited, Enterprise, and Performance Editions with Agentforce IT Service where Salesforce CMDB and Service Graph is enabled.

**Who:** Users must have the IT Service Configuration Item Owner permission.

**Why:** CI records often change during normal operations, discovery scans, and configuration updates. The CI History tab provides a reliable audit trail that improves transparency, supports compliance needs, and helps teams understand the sequence and impact of changes.

**How:** From the App Launcher, open the **Salesforce CMDB and Service Graph** app. In the navigation pane, go to **All Configuration Items**. Click the required CI record and then select the **History** tab. Review grouped entries that show the action type, actor, timestamp, and the old and new values for each update. Filter entries by user, date, or action to focus on specific events.