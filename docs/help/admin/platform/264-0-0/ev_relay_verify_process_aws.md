---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bcf27de2d30094745f1462c51fab3cd040ff44136387653a04b41db57051b80
title: Verify and Process Events in EventBridge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ev_relay_verify_process_aws.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ev_relay_verify_process_aws.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5acaded0feaabfeab5d7c8ebd1c983297eca4d286979630aea6354d693340a2f
description: Verify receiving events in EventBridge and process them with AWS services.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Verify and Process Events in EventBridge

Verify receiving events in EventBridge and process them with AWS services.

- **[Create an EventBridge Rule for Logging Events in a CloudWatch Log](https://help.salesforce.com/s/articleView?id=platform.ev_relay_verify_connection.htm&release=264.0.0&type=5)**  
    To test the connection between Salesforce and AWS and ensure that the event messages are received in EventBridge, add a CloudWatch log as a target of a rule. Incoming event messages from Salesforce are logged in CloudWatch.
- **[Verify Receiving Events in CloudWatch](https://help.salesforce.com/s/articleView?id=platform.ev_relay_test_receiving_events.htm&release=264.0.0&type=5)**  
    Verify that events sent from Salesforce are received in EventBridge using a CloudWatch log.
- **[Processing Events with AWS Services](https://help.salesforce.com/s/articleView?id=platform.ev_relay_process_events_aws.htm&release=264.0.0&type=5)**  
    After receiving the events in EventBridge, you can process them with AWS using rules, or you can send them to third-party and SaaS integrations using API destinations.