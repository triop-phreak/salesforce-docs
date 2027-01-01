---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f57fcd77db8aa4f3f165d7d5a96ded347a127416f69f6814e1fb9b012dac0b10
title: "System Overview: API Usage"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_system_overview_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_system_overview_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 992761bface29b8acdf65f0fbad4a9113742c8f73bc32ff64f46ae04dc000bea
description: The API Usage box in the system overview page shows usage information for API requests in the last 24 hours.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# System Overview: API Usage

The API Usage box in the system overview page shows usage information for API requests in the last 24 hours.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

Limits are enforced against the aggregate of all API calls made to the org in a 24-hour period. Limits aren’t on a per-user basis. When an org exceeds a limit, all users in the org can be temporarily blocked from making additional calls. Calls are blocked until usage for the preceding 24 hours drops below the limit.