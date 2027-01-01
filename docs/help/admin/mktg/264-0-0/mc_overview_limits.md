---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c99bdd003095fa2d2ba47d05ff7c75b34bb5dbb5d135c77bb77ff011901afc9
title: Limits and Guidelines
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76c2c93452c11a32fa56cc97e133000334f1f87c3100926e4ca04d1668f790f5
description: There are limits that apply to your usage of Marketing Cloud Engagement. Salesforce implements some of these limits, and some are due to external factors.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Limits and Guidelines

There are limits that apply to your usage of Marketing Cloud Engagement. Salesforce implements some of these limits, and some are due to external factors.

## Overview

We group limits into two categories: usage limits and scale limits. When usage limits are exceeded, features can become unavailable, performance can be throttled, or billing charges can be applied. Usage limits are typically related to resource consumption. For example, the maximum size of a data extension or the maximum number of objects in an API request are both usage limits.

Scale limits are typically related to throughput rates that can’t be exceeded. Scale limits are often outside of the control of Salesforce. For example, mobile phone carriers in many countries impose limits on the volume of messages that can be sent from a single phone number in a given period. This external factor creates a limitation on the scale of a campaign that sends SMS messages.

- **[API Limits and Guidelines](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_limits_api.htm&release=264.0.0&type=5)**  
    Use the Marketing Cloud Engagement APIs to integrate your apps and other systems with Marketing Cloud Engagement. To protect our Service and ensure the availability of Marketing Cloud Engagement for all customers, Salesforce places limits on API usage.
- **[Data Extension Limits and Guidelines](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_limits_data_extensions.htm&release=264.0.0&type=5)**  
    The size, structure, and number of data extensions and contact attributes data can impact their performance. To optimize the performance of your data extensions and contact attributes, stay within recommended ranges.
- **[Data Retention Limits and Guidelines](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_limits_data_retention.htm&release=264.0.0&type=5)**  
    Marketing Cloud Engagement limits how long it stores some of the data related to your account.
- **[Database Query Limits and Guidelines](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_limits_queries.htm&release=264.0.0&type=5)**  
    Query limits protect the health and performance of the Marketing Cloud Engagement database. There are two types of limits: hard and soft. If you issue a query that exceeds a hard limit, the request is rejected. You can exceed a soft limit, but doing so can degrade performance. Salesforce reserves the right to limit the execution of queries that exceed soft limits if they cause system performance or security issues.
- **[Email Limits and Guidelines](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_limits_email.htm&release=264.0.0&type=5)**  
    There are several ways to use Marketing Cloud Engagement to send email, including Email Studio, Journey Builder, SOAP API, and REST API. When you send email, there are limits that apply to throughput, file size, and data retention policies.
- **[SMS Limits and Guidelines](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_limits_sms.htm&release=264.0.0&type=5)**  
    Get to know the limits that apply to sending SMS messages in MobileStudio.
- **[Push Notification Limits and Guidelines](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_limits_push.htm&release=264.0.0&type=5)**  
    Learn about the limits that apply to creating and sending push notifications to users of your app.

#### See Also

- [Limits in Marketing Cloud Personalization (formerly Interaction Studio)](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_limits.htm&language=en_US)