---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9762ea20e36b41e5351c388758b275df92b80e7f4f03f747217260872d72b863
title: Einstein Lead Scoring FAQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/einstein_sales_els_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.einstein_sales_els_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85c7710e76758450ba666d24929ca8094592667bb447e5f69a544ab128e82382
description: Learn more about how Einstein Lead Scoring works and how you can use it with your business.
products:
  - Sales Cloud
  - Cross Cloud
release: "264"
---
# Einstein Lead Scoring FAQ

Learn more about how Einstein Lead Scoring works and how you can use it with your business.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic. Lead Scores available in list views and record detail pages in the Salesforce app.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud Einstein, which is available for an extra cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Training and Certification

What training and certification resources are available for Sales Cloud Einstein?

A Sales Cloud Einstein accredited professional certification is available. Preparation materials are available at salesforce.com. Exam preparation takes about 10 hours.

- Accredited Professional Exam
- Exam Preparation Curriculum
- Exam Guide

What Trailhead badges are there for Sales Cloud Einstein?

The [Sales Cloud Einstein badge](https://trailhead.salesforce.com/content/learn/modules/ai_sales) is available on the Trailblazer website.

## Value for Your Company

How can I estimate the return on investment I can expect from Sales Cloud Einstein?

After you turn on Einstein Lead Scoring, the [Einstein Lead Scoring Value](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N3u00000QruiEEAR) dashboard, built with CRM Analytics, can show you specifics about how Lead Scoring is working in your company. The dashboard is available on AppExchange.

## Data Accessibility

Can I export lead scores from Salesforce?

No. Scores are available only on lead records, list views, and reports.

Can I use the Lead Score field in Process Builder or Flow?

Yes, both Process Builder and Flow can use the Lead Score field.

## Global Models

What determines when Einstein Lead Scoring uses a global model or a local model?

When you score all leads together without creating segments, and you don’t have enough lead conversion data to build your own predictive model, Einstein uses a global model. The global model uses anonymous data from many Salesforce customers. When you accumulate enough lead data, Einstein builds a local scoring model with your data and uses the model with the better results.

What data does Einstein use for its global scoring model?

Einstein uses standard lead fields to build the global model. Einstein omits some standard fields that can contain sensitive information or have no correlation to lead conversion.

Does Einstein anonymize the lead data used by the global model?

Yes, lead data used by the global model doesn’t include any personal information or data that connects it to your company.

If Einstein uses the global model, can I score my leads in segments?

No, when you segment your leads, Einstein can’t use the global model. If one of your segments lacks enough data to build an effective model, leads in that segment aren’t scored.

Can I choose not to let Einstein use my data in the global model?

Yes, you can opt out of contributing data to the model. See Knowledge article [Salesforce Einstein: Global Model Opt-Out Process](https://help.salesforce.com/s/articleView?id=000320231&type=1&language=en_US).

## Local Models

How often does Einstein score your leads?

Einstein refreshes your lead scores multiple times each day.

Does Einstein score leads without related activities?

Einstein scores new leads that don’t yet have any related activities. Leads with no new or updated activities for the last 200 days aren’t scored.

How can I score leads separately for different departments within my company?

To score leads in separate groups, create lead segments in Setup. Create segments based on up to 35 field criteria that distinguish the leads for each department.

How much data does Einstein need and how can I help Einstein provide the most meaningful scores?

- Encourage sales reps to add as much data as possible to their leads. When leads have more data, Einstein Lead Scoring generates more meaningful scores.
- Einstein needs at least 1,000 leads created in the last 200 days.
- Of the leads created in the last 200 days, at least 120 must be converted to an account and contact.

Can Einstein create a model for leads converted to accounts and contacts and for leads converted to accounts, contacts, and opportunities?

When you set up Einstein Lead Scoring to look at leads that have converted to accounts and contacts, leads that have converted with opportunities are included. When you set up Einstein Lead Scoring to look at leads that convert with opportunities, leads that only convert to an account and contact aren’t included.

Which lead fields does Einstein use to create my scoring model, and are those fields weighted differently?

If you use the default settings in Einstein Lead Scoring Setup, Einstein considers all supported standard and custom lead fields when creating your model. If you choose a custom configuration, only the fields you specify are considered when creating your model. The model considers all fields equally and identifies the field values that have the highest correlation with lead conversion.

Does the lead scoring model detect or include seasonal trends?

Einstein Lead Scoring builds its model based on the patterns in your closed leads during the past 3 years. Einstein doesn’t explicitly look for seasonal trends, but if your lead conversion patterns contain seasonality, Einstein detects that and includes it in your lead scores.

If I don't use Salesforce in English, can Einstein Lead Scoring work with my leads?

Yes, Einstein can build a model and score leads based on lead data in any language.

Can I customize the Einstein Lead Scoring component?

You can customize the location of the component on your page layouts.

Can I customize how Einstein builds my lead scoring model?

Yes, you can tell Einstein to score your leads in separate segments based on field values, and you can choose which lead fields to include when building your model.

Can Einstein include external data when building a model and scoring leads?

Yes, if you add external data to your leads by using custom lead fields, Einstein can include that data.

What determines the top positives and top negatives that appear in the Einstein Lead Scoring component for each lead?

Einstein determines the top positives and negatives that appear for a lead based on the lead conversion patterns it finds when analyzing your lead conversion history. A top positive is a field value that correlates well with your past lead conversions and increases the lead score. A top negative is a field value that correlates with leads that didn’t convert and decreases the lead score.

Can I exclude top positives or top negatives from a lead’s score?

You can’t exclude specific positives or negatives from a score. You can tell Einstein to omit specific fields from the scoring model, but that excludes those fields from being used to score all your leads.

Can leads with different scores have the same top positive or top negative?

Yes, because many field values can contribute to a lead’s score, multiple leads can have similar top positives and top negatives but with different scores.

Why do some leads have a score without showing any top positives or top negatives?

When no individual field value has a significant effect on the score, no top positives or negatives appear. For these leads, many field values combine to determine the score, with no fields standing out above the rest.

How can I understand and evaluate my lead scoring model?

Einstein Lead Scoring includes a CRM Analytics Einstein Lead Scoring dashboard that provides insights into which lead characteristics result in the most conversions. See how well lead scores correlate to conversion rates, monitor the average lead score of each lead source, and view other statistics.

## Data Storage

Where does Einstein store lead scoring data?

Einstein stores the data that it uses for your lead analysis and your scoring model on Amazon Web Services servers in the United States.

Does Einstein Lead Scoring affect my company’s Salesforce data storage limits?

No, Einstein Lead Scoring doesn't change your data storage usage.