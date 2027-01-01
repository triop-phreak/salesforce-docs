---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 673d11677c37f3e508c99066a96d87a847c5bc06b5d21510a0bd25a4fb539c25
title: Set Up the Record Alert Data Source
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/record_alerts_data_source.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.record_alerts_data_source.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed174cb1d668ce6186f57de1a985058d9200c6a634c23398e2b97db03ee83af9
description: If you're including alerts from data in an external system, work with your developer to create an Apex class that makes those alerts available to Record Alerts. Then configure the Record Alert Data Source in Record Alert Settings to reference the Apex class.
products:
  - Manufacturing
release: "264"
---
# Set Up the Record Alert Data Source

If you're including alerts from data in an external system, work with your developer to create an Apex class that makes those alerts available to Record Alerts. Then configure the Record Alert Data Source in Record Alert Settings to reference the Apex class.

The snooze and dismiss actions for external system alerts are available only if the external system has an API that supports snooze and dismiss.

1. From Setup, in the Quick Find box, enter Record Alert, then select **Record Alert Data Source**.
2. Click **New Record Alert Data Source**.
3. Enter a label and data source name.
4. For Apex Class, select the one that stores alerts external to Salesforce.
5. Select **Is Active**.
6. For Type, select **APEX**.
7. Save your changes.

![Record alert data source](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-record_alerts-264-0-0-production-enus/6a47dcc1-7428-40ee-ac0e-477f5d751dd1/record_alerts/images/record_alerts_data_source.png)