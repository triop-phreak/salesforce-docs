---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04e62a62d00dbac50eb4d76add446268ec29c005531b048fae201d1816df04bf
title: Prerequisites for Einstein Engagement Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_anb_prerequisites_einstein_engagement_scoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_anb_prerequisites_einstein_engagement_scoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16b1bbe9e19c56b9ab035ea593fee124bbe6479a37707b10cbfc2f2ab2a15b45
description: Up to 250 business units or MIDs per Enterprise ID can use Einstein Engagement Scoring for email. You can also use Einstein Engagement Scoring for mobile if you’re using the Marketing Cloud Engagement Mobile SDK.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Prerequisites for Einstein Engagement Scoring

Up to 250 business units or MIDs per Enterprise ID can use Einstein Engagement Scoring for email. You can also use Einstein Engagement Scoring for mobile if you’re using the Marketing Cloud Engagement Mobile SDK.

## Considerations

- Einstein Engagement Scoring in Marketing Cloud Engagement analyzes only commercial send data, not transactional send data.
- Einstein Engagement Scoring uses automations to collect, convert, and export email send tracking data to the Einstein Platform. You can disable those automations, but this action can make engagement scores inaccurate when you re-enable the automations.
- The Einstein Engagement Scoring Email Unsubscribe Prediction tile doesn’t work with custom unsubscribe handling, which can result in inaccurate Subscriber Retention key performance indicator (KPI) modeling. Using the LogUnsubEvent API is a standard unsubscribe, not a custom unsubscribe.
- Einstein Engagement Scoring doesn’t support field-level encryption. SQL table data can’t be field-level encrypted.
- Einstein Engagement Scoring requires at least 14 days of active subscriber evaluation in each business unit before you can view Persona changes over time.

## Audience Builder Integration Considerations

Each of these Audience Builder integrations requires a separate services engagement or support. Contact your account representative for more information.

- Einstein Engagement Scoring provisioning for Audience Builder
- Activation with custom Audience Builder implementations
- Audience Builder implementations using Business Unit Filters

## Web Conversion Modeling Considerations

- To use Web Conversion predictions, first set up a catalog and Collect Tracking Code for your website.
- Einstein Engagement Scoring supports subscriber key, which can be implemented with a support request. You can also use an email address, or an MD5 Hashed lowercase version of email address as your subscriber identifier in Collect Tracking Code.
- You can’t import historical purchase data.
- Web Conversion predictions require 90 days after Einstein Engagement Scoring activation to collect enough data to create a model.
- Web Conversion requires enablement. Contact your account representative for more information.

#### See Also

- [Einstein Engagement Scoring](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_engagement_scoring.htm&release=264.0.0&type=5 "Einstein Engagement Scoring predicts consumer engagement with email and MobilePush messaging. It uses customer data and machine learning to assign scores for each contact’s likelihood to engage with emails or interact with push notifications. Einstein Engagement Scoring aggregates your customer data in a dashboard that provides audience-level insights and individual contact-level scores.")
- [MobilePush SDK Setup Overview](https://salesforce-marketingcloud.github.io/MarketingCloudSDK-iOS/get-started/apple.html)