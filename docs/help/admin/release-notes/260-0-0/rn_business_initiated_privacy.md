---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a3ff4f02ce48e3b0d00672c0015ecf5bedfb2e0b61f61957c5c7d9a81f52a4c
title: Protect Service Reps’ Privacy in Business-Initiated Outbound Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_business_initiated_privacy.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_business_initiated_privacy.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 661817c8f8e8672b735991cad59016f5313bfc3c60681e6116a6442d30fbaf7f
description: Replace your Service reps’ first and last name with your Company Name in the disclaimer that’s sent to a Message End User the very first time that you send them a Business-Initiated Outbound message. Use this in conjunction with Aliases to ensure that reps’ private information is protected.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Protect Service Reps’ Privacy in Business-Initiated Outbound Messaging

Replace your Service reps’ first and last name with your Company Name in the disclaimer that’s sent to a Message End User the very first time that you send them a Business-Initiated Outbound message. Use this in conjunction with Aliases to ensure that reps’ private information is protected.

**Where:** This applies to Enhanced Messaging. [View required editions](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&type=5&language=en_US).

**How:** In Messaging Settings, click the name of your channel. Edit and select **Show business name as sender**. Then click **Add Language** under Messaging Consent Settings. Edit your Help Response and save your changes.

![Show business name as sender field on Messaging Settings page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_show_business_name.png)

![Help Response field on the Add or Edit Language modal.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_business_name.png)

#### See Also

- [_Salesforce Help:_ Send a Message to a Customer in an Enhanced Channel](https://help.salesforce.com/s/articleView?id=service.messaging_agent_initiated_outbound_0.htm&language=en_US)