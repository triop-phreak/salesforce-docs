---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f296d4b06ab224a247289ddffaa83f94ffdccec0aa6df490a9a450d184cbdca6
title: Data Requirements to Create the Analytics for Loyalty App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/analytics_min_data_required.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.analytics_min_data_required.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 183e5e45afab8aad58b5782130b558cbfb5b3dff06fd092e1da5a4093709b307
description: To create the Analytics for Loyalty app, make sure that your Salesforce data meets these requirements.
products:
  - Loyalty Management
release: "264"
---
# Data Requirements to Create the Analytics for Loyalty App

To create the Analytics for Loyalty app, make sure that your Salesforce data meets these requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions that have Loyalty Management enabled.</td></tr></tbody></table>

Your org must have at least one record in each of these objects.

- LoyaltyLedger
- LoyaltyMemberCurrency
- LoyaltyMemberTier
- LoyaltyProgram
- LoyaltyProgramCurrency
- LoyaltyProgramMember
- LoyaltyTier
- LoyaltyTierGroup
- TransactionJournal

When you create the app, if your org’s data doesn’t meet the minimum requirements, you see a message describing what to fix.