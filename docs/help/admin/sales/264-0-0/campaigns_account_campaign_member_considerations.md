---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74a2f5b31b12c0bc727511ec0641ad8ad1826a7ede52b731355b8a459626fc4f
title: Considerations for Using Accounts as Campaign Members
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_account_campaign_member_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_account_campaign_member_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b32368932cc7c420c95f3b217914e4a16da2458d44d651c0ea028f55bf497b6
description: Before you start using Accounts as Campaign Members, review these considerations.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Using Accounts as Campaign Members

Before you start using Accounts as Campaign Members, review these considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- Accounts as Campaign Member supports accounts and person accounts. When you add a person account as a campaign member, the record is added as a contact.
- Campaign member reports and metrics can vary between Sales and Account Engagement, because Account Engagement doesn’t include accounts in its campaign member totals.
- When you set sharing rules on an object, the Controlled by Campaign Member option inherits sharing settings from leads, contacts, accounts, and person accounts.