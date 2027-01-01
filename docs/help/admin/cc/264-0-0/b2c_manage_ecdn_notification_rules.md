---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a41bfd444741cd8b026b5bb464d0c8d46c5b9ce0e5eae36d10f524ea5819852d
title: Manage Notification Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_manage_ecdn_notification_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_manage_ecdn_notification_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 060c277dda88d313042169c0a721dee9d7ef48030f2928a25a1a81719674d80a
description: Pause, resume, edit, or delete the eCDN notification rules that target a zone on your B2C Commerce storefront. The Notifications table shows every rule that targets the current zone, along with the destination it delivers to, the full zone list, and an Enabled toggle.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Manage Notification Rules

Pause, resume, edit, or delete the eCDN notification rules that target a zone on your B2C Commerce storefront. The Notifications table shows every rule that targets the current zone, along with the destination it delivers to, the full zone list, and an Enabled toggle.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

To create the rules that appear in this table, see [Create a Notification Rule](https://help.salesforce.com/s/articleView?id=cc.b2c_create_ecdn_notification_rule.htm&release=264.0.0&type=5 "Create a notification rule to bind a webhook destination to one or more eCDN zones for your B2C Commerce storefront and control whether delivery is enabled. Toggling a rule off pauses delivery without deleting the rule.").

![Notifications table showing a notification rule Slack Webhook - Logpush Job Alert with zone list and Enabled toggle, with actions menu expanded displaying Edit and Delete options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_configure_zone_notifications_actions_menu.png)

1. On the **Notifications** tab, find the rule you want to manage in the Notifications table.
2. To pause or resume delivery without losing the rule, flip the **Enabled** switch on the row.
3. To change the destination, zone selection, or enabled state, open the row's actions menu and select **Edit**.
4. To remove the rule entirely, open the row's actions menu, select **Delete**, and confirm.
    
    Deletion asks for explicit confirmation because it can't be undone. If you only want to mute the rule temporarily, use the **Enabled** toggle instead.
    
    ![Delete confirmation dialog with message Are you sure you want to delete the notification Slack Webhook - Logpush Job Alert? This action can't be undone, with Cancel and OK buttons](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_configure_zone_notifications_delete_confirmation.png)