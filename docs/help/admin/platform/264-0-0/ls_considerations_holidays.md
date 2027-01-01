---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b5db4283b7f330ca64f3038d255dcff93c11a3f09ee7495cc55555bd0350a86
title: Considerations for Holidays
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_considerations_holidays.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_considerations_holidays.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4403d175b34702fee3d61bb899d0a40e48d4d8570104ace028b4aca4884d3c6
description: Here are some things to keep in mind when you set up holidays.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Considerations for Holidays

Here are some things to keep in mind when you set up holidays.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- Holiday is a timezone-agnostic object. Holidays automatically acquire the time zone of the associated service territory. For example, if you associate a holiday to the San Francisco branch, the holiday takes effect in Pacific Standard Time hours. But if the same holiday is assigned to the New York branch, it takes effect in Eastern Standard Time hours.
- If two service territories use the same operating hours, then if a holiday is linked to one of the service territories, it is automatically assigned to the other service territory. For example, San Francisco and San Jose branches use the same operating hours. If a holiday named Thanksgiving is linked to San Francisco, the same holiday is also applied for the San Jose branch.
- You can’t create Holidays with Experience cloud.
- Recurring holidays aren’t supported.