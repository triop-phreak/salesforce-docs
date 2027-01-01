---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bc4315127e4a85f746f4e834060c370b3c61ea1f2e229b5acfa7f74bd053cff
title: Lead Scoring Considerations for Sales Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_considerations_lead_scoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_considerations_lead_scoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 324ba939f2edd3edaca39a82ff1e2fb7bcddecc02c7287b5df8449dbc7ad54e4
description: Learn about considerations for using lead scoring in Sales Engagement.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Lead Scoring Considerations for Sales Engagement

Learn about considerations for using lead scoring in Sales Engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

## Einstein Lead Scoring

- Encourage reps to add as much data to their leads as possible. When leads have more data, Einstein Lead Scoring generates better insights.
- Reps must have read access to the Company, Phone, and Email fields on leads.
- Don’t install Apex classes that reference the ScoreIntelligence field until after you enable Einstein Lead Scoring and receive the notification that enablement is complete. Otherwise, references to the ScoreIntelligence field are invalid.
- Einstein does not use encrypted lead fields in lead score analysis. When you turn encryption on or off for a field, Einstein includes the change in the next analysis. Einstein reanalyzes your leads approximately every 10 days.
- If you turned on Einstein Lead Scoring in Spring ’20 or earlier, you no longer need the Lead filter in the Einstein Lead Scoring Analytics app. To remove the filter, open the Data Manager in Analytics Studio and then click **Connect**. Click **Lead**, then **Continue**. Remove the ScoreIntelligence.Score >= 0 filter text and save your changes.

## Third-Party Lead Scores

- If Einstein Lead Scoring is set up, leads are sorted by Einstein Lead Scores unless you have also configured a third-party lead scoring solution.
- For person accounts, custom number fields that relate to third-party scores can be configured in the object setup for contacts.