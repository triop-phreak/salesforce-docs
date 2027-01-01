---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76be93690b8d8e1a92fed6760c0446aa2a6349c1b580cbae20e95d26e0da605a
title: Einstein Send Time Optimization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_anb_einstein_sto_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_sto_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e87f393bd4b0e13bfc4258d95a867033ae613f6b4613a661c12004e102e044f2
description: Einstein Send Time Optimization (STO) in Marketing Cloud Engagement determines the best time to send a message. Using machine learning, Einstein predicts optimal send times so that a user is more likely to engage with your message.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Einstein Send Time Optimization

Einstein Send Time Optimization (STO) in Marketing Cloud Engagement determines the best time to send a message. Using machine learning, Einstein predicts optimal send times so that a user is more likely to engage with your message.

Einstein Send Time Optimization helps marketers increase email and push notification engagement. Using automated analysis, Einstein determines the best time to send a message to each individual contact. Each week, Einstein uses each contact’s latest commercial engagement data to recreate the sending model. The dashboard send count reflects both commercial and transactional sends, although modeling is based only on commercial event data and doesn't include transactional email sends.

The Einstein STO Journey Builder activity sends messages to each contact at the time when that contact is most likely to engage with the message. When Einstein doesn’t have enough data to create a model for a contact, the contact receives messages according to a generalized model. The generalized model is derived from sending data in your Enterprise. The Einstein Send Time Optimization dashboard displays analytics that predict future message engagement.

You can use Einstein STO in Automation Studio in a Send Email activity. Einstein gathers data for about 20 factors. It uses machine learning and 90 days of engagement data to determine the best time within the next 24 hours to send an email message to each contact. If your data isn’t processing, verify that the required sends are marketing email sends, not operational email sends.

To use this activity, activate Einstein Send Time Optimization for your business unit.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note Einstein Send Time Optimization is included with Corporate and Enterprise Edition or available as an add-on purchase to Pro Edition. Einstein Send Time Optimization is also available as an add-on to customers with Pro Edition who have Journey Builder. For customers who have purchased a Corporate or Enterprise Edition before 10/27/2017, Einstein Send Time Optimization is available at no additional charge upon execution of an Order Form with Additional Terms. Contact your account representative for details.

- **[Activate Einstein Send Time Optimization](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_activate_einstein_sto.htm&release=264.0.0&type=5)**  
    To find out how sending works for subscribers with low data, turn on Einstein Send Time Optimization (STO) in Marketing Cloud Engagement Setup.
- **[Preview Optimal Send Times](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_sto_preview_send_times.htm&release=264.0.0&type=5)**  
    Review potential times that Einstein can send messages to the contacts in a data extension. If a data extension has numerous rows, previews are based on sampling data.
- **[Einstein Send Time Optimization Dashboard](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_sto_dashboard.htm&release=264.0.0&type=5)**  
    Visualize optimal predicted send times for email addresses or contacts in a Marketing Cloud Engagement tenant or for all contacts in a business unit. Find out when subscribers are most likely to engage with your messages and insight about your Enterprise’s data quality, which fuels Einstein’s predictions.
- **[Gauge Your Einstein Send Time Optimization Data Quality](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_sto_data_quality.htm&release=264.0.0&type=5)**  
    Check your Enterprise’s data quality score for insight about the engagement data that Einstein uses to predict optimal send times. Data quality scores for Einstein Send Time Optimization are generated at the Enterprise level only.
- **[Einstein Send Time Optimization for Email Model Card](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_sto_model_card.htm&release=264.0.0&type=5)**  
    The model in this card analyzes the optimal time to send an email to a subscriber to maximize the probability of the subscriber opening the email.
- **[Einstein Send Time Optimization for Mobile Model Card](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_sto_mobile_model_card.htm&release=264.0.0&type=5)**  
    The model in this card analyzes the optimal time to send a mobile message to maximize a contact’s probability of interacting with it. In Marketing Cloud Engagement, Einstein Send Time Optimization for Mobile optimizes notification push time to maximize the overall engagement of mobile apps.

#### See Also

- [Activate Einstein Send Time Optimization](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_activate_einstein_sto.htm&release=264.0.0&type=5 "To find out how sending works for subscribers with low data, turn on Einstein Send Time Optimization (STO) in Marketing Cloud Engagement Setup.")