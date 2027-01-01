---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1000482ca6b57e85ad61d323ee6bd4cd7f2a6db6810fcb6ffc55f19ff765cbc0
title: Set Up an Email Domain for Shopper Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_marketing_setup_email_domain.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_marketing_setup_email_domain.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d66b921d6bc2ef6b49776a372cedf0b6c2b2b4d0340f2c3efc17d5a7799ebf4
description: Using Notifications requires a valid email address to indicate who the notification is from. You can use the default address provided by Salesforce or create an address using an authenticated B2C Commerce site domain to provide a branded experience.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Up an Email Domain for Shopper Notifications

Using Notifications requires a valid email address to indicate who the notification is from. You can use the default address provided by Salesforce or create an address using an authenticated B2C Commerce site domain to provide a branded experience.

By default, notification emails are sent from either `no-reply@101.mx.salesforce.com` or `no-reply@201.mx.salesforce.com`. If your site's domain doesn't match the active authenticated domain, emails are sent from one of the default Salesforce addresses instead.

1. To create your own from email address, in your Salesforce org, from Setup, select **Unified Messaging** | **Email** | **Authenticated Domains**.
2. Click **Add Domain** and follow the instructions to activate your domain.
3. From Setup, select **Unified Messaging** | **Email** | **Authenticated From Addresses**.
4. Click **Add From Addresses** and add the information for your address. The user name must be no-reply.
5. Click **Save**.