---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4e74de31c2cd42b4a9d162e2a44bb2b12f84e08de2cddcffe3cb9d97fa43143
title: "Approvals: What’s Different or Not Available in the Salesforce Mobile App"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/limits_mobile_sf1_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.limits_mobile_sf1_approvals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 25d550a2495c6e326bb3886371302c6a83b64d61de88260e8a797bc175d54d73
description: Learn the differences between the Salesforce desktop site and the Salesforce mobile app.
products:
  - Mobile App Mobile App Mobile App
  - Cross Cloud Cross Cloud Cross Cloud
release: "264"
---
# Approvals: What’s Different or Not Available in the Salesforce Mobile App

Learn the differences between the Salesforce desktop site and the Salesforce mobile app.

## Approval Responses

You can’t unlock a record that’s locked for approval.

## Salesforce Mobile App Notifications for Approval Requests

- Notifications for approval requests aren’t sent to queues or delegates. For each approval step involving a queue, add individual users as assigned approvers, so those individuals can receive the approval request notifications in the mobile app. To have both queues and individual users as assigned approvers, select **Automatically assign to approver(s)** instead of **Automatically assign to queue** in the approval step.
- Notifications for approval requests are sent only to users who have access to the record being approved. Assigned approvers who don’t have record access can receive email approval notifications, but they can’t complete the approval request until someone grants record access.

## Approvals in Chatter

In the Salesforce mobile app, you can’t respond to approval requests from Chatter. To respond to approval requests, go to the Approvals navigation item.

## Approval Comments

- The Salesforce mobile app prompts you for comments after you tap Approve or Reject.
- The Approval History related list displays truncated comments. To see the full comment for a given approval instance, tap the instance, then tap **Comments**.

## Approval History Related List

- The Approval History related list doesn’t include the Submit for Approval button.
- When working with approvals in Experience Cloud sites, role-based external users can see and take action from the Approval History related list, but they can’t submit requests for approval.