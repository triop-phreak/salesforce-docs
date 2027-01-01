---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ca778fdc5b4d72e32355c48191e64189e084516201922e4ae6047f5e2962c05
title: Text a Policy Change SMS Notification (B2C) Use Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activation_filtering_uc3_policy_main.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activation_filtering_uc3_policy_main.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 21b6def8c5c5f02c0718d42b0c30d80356dc235e2c1599028f6b14fa514b3eb6
description: Cumulus Bank wants to send a SMS message to notify their customers living in California to check their account about upcoming policy changes. They want to ensure they’re including all phone contact points available for their customers that have provided consent.
products:
  - Data 360
release: "264"
---
# Text a Policy Change SMS Notification (B2C) Use Case

Cumulus Bank wants to send a SMS message to notify their customers living in California to check their account about upcoming policy changes. They want to ensure they’re including all phone contact points available for their customers that have provided consent.

## Identify Requirements

- **Goals**
    - Send an SMS notification to all customers living in California about their upcoming policy changes.
- **Personalization components**
    - The SMS message includes the customer’s first name and last name.
- **Audience and data sources**
    - Customers living in California who provided consent and their phone number.
    - DMOs involved: Unified Individual, Individual, Contact Point Phone, Contact Point Subscription Consent, Communications Subscription Consent

- **[Create the Audience Segment in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_filtering_uc3_policy_create_segment.htm&release=264.0.0&type=5)**  
    To create an SMS message to notify California-based customers about their upcoming policy changes, follow these steps in Data Cloud to create an audience segment.
- **[Filter the Segment and Publish to Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_filtering_uc3_policy_filter_segment.htm&release=264.0.0&type=5)**  
    After you create a segment, you can narrow the audience by adding filters. For this use case, you filter by consent status and whether the person has provided their phone number.