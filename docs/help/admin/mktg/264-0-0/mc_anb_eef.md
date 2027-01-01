---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb06eb1e4f04d92cdac5d6f381979b0303406d8274a9328000b843d368bc67cb
title: Einstein Engagement Frequency
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_anb_eef.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_anb_eef.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f06c19a9e29bb72d4c4bb809a9261248b2087a0837b852bf479c19627fea3e7
description: Avoid a lack of awareness from too few messages or burnout from too many messages. Einstein Engagement Frequency in Marketing Cloud Engagement evaluates your contacts and subscribers and identifies the optimal number of email messages to send.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Einstein Engagement Frequency

Avoid a lack of awareness from too few messages or burnout from too many messages. Einstein Engagement Frequency in Marketing Cloud Engagement evaluates your contacts and subscribers and identifies the optimal number of email messages to send.

## Considerations

Einstein Engagement Frequency (EEF) optimizes the send frequency for each individual contact, maximizing engagement rates and reducing unsubscribes.

- Engagement frequency metrics are derived from the past 28 days' data.
- Only commercial emails are analyzed. Transactional and test sends aren’t analyzed.
- A minimum of five frequencies is required, which means that the audience in your business unit must receive at least five variants of your email messaging over a 28-day period. For EEF, a variant is defined as an email sending pattern, which is sending email to subscribers in at least five different intervals.
- Subscribers without enough data to receive a personalized Engagement Frequency Score are assigned a classification based on the overall distribution of scores for subscribers in the same tenant who do have enough data.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_example.png)

Example

Cheri’s a fundraising professional who uses Einstein Engagement Frequency to make sure that she can reach supporters by sending each supporter the optimal number of emails. Cheri has learned that some supporters give only one time, some give regularly, and some give on specific occasions. Some haven’t yet donated. She also divides supporters into seven categories according to the size of their contributions.

Each category is put in one of seven paths in a journey. To reach each category of supporters, Cheri sends email to each category on a different day and at a different time. By varying the sending for each category, she creates seven sending variants.

When Cheri analyzes the Einstein Engagement Frequency reports later, she sees message engagement results as expected. And because Einstein makes better predictions when more data is available, she can expect their predictions to become more accurate over time.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_example.png)

Example

Hassan, an email marketer, sends a weekly newsletter to his organization’s customers. He sends with a journey and uses a data extension that includes all the organization’s subscribers as the entry source for each send. The journey includes a Frequency Split activity before the email activity that sends the newsletter. But when Hassan checks the journey’s activity analytics, there aren’t any results.

That outcome is expected, because Hassan sends only one time per week. Sending infrequent messages to all subscribers together uses only one sending variant. He plans to tweak his communication schedule to meet the minimum of five frequencies.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note Einstein Engagement Frequency provides the optimized range for your entire email messaging frequency. This range includes all campaigns and subscribers involved in your email messaging activities.

- **[Activate Einstein Engagement Frequency](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_eef_activate.htm&release=264.0.0&type=5)**  
    Activate Einstein Engagement Frequency (EEF) at the MID level for your account. The activation process can take up to 72 hours to complete. Provision Journey Builder before you use Einstein Engagement Frequency. To use EEF for MobilePush, first provision Journey Builder and create at least one mobile app.
- **[The Einstein Engagement Frequency Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_eef_dashboard.htm&release=264.0.0&type=5)**  
    Use the dashboard to get an overview of sending saturation levels among your contacts. Then analyze the way that your sending frequency affects your contacts’ saturation levels. You can review how your sending frequency has affected engagement including opens, clicks, and unsubscribes, over time. Use the What-If analyzer to help maximize your On Target saturation contact levels. See how contacts are performing across all your journeys.
- **[Gauge Your Einstein Engagement Frequency Data Quality](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_eef_data_quality.htm&release=264.0.0&type=5)**  
    Check your data quality score for insight about the engagement data that Einstein uses to predict your customers’ likelihood to engage. Data quality scores for Einstein Engagement Frequency are generated at the business unit level only.
- **[Einstein Engagement Frequency Model Card](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_engagement_frequency_model_card.htm&release=264.0.0&type=5)**  
    The model in this card analyzes each contact’s engagement record to determine the optimal frequency at which to send email or MobilePush messages to that contact.
- **[Einstein Engagement Frequency FAQs](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_eef_faqs.htm&release=264.0.0&type=5)**  
    Find out how Journey Builder access affects Einstein Engagement Frequency use. And get informed about what happens to your older send frequency data after you upgrade to the latest Einstein Engagement Frequency experience.