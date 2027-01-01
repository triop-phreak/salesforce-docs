---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f094b4670966034ca429c345e029bafeb00f6b14465429d605300f5c5093ea8b
title: Considerations and Limitations for the Data Consumption Framework for Record Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_alerts_data_consumption_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_alerts_data_consumption_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ebf4b642bc3230b571f312ae7645030042cb32609774c4ba3f31967e2421127
description: Important considerations and limitations for Data Consumption Framework for Record Alerts.
products:
  - Manufacturing
release: "264"
---
# Considerations and Limitations for the Data Consumption Framework for Record Alerts

Important considerations and limitations for Data Consumption Framework for Record Alerts.

- There’s a limit of 20 record alerts on the Alert FlexCard. When configuring the FlexCard, set the maximum number of Alerts to show as 20 or less.
- Use only one active external source to retrieve alerts from your external system—Apex Class or Data Consumption Framework. If you use both, you see duplicate alerts in the Alerts FlexCard.
- Connect API can retrieve only alerts configured in Record Alert Data Source.