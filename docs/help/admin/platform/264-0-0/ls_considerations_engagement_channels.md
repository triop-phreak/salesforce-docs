---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 002af7e9629ae82e7973c4d9d7ea92154899384e7cff98a21240cdb644fcdc20
title: Considerations for Using Engagement Channel Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_considerations_engagement_channels.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_considerations_engagement_channels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94c725e883d533fba14da4db2a19608ed3e48a96b0d7b56e7b24b85644965a25
description: Here are some things to keep in mind when you use engagement channel types.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Considerations for Using Engagement Channel Types

Here are some things to keep in mind when you use engagement channel types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- Customer Community Plus (CCP) or Partner Community license users have only read access to engagement channel types.
- If you choose to support all engagement channel types for a Shift Engagement Channel record, Salesforce Scheduler doesn’t show that record in the related list of the Engagement Channel Type records.
- Engagement channel types don't support custom flows that were created before the Winter'23 release. To use engagement channel types with custom flows, recreate the custom flows using the standard flow templates.