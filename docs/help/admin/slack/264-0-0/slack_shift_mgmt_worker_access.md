---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f7c908f5fa04f0d1b34ff4b327b40a5beb669d9290795cd3ff7c01cf16e9321
title: Give Workers Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_shift_mgmt_worker_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_shift_mgmt_worker_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51322bcb8375602f5c62b4752155cbb61a1d3638780ec07d75449fc83dc4f9a7
description: "Salesforce admin task: Give each worker the permission set and service resource that Shift Management needs."
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Give Workers Access

Salesforce admin task: Give each worker the permission set and service resource that Shift Management needs.

1. Assign the Workforce Management Worker permission set to each worker.
    
    Without the permission set, the worker sees a no-access message in the app.
2. Link an active service resource to each worker's user.
    
    Without a service resource, the worker's My Schedule shows a message to ask the Salesforce admin to confirm that an active service resource is linked to their account and shared with them.