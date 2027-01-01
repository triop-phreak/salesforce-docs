---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d29fe7e3f060dddfd0d37a73ca3993f6c2cd6b0cda8dbd8b9155ef096f0e1245
title: Types of Notifications in Care Coordination for Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_care_coordination_for_slack_regular_and_critical_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_care_coordination_for_slack_regular_and_critical_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 432ce5b2eff3d9dd6aee9f887988248927bac3dcbb60e13d0d62ebb6d4fbdab5
description: Care coordinators receive Slack notifications when certain patient records are created or updated. Most notifications are delivered to the Care Coordination for Slack app in its Messages tab. However, to make sure that your care coordinators arenFixed’t overwhelmed with notifications, we’re also introducing the concept of critical notifications.
products:
  - Health
release: "264"
---
# Types of Notifications in Care Coordination for Slack

Care coordinators receive Slack notifications when certain patient records are created or updated. Most notifications are delivered to the Care Coordination for Slack app in its Messages tab. However, to make sure that your care coordinators arenFixed’t overwhelmed with notifications, we’re also introducing the concept of critical notifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions of Health Cloud</td></tr></tbody></table>

Critical notifications are for changes that are of a higher value to your care coordinators. For instance, a care coordinator is likely to be more concerned about a new allergy that’s recorded for their patient than perhaps a new care determinant.

You can set up dedicated channels for each of your care coordinators. However, you can only create a single critical notifications channel for each user. And you don’t have to worry about data security—only the care coordinator who you created the channel for can see the contents of that channel. No other user in your organization can see the notifications sent to someone else’s critical notifications channel—not even the admin.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note If you don’t set up a critical notifications channel for a care coordinator, that care coordinator doesn’t get notified when critical updates happen in their patients’ health records.

Notifications are sent to your users using autolaunched flows. Here are the notifications we support by default.

   
| Notification Type | Trigger Condition | Classification | Flow Name |
| --- | --- | --- | --- |
| Updated Care Plan | The status of a case record, with the Care Plan record type, is changed to Escalated. | Regular | Notify Care Coordinators of Care Plan Updates |
| New Care Determinant | A new care determinant record is created. | Regular | Notify Care Coordinators of New Care Determinant |
| New Allergy Intolerance | New allergy intolerance record is created. | Critical | Send Critical Notifications for New Allergy Intolerance |
| New Health Condition | New health condition record is created. | Critical | Send Critical Notifications for New Health Condition |

To send more types of notifications to your care coordinators, configure your own custom notifications.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Notifications are classified as regular or critical at the org level. You can’t classify a notification as regular for one care coordinator and critical for another. Consult with your stakeholders before you create custom notifications and classify them as regular or critical.