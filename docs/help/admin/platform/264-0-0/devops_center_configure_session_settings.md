---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2894d4e5926aee687b06c89ef2822334bfc0e34fd969805b79db757e43f65d34
title: Configure Session Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_configure_session_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_configure_session_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da11c5ab09715288246bf1fc20eb6faeb076d0321d4983edca0a83e8203d62ee
description: Due to the underlying technologies that support creating sessions that allow DevOps Center to interact with multiple environments in a project’s pipeline, IP addresses aren’t static. Therefore, you must disable the session setting, Lock sessions to the IP address from which they originated, to avoid seeing errors when attempting to commit and promote changes.
products:
  - Salesforce Platform
release: "264"
---
# Configure Session Settings

Due to the underlying technologies that support creating sessions that allow DevOps Center to interact with multiple environments in a project’s pipeline, IP addresses aren’t static. Therefore, you must disable the session setting, Lock sessions to the IP address from which they originated, to avoid seeing errors when attempting to commit and promote changes.

1. From Setup, in the Quick Find box, enter Session Settings, then select **Session Settings**.
2. Deselect **Lock sessions to the IP address from which they originated**.