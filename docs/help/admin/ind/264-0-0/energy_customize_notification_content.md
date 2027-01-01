---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 137d731cfd0920136e57aba528917438e3bafa30055add5debb72066a38f1a96
title: Customize Notification Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_customize_notification_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_customize_notification_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99cde67d1487165498478d4b04158dc2a3804d85a6e1ea19e91d0b8ac1aad006
description: Modify the icons and labels of Slack notifications to align with your organization's branding and communication style.
products:
  - Energy and Utilities
release: "264"
---
# Customize Notification Content

Modify the icons and labels of Slack notifications to align with your organization's branding and communication style.

1. Open the **Flow Builder** for your active notification flow.
2. Modify the following flow elements to update the notification appearance:
    
    - **SuccessSlackIcon**: Change the default emoji for successful quotes (Default: **:approval\_quote:**).
    - **FailureSlackIcon**: Change the default emoji for failed operations (Default: **:opportunity:**).
    - **FormattedSuccessHeaderLabel**: Update the notification title for successful quotes.
    - **FormattedSuccessBodyLabel**: Update the notification message body for successful quotes.
    - **FormattedFailureHeaderLabel**: Update the notification title for failed operations.