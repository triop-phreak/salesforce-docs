---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9fa1bb0c13705f0e4315ee137c993c902fda2e1ef3c26b939d624da0c1c3ea1
title: Einstein Campaign Insights Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_einstein_campaign_insights_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_campaign_insights_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c993057b2184e1c699931f5f915016c50ec5744e028999d2cf681783f13bca97
description: Before you set up Einstein Campaign Insights for Account Engagement, keep these considerations in mind.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Einstein Campaign Insights Considerations

Before you set up Einstein Campaign Insights for Account Engagement, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

For best results, you need enough data to generate statistically significant insights.

- Make sure that Connected Campaigns is turned on.
- We recommend that you have at least 50 campaigns connected.

When you meet these criteria and set up Campaign Insights for the first time, it can take up to 24 hours for explanations to appear.

After you put a prospect in the recycle bin, the Einstein system scans and deletes prospect data throughout its infrastructure. For best results, wait at least 24 hours to empty the recycle bin. Otherwise, backup processes that make sure that prospect data is deleted can take up to 10 days.