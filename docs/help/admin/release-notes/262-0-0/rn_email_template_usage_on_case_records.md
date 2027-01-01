---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23910d1a55f6a804abe9297b1f4b280aa62b3fcd779b892b10409861df01309d
title: Track Email Template Usage on Case Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_email_template_usage_on_case_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_email_template_usage_on_case_records.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da6990c5c9552291c278ad8f1885f476f220f706d3ec62a8cf7a818c8762c7d7
description: Monitor how frequently and recently users apply specific email templates. Now, the Last Used Date and Times Used fields update on email templates when used from the Lightning email composer on cases.
products:
  - Cross Cloud
release: "262"
---
# Track Email Template Usage on Case Records

Monitor how frequently and recently users apply specific email templates. Now, the Last Used Date and Times Used fields update on email templates when used from the Lightning email composer on cases.

**Where:** This change applies to Service Email. [View required editions](https://help.salesforce.com/s/articleView?id=service.customizesupport_email_editions.htm&type=5&language=en_US).

**Why:** Previously, the Last Used Date and Times Used fields tracked template usage only when a user manually selected a template by using the Send an Email button. Monitoring template engagement required custom Apex triggers or flows. Get better visibility into which templates effectively support your processes, so you can identify high-performing templates and retire outdated ones.