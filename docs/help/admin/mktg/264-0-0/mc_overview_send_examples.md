---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e51640599de54ffa34d005014b27f57ca38daf640deb36ee10e0c40bb1adc317
title: Tokenized Send Examples for Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_send_examples.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_send_examples.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da91f93b8aad65f25db2ad4a8a6a358837a95fe915fbd9ab43088235d41e4622
description: View examples of Email Send and MobileConnect Send and Stop in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Tokenized Send Examples for Marketing Cloud Engagement

View examples of Email Send and MobileConnect Send and Stop in Marketing Cloud Engagement.

## Email Send

This example demonstrates an email send using Tokenized Sending in Marketing Cloud Engagement.

![Tokenized Sending Email Send](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mc_overview_ts_email_flow.png)

(1) Contact information is stored in the customer data warehouse.

(2) Tokens are imported before a send.

(3) User initiates a send. Content building occurs now.

(4) Marketing Cloud Engagement initiates a call to the customer data warehouse for contact information.

(5) Customer data warehouse returns contact information.

(6) Marketing Cloud Engagement uses returned contact information for send.

## MobileConnect Send

This example demonstrates using Tokenized Sending for a MobileConnect Send in Marketing Cloud Engagement.

![MobileConnect Send Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mc_overview_ts_smsmt_flow.png)

(1) Contact information is stored in the customer data warehouse.

(2) Tokens are imported before a send.

(3) User initiates a send. Content building occurs now.

(4) Marketing Cloud Engagement initiates a call to the customer data warehouse for contact information.

(5) Customer data warehouse returns contact information.

(6) Marketing Cloud Engagement uses returned contact information for send.

## MobileConnect STOP

This example demonstrates Tokenized Sending for a MobileConnect STOP request in Marketing Cloud Engagement.

![Tokenized Sending MobileConnect STOP](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/mc_marketing_cloud_overview/images/mc_overview_ts_smsmo_flow.png)

(1) Contact sends a STOP SMS message.

(2) Marketing Cloud Engagement initiates a call to the customer data warehouse with the mobile number used to send the STOP message.

(3) Customer data warehouse returns a token value.

(4) Marketing Cloud Engagement receives the token value linked to the mobile number.

(5) The contact record is updated if available. If no token is returned, Marketing Cloud Engagement stores the value for customer review.