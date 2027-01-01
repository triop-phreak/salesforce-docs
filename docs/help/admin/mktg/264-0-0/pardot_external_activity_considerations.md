---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cc7e7593501a64558bc11cd18f079d6fa506d76db4d23703fc9374f3c07eefd
title: Considerations for Using External Activity
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_external_activity_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_external_activity_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 618eb36716f77b49586e3f57d1b59b1d8bdc3ca39795530d685ef19bb954635e
description: When working with external activities, keep these considerations in mind.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Using External Activity

When working with external activities, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</span></td></tr></tbody></table>

- After you add an activity type, complete the integration for the external activity using Tooling API. To ensure that your integration functions properly, we recommend working with your developer.
- External activities are available to use in automation rules, segmentation rules, and Engagement Studio programs. To make data available to use, the record and its marketing app extension must be active for automations.
- Engagement Studio triggers that are based on external activity evaluate activities for prospects only after they enter the program. If a prospect activity occurs before the prospect enters the program, the trigger doesn’t execute.
- External activity data isn’t tracked for prospects in the recycle bin.
- To access and export external prospect activity data, use the Account Engagement API. The limits for external activity API calls depend on your Account Engagement edition. For more information, see the [limits for External Activity calls](https://developer.salesforce.com/docs/marketing/pardot/guide/external-activities-v5.html#limits).