---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b7a5a48ab340bf60ecf2a0698bcae80ff283b68c41e28160e4878f5d87e3c81
title: Journey Builder and Automation Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mce_parent_journeys.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_parent_journeys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00ab309d2e39bf6ff8132e5792540c330bb35f2d0e9d70ecd24e936c6469ce8d
description: Automation Studio activities now process filename replacement tokens regardless of letter case. Journey Builder can deduplicate email addresses to stop redundant sends, and the Journey Notifications dashboard provides a consolidated view of issues and warnings to streamline troubleshooting.
products:
  - Cross Cloud
release: "264"
---
# Journey Builder and Automation Studio

Automation Studio activities now process filename replacement tokens regardless of letter case. Journey Builder can deduplicate email addresses to stop redundant sends, and the Journey Notifications dashboard provides a consolidated view of issues and warnings to streamline troubleshooting.

- **[Prevent Filename Errors with Case-Insensitive Date and Time Tokens in Automation Studio](https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_prevent_filename_errors.htm&release=264.0.0&type=5)**  
    Data Extract and File Transfer activities now recognize replacement tokens in filename patterns regardless of letter case. Whether you use %%Year%%, %%year%%, or %%YEAR%%, the token resolves correctly instead of appearing as literal text in the filename. This change brings Data Extract and File Transfer in line with Import and Export activities, which already support case-insensitive tokens, and prevents file generation and matching errors.
- **[Troubleshoot Decision Splits with More Data](https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_decision_split.htm&release=264.0.0&type=5)**  
    The Journey Health dashboard now offers detailed logging for decision split elements, including detailed contact data. This feature enables faster, more effective debugging of path routing and contact journeys.
- **[Avoid Duplicate Email Sends in Journey Builder](https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_journeys_duplicate_sends.htm&release=264.0.0&type=5)**  
    Prevent unnecessary sends by deduplicating email addresses in journeys. If your entry source data extension contains multiple contact keys with the same email address, deduplication ensures that each recipient receives only one copy of the email from each email activity in a journey within the specified lookback period.
- **[Identify Journey Issues on a Consolidated Dashboard](https://help.salesforce.com/s/articleView?id=release-notes.rn_mce_journeys_notification_dashboard.htm&release=264.0.0&type=5)**  
    View issues, warnings, and other information related to your journeys in one place with the Journey Notifications dashboard. Each notification flags the affected journey and the issue type. Use this information to prioritize fixes and reduce time spent identifying issues.