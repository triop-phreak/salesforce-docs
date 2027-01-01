---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db765d142b529f521a3d5cc59f9463bfa1bc92e82f342784d410285c4f52d90f
title: Configure Your Workspace in Salesforce in Claude
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/configure_salesforce_in_claude.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.configure_salesforce_in_claude.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02d7064bd1b2babbc73a5b43055e9b7432efb5d70f31dd7c5cffce689079ad68
description: Set up your workspace in Salesforce in Claude by running the Configure skill. Claude learns your role and what you're working on in Salesforce, so it's ready to help from the start.
products:
  - Platform
release: "264"
---
# Configure Your Workspace in Salesforce in Claude

Set up your workspace in Salesforce in Claude by running the Configure skill. Claude learns your role and what you're working on in Salesforce, so it's ready to help from the start.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires Claude Team or Claude Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Use of Salesforce in Claude is subject to the Order Form Supplement for AIforce Software at [https://www.salesforce.com/company/legal/](https://www.salesforce.com/company/legal/).

To get started, say "configure," "set me up," "onboard me," or "get me started." You can also use /configure. If it's your first time using Salesforce in Claude, you're prompted to run it automatically.

Configure never runs on its own in the middle of a conversation. Ask for it directly, or accept the first-run prompt.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_important.png)

Important Configure requires an active Salesforce connection. If you haven't connected yet, Claude asks you to connect the Salesforce connector through /mcp before continuing.

When you run Configure, Claude:

- Sets up a recurring daily Salesforce Updates task that keeps the task itself current and version-aligned.
- Gathers your role, recently viewed Salesforce records, recent activity, and open opportunities on accounts that you own.
- Welcomes you and shows a quick menu of what you can do next.
- Builds Your Sales Intelligence, a live view of your book of business, on request.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Connecting Slack is optional and doesn't affect what Configure sets up. It only changes the wording of your welcome message.