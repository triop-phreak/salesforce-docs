---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1655ef53a9280ebf4a2f58f4cc4caef136de9bdb0c66dafb17c3efac73685b3e
title: Considerations for Using External Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_external_actions_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_external_actions_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 004c652280d5e71086b496b0326211ca63fe2edb1a7ea7a1f19d7a0da1804b3e
description: When working with External Actions, keep these considerations in mind.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Using External Actions

When working with External Actions, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</span></td></tr></tbody></table>

- Before you create an external action, pick an invocable action to use. You can use a supported standard or custom invocable action, or you can install one from AppExchange.
- If you install an action from AppExchange, customization is limited. Work with your developer to edit the provided JSON schema to fit your needs.
- To protect your data, use only invocable actions that are created with Transport Layer Security (TLS).
- To make an action available to use in Engagement Studio, assign the related marketing app extension to a business unit.
- External actions can be subject to third-party limits. For example, an action that posts a message in an external system can be truncated based on that system’s character limits.
- Each business unit can execute up to 100,000 external actions per day. The limit resets at midnight based on the default time zone for your business unit.