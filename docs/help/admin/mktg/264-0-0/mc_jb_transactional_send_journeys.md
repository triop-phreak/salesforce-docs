---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07e5cd6aa98633de398e397b1f40d1ce52c513e42886a8d12382a112ae23b007
title: Transactional Send Journeys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_transactional_send_journeys.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_transactional_send_journeys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 761dc970ad589cd35e3f56462e8f158186d54b5aadf38b7496b9a3802a59f9a8
description: Transactional Send journeys enable you to create and manage transactional API messages in the same Journey Builder workspace used to manage Single Send and Multi-Step journeys. This journey type allows non-technical users to configure a Transactional API entry source without assistance from a developer. You can also monitor journey performance, such as error counts and queue depth, from the Journeys Dashboard.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Transactional Send Journeys

Transactional Send journeys enable you to create and manage transactional API messages in the same Journey Builder workspace used to manage Single Send and Multi-Step journeys. This journey type allows non-technical users to configure a Transactional API entry source without assistance from a developer. You can also monitor journey performance, such as error counts and queue depth, from the Journeys Dashboard.

Use a Transactional Send journey to trigger a single message to contacts when they take a specific action. Here are two examples. For more information, see [Get Started with Transactional Messaging API](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/transactional-messaging-get-started.html).

![Use Case: Services](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Use Case: Services

Renee is the membership renewal manager for a curated beauty products subscription box. She creates a Journey for password resets collaborating with the login development team.

![Use Case: Retail](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_example.png)

Use Case: Retail

Chris is the customer service manager for a large online retailer. They create a journey that sends a confirmation of a purchase when a customer places an order. Because they have Event Notification Service enabled, they receive a notification if a message bounces.

- **[Create a Transactional Send Journey](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_create_transactional_journey.htm&release=264.0.0&type=5)**  
    Use the Transactional Send feature in Journey Builder to create messages triggered by the Transactional Send API
- **[Clear a Transactional Send Journey Queue](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_clear_transactional_journey_queue.htm&release=264.0.0&type=5)**  
    You can clear a Transactional Send Journey queue when messages in a paused or errored journey are outdated and no longer eligible for delivery.
- **[Update an Email Activity in a Transactional Send Journey](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_email_in_transactional_send.htm&release=264.0.0&type=5)**  
    Follow these steps to update an email message in a Transactional Send Journey.

#### See Also

- [Event Notification Service](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_ens.htm&language=en_US)