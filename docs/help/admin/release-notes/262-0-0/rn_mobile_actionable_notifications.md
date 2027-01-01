---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9086532781d92e8ac09df9d189edb4930dad3ddfe5e59902a801bc6c201c324
title: Complete Tasks Directly from Custom Phone Notifications (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_mobile_actionable_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mobile_actionable_notifications.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0598d0af77eed922e987911d574292afe45dce2964c5050aebef967eaa32a471
description: Improve user productivity by adding buttons to custom push notifications. With actionable notifications, users can react to business changes in real time without leaving their mobile device’s notification center or lock screen. For example, a user can accept a lead, approve a discount, or snooze a task for later, all with a single tap.
products:
  - Cross Cloud
release: "262"
---
# Complete Tasks Directly from Custom Phone Notifications (Generally Available)

Improve user productivity by adding buttons to custom push notifications. With actionable notifications, users can react to business changes in real time without leaving their mobile device’s notification center or lock screen. For example, a user can accept a lead, approve a discount, or snooze a task for later, all with a single tap.

**Where:** This change applies to the Salesforce mobile app for iOS and Android on phones and tablets in all editions, except Database.com.

**How:** In Setup, search for and select Notification Builder. Create or edit a custom notification type.

With general availability, we’ve made several enhancements to help you scale and customize your mobile alerts. You can now package actionable notifications into first-generation (1GP) and second-generation (2GP) managed packages. When a package is installed in a new org, the notification settings are read-only to ensure a consistent experience. To give developers more flexibility, notifications can now be sent via Apex triggers in addition to Flow and the REST API.

The setup experience is also improved, allowing you to reorder actions within a group and click the Apex class name hyperlink to navigate directly to your code. Additionally, the number of action groups per notification type is now configurable, allowing you to define up to three distinct groups to better suit your business needs.