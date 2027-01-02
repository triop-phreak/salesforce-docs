---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9ab83999a19e0a21ef96e31f763b0688ff374efd6fcff8e9680192c595a95a1
title: Work with Salesforce Orgs and Users
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforce-slack-sdk/apex-slack-sdk/guides/overview-orgs.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/guide/overview-orgs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b61545a27b3f425d1c5b38236951a047d31c1e68f81d9c0b52b430ef2843f353
products:
  - Slack
---
# Work with Salesforce Orgs and Users

Most businesses have multiple Salesforce orgs for specific purposes. Similarly, a Slack user can be on multiple workspaces and can have access to multiple Salesforce orgs.

What does interacting with a Slack app look like for a user in a single workspace or multiple workspaces?

An app can be installed in multiple workspaces for multiple users and connect to the same org.

![Multiple workspaces connecting to the same org](https://developer.salesforce.com/docs/media/multi1.png)

Multiple apps installed in a workspace for multiple users can also connect to different orgs.

![Multiple workspaces connecting to different orgs](https://developer.salesforce.com/docs/media/multi2.png)

**important:** Connecting a Slack app installed by multiple users in a workspace to different or multiple orgs isn't supported yet.

You can build multiple Slack apps that all interact with the same managed package in the same namespace. You can have multiple SlackApp records in your package, but they must use unique developer names.
