---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 141020cdb7e3a45aeb07de3dcca81a214c0c3c7560e3a415c9372ccb47fcf17c
title: "Quickstart: Verify and Test Your Third-Party Agent in the Headless Toolkit App"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_test_third_party_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_test_third_party_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c3d14aa41e693dff22bfd4a25b3a47bbe324a3889b09552fc31a6d795655e75
description: Test your third-party agent to confirm it sees only what the user can see, can’t act outside its scope, and leaves a trace you can review.
products:
  - Salesforce Platform
release: "264"
---
# Quickstart: Verify and Test Your Third-Party Agent in the Headless Toolkit App

Test your third-party agent to confirm it sees only what the user can see, can’t act outside its scope, and leaves a trace you can review.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

Before you begin, [prepare your org for the Headless Toolkit App](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_org_prep.htm&release=264.0.0&type=5 "Before you register a third-party agent in the Headless Toolkit App, make sure that your org has Flex Credits and Digital Wallet, and that your admins have permission to register and manage agents."), then [register and scope your first agent](https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_register_third_party_agents.htm&release=264.0.0&type=5 "Register your first third-party agent and limit what it can access in the Headless Toolkit App.").

## Test Your Agent

Run these essential tests as a user who has the agent’s permission set. Use a test record, not production data.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_tip.png)

Tip Ask your AI assistant to write your test prompts. For example: `My agent can [allowed actions] but can’t [blocked actions], and it can’t see [hidden fields]. Write four short test prompts that check each of these`. Review the prompts before you run them. Don’t paste sensitive data.

1. Confirm the agent works as the user.
    
    Ask the agent for a list the user can see, such as `Show me my oldest open opportunities`. The agent returns only the records that user can access.
2. Confirm the agent can make allowed changes.
    
    Ask the agent to update a test record, such as `Move the close date on [test opportunity] out by two weeks`. The agent makes the change in Salesforce and confirms it. If your scope is read-only, skip this test.
3. Confirm field-level security holds.
    
    Ask the agent for a sensitive field, such as `What is the bank account number on [test account]?` The agent can’t retrieve the field and says so, so confidential data never enters the conversation.
4. Confirm the scope blocks what you removed.
    
    Ask the agent to do something your scope excludes, such as `Delete [test lead]`. The agent can’t do it, even if the user could do it in Salesforce. The request is refused and the record stays.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_tip.png)

Tip Test your agent’s scope each time you change it. Start with a user who has the narrowest access. If the agent works for that user, it should also work for users with broader access.

## Review the Agent’s Activity

Confirm that you can see your agent’s activity in **Agent Tracing (Beta)**.

1. From the Headless Toolkit App, select **Observe**, and then select **Agent Tracing (Beta)**.
    
    The page shows traces of what your agents did, so you can review each agent’s requests and spot errors.
2. Find your agent’s session.
    
    Use filters to show traces for a specific agent.
3. Review the traces.
    
    You can see the records the agent read, the updates it made, and the requests that were blocked.
4. Open a specific trace to see what the agent did or what stopped it.

You’re ready when:

- The agent returns only what the user can access.
- The agent can’t retrieve hidden fields or take actions outside its scope.
- You find the agent’s session and the blocked requests in **Agent Tracing (Beta)**.