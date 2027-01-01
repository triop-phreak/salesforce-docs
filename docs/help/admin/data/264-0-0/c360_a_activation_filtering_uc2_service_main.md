---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1b6bf671dc9fe2574a44d50894a781b5c384648890b12e99cdcf5d64aa6bea2
title: Email a New Service Promo Notification (B2C) Use Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activation_filtering_uc2_service_main.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activation_filtering_uc2_service_main.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed0cc4c9f28944fba49fb73aa4c79a3e1c10167fbeca54ada7c64c4430cc3224
description: Cumulus Bank wants to send an email message to customers about new services. They want to ensure that only customers who have provided consent and opted in to receive advertisements are the ones receiving the emails.
products:
  - Data 360
release: "264"
---
# Email a New Service Promo Notification (B2C) Use Case

Cumulus Bank wants to send an email message to customers about new services. They want to ensure that only customers who have provided consent and opted in to receive advertisements are the ones receiving the emails.

## Identify Requirements

- **Goals**
    - Send email advertisements about new services only when a customer opts in and provides consent.
    - The campaign is ongoing, regularly adding customers who meet the criteria.
- **Personalization components**
    - The email includes the customer’s first name, last name, and their current services.
- **Audience and data sources**
    - Active customers who have opened more than 3 emails in the last 3 months and have provided consent to receive advertisements.
    - DMOs involved: Unified Individual, Email Engagement, Contact Point Email, Contact Point Subscription Consent

- **[Create the Audience Segment in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_filtering_uc2_service_create_segment.htm&release=264.0.0&type=5)**  
    The audience segment consists of customers who have a high engagement rate with email campaigns. To create an automated email about new services, follow these steps in Data Cloud to create an audience segment.
- **[Filter the Segment and Publish to Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_filtering_uc2_service_filter_segment.htm&release=264.0.0&type=5)**  
    After you create a segment, you can narrow the audience by adding filters. For this use case, you filter by consent status and whether the person has opted in to receive emails.