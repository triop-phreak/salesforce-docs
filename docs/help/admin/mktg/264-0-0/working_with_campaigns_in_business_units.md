---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 431f79fe634cdd26af0fbfb288bfd1223db4e8cfec32e4d85644232cbc1445a6
title: Working with Campaigns in Business Units
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/working_with_campaigns_in_business_units.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.working_with_campaigns_in_business_units.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2b9184079ed64982e752ce8d60caaa42b9d2ae554697ee9f4307c10ec7cd528
description: When you create a campaign, you must also select a business unit to relate to the campaign.
products:
  - Marketing
release: "264"
---
# Working with Campaigns in Business Units

When you create a campaign, you must also select a business unit to relate to the campaign.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

When you create a campaign, keep these business unit considerations in mind:

- If you don’t see the Business Unit dropdown on your campaign page, ask your admin to add it. See [Add the Business Unit Field to Your Campaign Page](https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_add_bu_field_to_campaigns.htm&release=264.0.0&type=5 "By default, the business unit field doesn’t appear on a campaign page. To see the business unit lookup field in the campaign page, add it to the page layout of the Campaign object.").
- When you relate a flow with a campaign, the flow's data space is automatically populated with the data space of the campaign's business unit.
- When you add a segment to a campaign flow, you can select only the segments that match the data space of the business unit. This ensures that campaigns only target audiences within that specific business unit, maintaining data integrity and compliance.
- When you add content, such as an email, to a campaign or flow, you can select only content from the marketing workspaces in that business unit.
- All new content assets you create are stored in that business unit's default marketing workspace. This content division prevents accidental use of incorrect branding or messaging and ensures that campaigns always align the right content with the right data.
- You can't activate campaign flows in an inactive business unit. To make the content available for campaigns, post it to common assets for use by other active business units.

For more information about creating campaigns in Marketing Cloud Next, see [Enhance Your Marketing with Marketing Cloud Next Campaigns](https://help.salesforce.com/s/articleView?id=mktg.mktg_campaigns_main.htm&type=5&language=en_US).