---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 389f188dc285d60e7283fede1fd4f850344670b071b84d290f26d43a2e87459e
title: Email a Contract Renewal Notification (B2B) Use Case
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activation_filtering_uc1_contract_main.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activation_filtering_uc1_contract_main.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92583c15c80a4df038dad25c1e64dd32a54437aff7c6aec03e92169298ebcc55
description: Cumulus Bank wants to email decision-makers at a specific business about an expiring contract. Before sending the email, the bank ensures that it has consent for each email address to receive emails about contract renewals.
products:
  - Data 360
release: "264"
---
# Email a Contract Renewal Notification (B2B) Use Case

Cumulus Bank wants to email decision-makers at a specific business about an expiring contract. Before sending the email, the bank ensures that it has consent for each email address to receive emails about contract renewals.

## Identify Requirements

- **Goals**
    - When a contract is within 4 months of expiring, an email is sent to all decision-makers at the business to remind them about the upcoming renewal.
- **Personalization components**
    - The email includes the customer’s first name, last name, and contract expiration date.
- **Audience and data sources**
    - Account contacts who are decision-makers and have a contract expiring within 4 months.
    - DMOs involved: Account, Account Contact, Contact Point Email, Contact Point Subscription Consent, Communications Subscription Consent

- **[Create the Audience Segment in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_filtering_uc1_contract_create_segment.htm&release=264.0.0&type=5)**  
    The audience segment consists of the decision-makers who have a contract expiring within 4 months. Create a reminder email about the upcoming contract renewal.
- **[Filter the Segment and Publish to Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_filtering_uc1_contract_filter_segment.htm&release=264.0.0&type=5)**  
    After you create a segment, you can narrow the audience by adding filters. For this use case, you filter by job title and whether the person has opted in to receive emails.