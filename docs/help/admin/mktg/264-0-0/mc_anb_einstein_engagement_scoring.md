---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3598d5e59969ecb90e5bf8f4ca44b58cb849d7107269e67dfefb3f3c6abafcfc
title: Einstein Engagement Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_anb_einstein_engagement_scoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_engagement_scoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 901edd954c4a80af619adfbc707f99db0a39334b2d03ecdb6f8d8115f3a11448
description: Einstein Engagement Scoring predicts consumer engagement with email and MobilePush messaging. It uses customer data and machine learning to assign scores for each contact’s likelihood to engage with emails or interact with push notifications. Einstein Engagement Scoring aggregates your customer data in a dashboard that provides audience-level insights and individual contact-level scores.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Einstein Engagement Scoring

Einstein Engagement Scoring predicts consumer engagement with email and MobilePush messaging. It uses customer data and machine learning to assign scores for each contact’s likelihood to engage with emails or interact with push notifications. Einstein Engagement Scoring aggregates your customer data in a dashboard that provides audience-level insights and individual contact-level scores.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Corporate</strong> and <strong>Enterprise</strong> Editions, and as an add-on to <strong>Pro</strong> Edition If you purchased your Salesforce edition before 2018, contact your account representative to obtain Einstein Engagement Scoring.</td></tr></tbody></table>

Enable Einstein Engagement Scoring for your org or business unit in Setup. You can also set up Web Conversions in Setup to connect your email subscribers to web conversion data. Select the join type, for example email address or subscriber key, that matches how your subscribers are identified across your email and web platforms. You can disable this option at any time.

Einstein Engagement Scoring populates and uses data extensions named Einstein\_MC\_Predictive\_Scores and Einstein\_MC\_MobilePush\_Scores for MobilePush and email. For the most accurate results, keep your subscriber key consistent across all data extensions. If you see unexpected scores and persona results, consider using [global models](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_sto_global_data_model.htm&release=264.0.0&type=5 "Einstein intelligence is built on data. The more data Einstein has, the more powerful the resulting predictions. Most organizations don’t have enough data to build their own models. To give you more meaningful predictive AI, Salesforce builds global predictive models that scan for aggregate, anonymous trends across many Salesforce customers. To protect your customer data, your account is opted out of the global data model by default."), or check your [custom threshold](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_engagement_scores_thresholds.htm&release=264.0.0&type=5 "Each key performance indicator (KPI) in Einstein Engagement Scoring has an Audience Health indicator. This indicator shows whether the average grade for that score across all your subscribers is Excellent, Good, Fair, or Poor.") settings.

Find engagement scoring data extensions via Contact Builder or Email Studio. Use the scores for these purposes.

- Monitor the health of your engaged subscriber list in a dashboard.
- Create an audience from scores using attributes similar to your best-performing subscribers.
- Segment your subscriber list to identify and target a specific audience based on their predicted likelihood to engage with your campaigns.
- View model correlations that affect subscriber engagement using click bar graphs.
- Target subscribers through Marketing Cloud Engagement apps, such as Email Studio, Journey Builder, Marketing Cloud Advertising, or Audience Builder.
- Use momentum analytics to gain insights about subscriber Persona changes and their relationship to subscriber categorization.

Einstein Engagement Scoring uses Amazon Web Services. Einstein Engagement scores are refreshed weekly.

- **[Prerequisites for Einstein Engagement Scoring](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_prerequisites_einstein_engagement_scoring.htm&release=264.0.0&type=5)**  
    Up to 250 business units or MIDs per Enterprise ID can use Einstein Engagement Scoring for email. You can also use Einstein Engagement Scoring for mobile if you’re using the Marketing Cloud Engagement Mobile SDK.
- **[Activate Einstein Engagement Scoring](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_activate_einstein_engagement_scoring.htm&release=264.0.0&type=5)**  
    Turn on Einstein Engagement Scoring for Marketing Cloud Engagement in Setup. Einstein requires historical contact or subscriber engagement data, including at least 1,000 events in the 90 days before activation. It can take up to 90 days to generate initial scores, but engagement scores are typically available 24–48 hours after implementation.
- **[Einstein Engagement Scoring Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_engagement_scores_dashboard.htm&release=264.0.0&type=5)**  
    Use the dashboard to view engagement predictions for email and MobilePush channels, including the likelihood to click an email or spend time in a mobile app, and other key performance indicators (KPI). To enable Web Conversion scoring, implement Collect Tracking Code. You can analyze subscriber Persona changes over time.
- **[Engagement Score Thresholds](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_engagement_scores_thresholds.htm&release=264.0.0&type=5)**  
    Each key performance indicator (KPI) in Einstein Engagement Scoring has an Audience Health indicator. This indicator shows whether the average grade for that score across all your subscribers is Excellent, Good, Fair, or Poor.
- **[Einstein Engagement Scoring Personas](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_engagement_scoring_personas.htm&release=264.0.0&type=5)**  
    The Einstein Engagement Scoring heatmap groups subscribers into a customer persona based on predicted email engagement.
- **[Einstein Engagement Scoring for Mobile Model Card](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_engagement_scoring_for_mobile_model_card.htm&release=264.0.0&type=5)**  
    The model in this card analyzes each contact’s engagement record to assign scores for the contact’s likelihood to interact with mobile messaging.
- **[Einstein Engagement Scoring for Email Model Card](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_ees_email_model_card.htm&release=264.0.0&type=5)**  
    The model analyzed in this card predicts five types of engagement scores for each individual consumer contact in each customer’s business unit. Predictions include email opens and clicks, subscriber retention, web conversion, and overall engagement.
- **[Einstein Engagement Scoring FAQs](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_engagement_scoring_faq.htm&release=264.0.0&type=5)**  
    Get the answers to frequently asked questions about Einstein Engagement Scoring.

#### See Also

- [Data Protection and Privacy](https://help.salesforce.com/s/articleView?id=xcloud.data_protection_and_privacy.htm&language=en_US)