---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6df02801041acba47024da85a7220caa0b481568ba65212d748e993a7a480c76
title: Install a Shopper Notification Channel Flow and Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_marketing_install_flow_and_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_marketing_install_flow_and_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e51d11c0e41a983e9c8698dcbec518486ae3ac0911298a4b51e3cd1572e4c37
description: Channel settings vary by notification type. For example, the channel settings for Abandoned Cart Notification are different from the settings for Post Order Notification. Specify the channels to use for your B2C Commerce storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Install a Shopper Notification Channel Flow and Template

Channel settings vary by notification type. For example, the channel settings for Abandoned Cart Notification are different from the settings for Post Order Notification. Specify the channels to use for your B2C Commerce storefront.

1. In the B2C Commerce navigation sidebar, select **Merchant Tools** | **Site** | **Online Marketing** | **Notifications**.
2. In a notification tile, click **Get Started**.
3. If you're setting up the Abandoned Cart notification, click **Add Details**.
    1. Enter your site's shopping cart URL.
        
        After you enable channels and want to change this URL, you must change it in the channel template.
    2. If you've enabled Personalization and want to include personalized recommendations in the notification, select **Include recommendations in email notifications**.
    3. Click **Enable Channels**.
4. For each channel that you want to use, select **Install flow and template**.
5. Configure the settings for each channel.
6. Click **Save**.