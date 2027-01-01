---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af86b2bf9a9bb4281be9706b59d0ea276936d26fb3a6dfdbb901b0716c031df3
title: Create an SMS Send Logging Data Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_create_sms_sendlogging_de.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_sms_sendlogging_de.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b9a1dbf484b7fb9cbe04d11b5247375d10302a3782f3512ad886d3f3f93a2c0
description: Create a data extension in Email Studio to store SMS send log data.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create an SMS Send Logging Data Extension

Create a data extension in Email Studio to store SMS send log data.

1. Click **Subscribers**.
2. Click **Data Extensions**.
3. Click **Create From Template**.
4. Select the checkbox for **SmsSendLog template**.
5. Click **Select**.
6. Enter the name, external key, and description for this data extension.
7. Leave the checkbox next to **Used for Sending** unchecked.
8. Create more fields for list attributes or data extension fields you would like to record in the send logging data extension.
9. Select the **Use Data Retention** feature if desired.
10. Click **Save**.

#### See Also

- [Send Logging Best Practices and Tips](https://help.salesforce.com/s/articleView?id=mktg.mc_es_send_logging_best_practices.htm&release=264.0.0&type=5 "Here’s a list of best practices for send logging in Marketing Cloud Engagement. Follow all general data extension best practices for send logging data extensions as well.")