---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87804206f0ea242ea9a4ed42946a62a6a5de7e98675d9acdcdce13e0af7f8438
title: Considerations for Setting Up Einstein Lead Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/einstein_sales_els_setup_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.einstein_sales_els_setup_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 12ad572853b96d327e94698b2e10d9feb274d91f9dee762de0e9cad58e322c1d
description: Before you set up Einstein Lead Scoring, consider these requirements and limitations.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Considerations for Setting Up Einstein Lead Scoring

Before you set up Einstein Lead Scoring, consider these requirements and limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and for an extra cost in <strong>Enterprise</strong> Edition</td></tr></tbody></table>

## General

- At least 1,000 leads must be created in the last 200 days.
- Of the leads created in the last 200 days, at least 120 must be converted to an account and contact.
- (Optional) Of the leads created in the last 6 months (180 days), at least 120 must be converted to an account and contact with an opportunity created at conversion time.

These requirements apply to each segment of leads you create during setup, including the All Leads (Default) segment.

When you score all leads together without creating segments, and you don’t have enough lead conversion data to build your own predictive model, Einstein uses a global model. The global model uses anonymous data from many Salesforce customers. When you accumulate enough lead data, Einstein builds a scoring model with your data and uses the model with the better results.

- Encourage reps to add as much data to their leads as possible. When leads have more data, Einstein Lead Scoring generates better insights.
- Reps must have read access to the Company, Phone, and Email fields on leads.
- Don’t install Apex classes that reference the ScoreIntelligence field until after you enable Einstein Lead Scoring and receive the notification that enablement is complete. Otherwise, references to the ScoreIntelligence field are invalid.
- Einstein does not use encrypted lead fields in lead score analysis. When you turn encryption on or off for a field, Einstein includes the change in the next analysis. Einstein reanalyzes your leads approximately every 10 days.
- If you turned on Einstein Lead Scoring in Spring ’20 or earlier, you no longer need the Lead filter in the Einstein Lead Scoring Analytics app. To remove the filter, open the Data Manager in Analytics Studio and then click **Connect**. Click **Lead**, then **Continue**. Remove the ScoreIntelligence.Score >= 0 filter text and save your changes.

## Scoring Leads in Segments

- Data requirements for scoring all leads together also apply to individual lead segments.
- Each time you change Einstein Lead Scoring settings, Einstein updates the segment IDs for each lead segment, even if you score all your leads in a single segment. During these updates, some data in the CRM Analytics Lead Scoring Dashboard, including lead conversion rates, can be incorrect until Einstein updates your scores based on the new settings.
- When using segments or any other custom lead scoring settings, any new fields added to leads must be added manually to the list of included fields for each segment if you Einstein to consider them during scoring.

## Using Filters

If you create lead segments using field filters, be aware of what happens when you delete or deactivate picklist field values.

- If you delete a picklist value from a standard field, you can’t use the value to set up a field filter.
- If you deactivate a picklist value from a standard field, you can’t use it to set up a field filter. However, existing field filters based on that value still work with lead records that contain the deactivated value.
- If you create a field filter using a standard field value and then delete that filtered value from the field, the filter still functions correctly. However, the field appears in Setup with a blank value.
- If you delete a picklist value from a custom field, it still appears in Setup, but any filter created with that value doesn’t function.
- If you deactivate a picklist value from a custom field, it can still be used to set up a field filter.

## Field-Level Security

For each lead score, Einstein shows the factors that have contributed the most to the score. The contributing factors that sales reps see alongside lead scores are dependent on the reps’ field access. For example, reps without access to the Annual Revenue field see an error indicating a factor is based on a field to which they don't have access. To resolve this error, make the field accessible to relevant users.

#### See Also

- [Enable Einstein Lead Scoring](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_setup_enable_lead_insights.htm&release=264.0.0&type=5 "Give your sales team access to scores that help them prioritize leads. Turn on Einstein Lead Scoring, and then select a lead conversion milestone to use, which leads to score, and which lead fields to consider during scoring.")
- [Einstein Lead Scoring](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_lead_insights.htm&release=264.0.0&type=5 "Use AI to score your leads by how well they fit your company’s successful conversion patterns. Let your sales team prioritize their leads by lead score. See which fields influence each lead score most.")
- [Understand How Einstein Scores Your Leads](https://help.salesforce.com/s/articleView?id=ai.einstein_sales_els_how_it_works.htm&release=264.0.0&type=5 "Learn about the process Einstein uses to determine which of your leads to prioritize.")