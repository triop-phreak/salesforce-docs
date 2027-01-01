---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6bcd0acb3030a158f03da9a90848b12db83f121846b03750015f818e50cd9c89
title: When to Verify or Update Trust Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/trust_notification_scenarios.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.trust_notification_scenarios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64e595fe02d468a10dcd035f9afccc5ad606e6f7b6eaeda9aba99e25cfc5eab0
description: Update or verify your Trust notifications after a sandbox refresh, if your instance is split into two, or after an org migration.
products:
  - Cross Cloud
release: "264"
---
# When to Verify or Update Trust Notifications

Update or verify your Trust notifications after a sandbox refresh, if your instance is split into two, or after an org migration.

If you need to verify or update your Trust notifications, see [Edit Trust Notifications.](https://help.salesforce.com/s/articleView?id=xcloud.edit_notifications.htm&release=264.0.0&type=5 "When you want to change the events and instances that you're notified about from Trust Status, edit your Trust notifications.")

If you need to remove your Trust notifications, see [Remove Trust Notifications.](https://help.salesforce.com/s/articleView?id=xcloud.remove_notifcations.htm&release=264.0.0&type=5 "When you don't want to receive notifications about events and instances for an existing subscription from Trust Status, remove your Trust notifications.")

## Sandbox Notifications

When your sandbox is refreshed, your Trust notifications aren’t updated automatically. After a sandbox refresh, check whether your sandbox is still on the same instance. If it isn't, update your Trust notifications to continue receiving the status updates most relevant to you.

## Instance Refreshes

Before an instance refresh, if you’re subscribed to Trust notifications for the source instance, you’re automatically signed up to Trust notifications for the destination instance. If your instance is split into two instances, you’re subscribed to both destination instances. Remove the Trust notifications that don’t apply to you.

## Org Migrations

When your org is migrated, you aren't subscribed automatically to Trust notifications for the new instance. After an org migration, verify your new instance and update your Trust notifications so that you continue receiving the status updates most relevant to you. To identify your new instance, see the [Product & Service Notifications](https://help.salesforce.com/s/articleView?id=000387296&type=1&language=en_US) communications concerning the migration or check with your administrator.