---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69602acf79581e68e5a143470bbd8cbab8f6a20d1be528cd86c610b38f662189
title: Track Automated Security Responses in Security Center Essentials
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_security_center_essentials_response_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_center_essentials_response_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10dbb0c5573a7dbc28991f27e13e53d2df8ae684572e4b9481848643c5230520
description: Salesforce Security automatically takes containment action when it detects a threat, and the Response Log in Security Center Essentials records every completed response in detail. Each entry shows the action type, status, affected entity, and timestamps for the detection and the response. The read-only log helps you quickly distinguish resolved threats from issues that still need attention.
products:
  - Cross Cloud
release: "264"
---
# Track Automated Security Responses in Security Center Essentials

Salesforce Security automatically takes containment action when it detects a threat, and the Response Log in Security Center Essentials records every completed response in detail. Each entry shows the action type, status, affected entity, and timestamps for the detection and the response. The read-only log helps you quickly distinguish resolved threats from issues that still need attention.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with the Security Center add-on license. Available at no cost in Developer Edition.

**When:** This feature is available in mid-October 2026.

**Who:** To access the Response Log, you need the View Security Center Pages system permission.

**How:** From the App Launcher, find and select Security Center. Security Center Essentials appears. On the dashboard, under Security Landscape, click **Response Log**. To see details for a specific action, click the action's link.

![Security Center Essentials response log showing 10 success responses for the Step-Up MFA Reauthorization action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sce_response_log_list.png)

![Security Center Essentials response log popup showing details of a Step-Up MFA Reauthorization action, including Status, Action Performed By, and Timestamps.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sce_response_log_detail.png)