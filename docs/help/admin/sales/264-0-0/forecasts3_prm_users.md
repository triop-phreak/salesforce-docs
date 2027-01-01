---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72f3dcd21b40363a9eb8b431ffe8eb142e8ed6c83528750d56e1d9e825a4665f
title: Partner Portal User Opportunities in Pipeline Forecasts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/forecasts3_prm_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.forecasts3_prm_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0bbcc27849a51d9f478b9d85a0c4272a0ba8fba59ec36d5d7fa1a38ea70b512
description: Partner portal users are external to your Salesforce org but sell your products and services through indirect sales channels. Your partner portal users use a portal to log in to Salesforce. Partners can create opportunities, and users can assign opportunities to them.
products:
  - Sales Cloud
release: "264"
---
# Partner Portal User Opportunities in Pipeline Forecasts

Partner portal users are external to your Salesforce org but sell your products and services through indirect sales channels. Your partner portal users use a portal to log in to Salesforce. Partners can create opportunities, and users can assign opportunities to them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

Opportunities that a partner portal user creates can roll up to the forecast of the account owner. The account owner must be the person’s forecast manager in the role-based forecast hierarchy for the opportunities to roll up into the forecast. For example: If Anne adds opportunities in her portal, Gordon sees those opportunities in his forecast. Because Gordon is Anne’s forecast manager, he can adjust forecasts based on her opportunities and see how she’s tracking against her quota.

- Gordon Johnson owns a partner account that’s called Acme.
- Gordon has an Acme contact named Anne Smith.
- Anne is a partner portal user.
- Anne reports to Gordon in the forecast hierarchy.

#### See Also

- [Opportunity Details in Pipeline Forecasts](https://help.salesforce.com/s/articleView?id=sales.forecasts3_opportunity_detail.htm&release=264.0.0&type=5 "Review key guidelines for viewing the opportunity details on the forecasts page.")
- [Create a Partner Portal](https://help.salesforce.com/s/articleView?id=sales.partner_portal_create.htm&type=5&language=en_US)