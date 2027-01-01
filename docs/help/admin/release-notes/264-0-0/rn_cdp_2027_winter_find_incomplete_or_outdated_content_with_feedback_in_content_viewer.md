---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a43df6be673596418cc7f4ff039271e5ad1e177be920cb2f69e6deb1f1d3cb5
title: Find Incomplete or Outdated Content with Feedback in Content Viewer (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cdp_2027_winter_find_incomplete_or_outdated_content_with_feedback_in_content_viewer.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2027_winter_find_incomplete_or_outdated_content_with_feedback_in_content_viewer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5168d1c96f9e014a38cd7d3869787fb8c8f0960fd35123914db12758bffdd333
description: Registered users can give feedback on a whole article or on selected text in Content Viewer. Content owners see which content is helpful, incomplete, or outdated and can fix it.
products:
  - Cross Cloud
release: "264"
---
# Find Incomplete or Outdated Content with Feedback in Content Viewer (Beta)

Registered users can give feedback on a whole article or on selected text in Content Viewer. Content owners see which content is helpful, incomplete, or outdated and can fix it.

**Where:** This change applies to Content Viewer in Data 360 and Service Console in all supported editions.

**When:** Feedback is available as a beta feature in December 2026.

**Who:** Any registered user (not a guest) can give feedback. To set up the Salesforce CRM connector that brings feedback into Data 360, you need the Data Cloud Architect permission set. To create the data stream, you need the Data Cloud User or Data Cloud Architect permission set.

**Why:** Readers know when content doesn't answer their question, and feedback gives content owners that signal. Content owners can also spot content that an agent selected incorrectly.

**How:** Registered users select **Give Feedback**, choose the options that describe the issue, add details, and select **Submit**. No additional configuration is required to turn on feedback. To bring feedback into Data 360, create a data stream with the Salesforce CRM connector over the `DataHarmonizedUserFdbk` object.

#### See Also

- [_Salesforce Help_: Content Viewer Feedback](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_feedback.htm&language=en_US)
- [_Salesforce Help_: Manage Feedback](https://help.salesforce.com/s/articleView?id=data.c360_a_content_viewer_manage_feedback.htm&language=en_US)