---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3ccb818ec484b576db47c5b26c6397928088b0fa893d9d7f1f16d0dd1a30332
title: Update Subscriber Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_update_subscriber_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_update_subscriber_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: beb347c8aadef6c7b4010a747f4adf555984dc3ac3d8c296a6aceceef07d2e35
description: Although it is possible to update a subscriber status in Marketing Cloud Engagement, it is discouraged.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Update Subscriber Status

Although it is possible to update a subscriber status in Marketing Cloud Engagement, it is discouraged.

1. Export the subscribers and include the email address field and all required fields.
2. Add a column named Status to your import file. Populate this field with the word Unsubscribed or Active for each subscriber.
3. Import the file to your All subscribers list.
4. Select an update option.
5. Map the email address field, status field, and all required fields.
6. Complete the import process.
7. Ensure that subscribers imported as unsubscribed have been unsubscribed appropriately. Set subscribers imported with an active status to active on each list that they’ve requested to be resubscribed to.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/images/icon_warning.png)

Warning

Subscribers in an undeliverable status previously bounced an email sent from your account. Changing subscribers from undeliverable to active can result in high bounce counts in future sends.

Subscribers in an unsubscribed status previously unsubscribed from emails sent from your account. Changing subscribers from unsubscribed to active can result in high spam complaints in future sends.

When active subscribers are reimported with an active status, their bounce count is set to zero regardless of their original bounce count.