---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d6f14c506e0367aff0a49b2ae52c8bf1b5c6b21d72f3a9e15727785b1ee02c13
title: MailChimp API Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_streams_api_connect_mailchimp.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_streams_api_connect_mailchimp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c29be4b7cebcc804cc0372ddf780e05b3e8a6f1b9d69d61cb6eadc417f3dd8c5
description: MailChimp API Connector.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MailChimp API Connector

MailChimp API Connector.

- Channel: Email Marketing
- Data Lagging: 1 Day

## Prerequisites

Valid username and password.

## Details

- The data retrieved in the first run includes campaigns sent between the specified date range, and 30 days before that date range's start date.
- In following retrievals, data updates always include campaigns sent in the last 30 days.
- Measurements' data aggregate starting from the Stream's creation date, meaning that the first data date will be the stream's creation date.
- All the Measurements retrieved in the connector are LIFETIME Measurements.
- The connector only retrieves campaign level data.
- The connector retrieves Email Recipient Key & Name and the Email Recipients List fields. However, Email Recipient Key and Name are populated with default values concatenated with the Email Recipients List value.