---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73f6e56706ff4f2a058f131aa740e09b7eeb2013e5e4d0b223f0ae8b17f95da6
title: Turn On Record Creation and Updates for Salesforce in ChatGPT (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/chatgpt_write_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.chatgpt_write_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 026db2ed3153b183bdc0acd7f50217e0cf8242aa3af243be80185505d6b1ff30
description: Control whether your users can create and update Salesforce records from ChatGPT. Record creation and updates are off by default. In ChatGPT, grant access to Salesforce write tools and select whether ChatGPT asks users to confirm each change before saving.
products:
  - Platform
release: "264"
---
# Turn On Record Creation and Updates for Salesforce in ChatGPT (Beta)

Control whether your users can create and update Salesforce records from ChatGPT. Record creation and updates are off by default. In ChatGPT, grant access to Salesforce write tools and select whether ChatGPT asks users to confirm each change before saving.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, Salesforce Classic, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires ChatGPT Business or ChatGPT Enterprise</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless-264-0-0-production-enus/ad0a2766-a3c6-4b18-8bbc-7ca6bf3b8cee/images/icon_note.png)

Note Salesforce in ChatGPT is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Before you start, set up Salesforce in ChatGPT. See [Set Up Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_setup.htm&release=264.0.0&type=5 "Give your teams access to their Salesforce data and skills in ChatGPT. Turn on Salesforce in ChatGPT in Salesforce Go, assign the permission set to ChatGPT users, then turn on the Salesforce plugin in your ChatGPT workspace.").

## Turn On the Salesforce Write Tools in ChatGPT

1. In ChatGPT, open your workspace's plugin settings, and find the **Salesforce** plugin.
2. Allow the Salesforce write tools.
3. Set the dispatch tool to **Needs approval**.

You turn on record creation and updates in ChatGPT. There's no setting for it in Salesforce.

## Choose an Approval Setting for the Dispatch Tool

The dispatch tool creates and updates records.

- **Needs approval** (recommended): Users can create and update records in ChatGPT, but ChatGPT asks for their approval before it makes the change.
- **Always allowed**: Users can create and update records in ChatGPT without confirmation.
- **Deny**: Users can't create or update records in ChatGPT. Use this setting to keep Salesforce in ChatGPT read only.

## If You Used the Agentforce Sales App for ChatGPT

When your workspace moves to the Salesforce plugin, your ChatGPT admin settings carry over. What you do next depends on how you set up write tools before the move.

- **If you allowed all write tools**: The dispatch tool is already allowed. Check that its approval setting is the one you want.
- **If you allowed write tools one at a time, or didn't allow any**: Allow the dispatch tool, and then select its approval setting.

If Salesforce in ChatGPT stops working after the move, turn Salesforce in ChatGPT off and on again in Salesforce Go.

Users can create and update records only for supported objects, and their Salesforce permissions apply. See [How Record Creation and Updates Work in Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_record_crud.htm&release=264.0.0&type=5 "Learn how permissions, validation rules, and approval settings apply when Salesforce in ChatGPT creates and updates records.").

#### See Also

- [How Skills Work in Salesforce in ChatGPT (Beta)](https://help.salesforce.com/s/articleView?id=platform.chatgpt_how_skills_work.htm&release=264.0.0&type=5 "Skills are built-in instructions that tell ChatGPT what Salesforce data to access and what to do with it. Ask in your own words, and ChatGPT picks the right skill.")