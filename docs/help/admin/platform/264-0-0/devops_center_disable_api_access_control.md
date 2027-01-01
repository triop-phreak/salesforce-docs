---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6091a1762b5ef432b276e151ed3bb3043e4b94f398ae1cde95643618a5a48fc
title: Disable API Access Control Setting for Allowlisted Connected Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_disable_api_access_control.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_disable_api_access_control.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f301c3503cdedd67a4a1ec2fbc669d0810eee2128ff67a173b0487de557c5eb4
description: For orgs with API Access Control settings enabled by Salesforce Support, you must disable the “For admin-approved users, limit API access to only allowlisted connected apps” because this setting blocks DevOps Center from interacting with required APIs.
products:
  - Salesforce Platform
release: "264"
---
# Disable API Access Control Setting for Allowlisted Connected Apps

For orgs with API Access Control settings enabled by Salesforce Support, you must disable the “For admin-approved users, limit API access to only allowlisted connected apps” because this setting blocks DevOps Center from interacting with required APIs.

If you have this setting enabled, the behavior you see depends on if it was enabled before or after you installed DevOps Center.

- If this setting was enabled before DevOps Center was installed, you can’t add a release environment to a project.
- If this setting was enabled after DevOps Center was installed, you can’t perform common operations, such as commits and promotions.

1. From Setup, in the Quick Find box, enter API Access Control, then select **API Access Control**.
2. Deselect **For admin-approved users, limit API access to only allowlisted connected apps**.

Next, continue configuring DevOps Center.