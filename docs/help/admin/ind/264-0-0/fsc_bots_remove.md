---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2dea3a1dfeaca0af05b3d2f64efe958c9bb10616fa26764605cd0c6a9bb5e6b
title: Considerations for Removing Einstein Bots for Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_bots_remove.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_bots_remove.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e57475adaee426522f9257ffa250649db7b1ad37798691515c0e48da308633f7
description: Before removing the Einstein Bots for Financial Services Cloud package, you must revoke the permission sets assigned to the bot. Also, you must undo the configuration that determines the name of the chat button in the landing page.
products:
  - Financial Services
release: "264"
---
# Considerations for Removing Einstein Bots for Financial Services Cloud

Before removing the Einstein Bots for Financial Services Cloud package, you must revoke the permission sets assigned to the bot. Also, you must undo the configuration that determines the name of the chat button in the landing page.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important Be sure to complete the steps described in this topic _before_ removing the bot package.

To remove the bot package, follow the instructions in [Uninstall a Managed Package](https://help.salesforce.com/s/articleView?id=xcloud.distribution_uninstalling_packages.htm&type=5&language=en_US).

1. In your Salesforce org, from the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/resources-global/_corporate/images/app_launcher_icon.png)), find and open **FSC Einstein Bots Manager**.
2. On the Getting Started tab, in the Data Setup section, click **Revoke PermSet Assignment**, and follow the on-screen instructions.
3. In Salesforce Classic, from Setup, search for Chat Buttons and Automated Invitations in the Quick Find box, and click **Chat Buttons and Automated Invitations**.
4. Select **Chat Button for Einstein FSC Bots**, and click **Edit**.
5. In the Einstein Bots Settings section, clear the Einstein Bots Configuration field.
6. Save your changes.