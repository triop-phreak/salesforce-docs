---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bfcbfbf5547afa040198741bed81d84f9a756084a30e924ba9796159d9ba176
title: Set Up The Trigger for Email Notification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_the_trigger_for_email_notification_378626.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_the_trigger_for_email_notification_378626.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46f41c681fc703185606373097659d6dcb181044562a5854899df0f7789ea077
description: You set up a a trigger for the Vlocity Contract Service Log object.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up The Trigger for Email Notification

You set up a a trigger for the **Vlocity Contract Service Log** object.

1. Click the Setup gear icon, and select **Developer Console**.
2. Choose File > New > Apex Trigger.
3. For **Name**, enter VlocityContractServiceLogTrigger.
4. For **sObject**, choose **<namespace>\_VlocityContractServiceLog\_\_c**.
5. Click **Submit**.
6. Copy and paste the sample code from the example, and modify it accordingly.