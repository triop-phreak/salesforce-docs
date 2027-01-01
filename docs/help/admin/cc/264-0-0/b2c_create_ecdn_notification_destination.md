---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbaea6a36f6c6ce2ada59b9821c73acdbef7a3e7c2642136d44702c11d210fae
title: Create a Notification Destination
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_ecdn_notification_destination.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_ecdn_notification_destination.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72b774a12a174b6bb7ad18ce49d6b45becf0a3cb4d11b45065de27a2534b1f1b
description: Register a webhook destination that receives eCDN notification payloads for your B2C Commerce storefront, such as a Slack incoming webhook or a custom HTTPS endpoint. A destination is reusable across multiple notification rules and across zones.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Notification Destination

Register a webhook destination that receives eCDN notification payloads for your B2C Commerce storefront, such as a Slack incoming webhook or a custom HTTPS endpoint. A destination is reusable across multiple notification rules and across zones.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

A destination is a single webhook endpoint that the eCDN sends notification payloads to. B2C Commerce sends a JSON body to the URL you register. What happens to that payload (Slack message, ticket, alert) is up to the receiving system. For an overview of how destinations and notification rules work together, see [eCDN Zone Notifications](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_zone_notifications.htm&release=264.0.0&type=5 "Get notified when eCDN events on your B2C Commerce storefront that matter to you happen, such as a Logpush job failure on a PCI-bound zone, a security incident, or a configuration change, without having to watch dashboards. The Notifications tab on the Configure Zone screen lets you configure webhook destinations and wire them up to one or more zones.").

Each destination uses these fields.

- **Name** (required): Human-readable destination label shown in notification rules and lists.
- **URL** (required): Webhook URL. The value must start with `http://` or `https://`. Use HTTPS for sensitive traffic.
- **Secret** (optional): Shared secret used to sign the request body so that your receiver can verify the source and integrity of each request.

1. In Business Manager, click the App Launcher, then select **Administration** | **Sites** | **Embedded CDN Settings**.
2. Locate the zone you want to configure, and select **Configure Zone** from the actions menu.
3. Click the **Notifications** tab.
4. In the **Destinations** section, click **New Destination**.
    
    The Create Webhook screen opens.
    
    ![Create Webhook dialog showing Name field with NewWebhook entered, URL field with webhooks entered, and Secret optional field with placeholder text](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_configure_zone_notifications_create_webhook.png)
5. Enter a **Name**.
    
    The name is the label that appears in the Webhook dropdown when you create a notification rule.
6. Enter a **URL**.
    
    The field accepts only valid HTTP or HTTPS URLs. If the URL is malformed, the field shows an inline error and the form blocks the save until you correct it.
7. (Optional) Enter a **Secret**.
    
    The eCDN uses this value to sign request bodies. Configure your receiver to verify the signature before it trusts the payload.
8. Click **Save**.

The destination appears in the Destinations table with the status Active. You can select the same destination in multiple notification rules and across multiple zones.

To deliver events to this destination, create a notification rule. See [Create a Notification Rule](https://help.salesforce.com/s/articleView?id=cc.b2c_create_ecdn_notification_rule.htm&release=264.0.0&type=5 "Create a notification rule to bind a webhook destination to one or more eCDN zones for your B2C Commerce storefront and control whether delivery is enabled. Toggling a rule off pauses delivery without deleting the rule.").