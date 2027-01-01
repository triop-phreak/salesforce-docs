---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 436664a220cb40e74eccaded9eb07db3a3f3b14221432b1c063353580831d311
title: Best Practices and Troubleshooting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/mobile_security_notes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_notes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d498c7240d20a4f5ece6796d214b00a4e03d63717e91f83f13b7ee693939670
description: This information helps you implement best practices and troubleshoot when configuring mobile app security.
products:
  - Security
  - Mobile App
  - Cross Cloud
release: "264"
---
# Best Practices and Troubleshooting

This information helps you implement best practices and troubleshoot when configuring mobile app security.

Notes

- iOS: Before entering applicationDidEnterBackground, a benign splash screen is displayed to protect sensitive data from automatic iOS snapshotting (iOS uses automatic snapshotting for transition animations). The application prevents any snapshots of customer data during backgrounding.
- Security isn’t a binary (on or off), but implemented at different levels.
- Salesforce provides multiple levels of security; however, there’s no application that can guarantee a completely secure system.