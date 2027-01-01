---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45a5e703361abee34e7b28bab4d531e3603e3def5c669ca5deda7dbf867f19ff
title: Measures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_measures.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_measures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94e86d8baefeddd821f277e6c20afe042a6f361e4e48a1146a79301a1b2473a5
description: A measure is a unit of subscriber behavior that you define in Email Studio. After you create a measure, you can include the measure as criteria in a data filter to segment a subscriber list using the measure.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Measures

A measure is a unit of subscriber behavior that you define in Email Studio. After you create a measure, you can include the measure as criteria in a data filter to segment a subscriber list using the measure.

Here are some examples of measures.

- Total opens in last 30 days
- Total click-throughs in last 30 days
- Hard bounces in the last month
- Unique unsubscribes in the last 30 days

Understanding of relational data structures and SQL is helpful when using measures. If your account is integrated with another customer relationship management system (CRM), measures cannot act on the data in your CRM account. You can export behavioral data from your CRM system and import it into a data extension so that measures can act on the data.

- **[Email Studio Measures Best Practices and Tips](https://help.salesforce.com/s/articleView?id=mktg.mc_es_measures_best_practices_and_tips.htm&release=264.0.0&type=5)**  
    Review best practices and tips for using Measures in Email Studio.
- **[Measures for Events That Don’t Occur in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_measures_for_events_that_do_not_occur.htm&release=264.0.0&type=5)**  
    In Email Studio, measures calculate a total value for subscribers, where the value is greater than zero. If the value is zero, meaning there are no statistics, the value is not calculated for a subscriber. In other words, each open for a subscriber is counted. If a subscriber does not perform any Opens, they can’t be counted.
- **[Defined Measures in Email Studio](https://help.salesforce.com/s/articleView?id=mktg.mc_es_system_defined_measures.htm&release=264.0.0&type=5)**  
    When you enable Measures for Email Studio in Marketing Cloud Engagement, you can select the system-defined measures as criteria in your data filters.
- **[Create a Measure in Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_a_measure.htm&release=264.0.0&type=5)**  
    Create a measure to use as criteria in a data filter to segment a subscriber list in Email Studio.
- **[Scenario: Send Email to Subscribers Who Clicked a Link](https://help.salesforce.com/s/articleView?id=mktg.mc_es_use_measures_to_send_email_to_subscribers_who_clicked_a_link_use_case.htm&release=264.0.0&type=5)**  
    This scenario tracks the subscriber clicks link in an email during a period of time using Measures and Email Studio in Marketing Cloud Engagement. You can use that information to send those subscribers links to a related item by including the measure in a filter for an automation that sends triggered emails.