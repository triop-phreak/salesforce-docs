---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac613911a42db2b3a32b2ebafdf49de4e997648635cc5b885068a9f87b0cb30b
title: Security Update for the Audit History Logs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/account_manager_audit_history_logs_security_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.account_manager_audit_history_logs_security_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d17e66f150a76347195ceff5e018aaf781809f22499f94cb368de1da8ca30d9
description: Starting with the 1.34.0 release, the full name and full email address for active audit history users are masked from administrators. Masking occurs when the active user isn’t part of the organization and they’re active in Audit History for a User, Organization, or API Client sessions. Masking is also used when organization users view their audit history on the start page. The mask improves security compliance.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Security Update for the Audit History Logs

Starting with the 1.34.0 release, the full name and full email address for active audit history users are masked from administrators. Masking occurs when the active user isn’t part of the organization and they’re active in Audit History for a User, Organization, or API Client sessions. Masking is also used when organization users view their audit history on the start page. The mask improves security compliance.

**How:** Masking uses the format A\*\*\*\*a B\*\*\*\*\*b for full name and A\*\*\*\*b@salesforce.com for email. The email domain is visible. Regardless of the number of characters in the name and email address, 5 asterisks are used for the mask.