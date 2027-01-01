---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e90440a3097224aa574c4661b18ffe5946494604eeb80fce7c127a831aef8935
title: Configuration of Obligation Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_configure_obligation_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_configure_obligation_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 697094d282cf52efc59ef765c103cab6fb33592015cf8858b846d7dc1b803698
description: The CLM admin can notify your users with timely email and in-app notifications for obligations. In-app notifications are enabled by default, and you can disable email notifications. The notifications trigger when an obligation is assigned or deleted or when the obligation status or metadata is updated.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Configuration of Obligation Notifications

The CLM admin can notify your users with timely email and in-app notifications for obligations. In-app notifications are enabled by default, and you can disable email notifications. The notifications trigger when an obligation is assigned or deleted or when the obligation status or metadata is updated.

Obligation Management supports these types of notifications:

- Use the Contractual Obligations notification type to send notifications when the state of obligations associated with a contract is updated due to a change in the contract’s status.
- Use the Obligation Alerts notification type to send notifications when the obligation personas (manager and assignee) perform actions such as create, delete, and update an obligation.

- **[Manage Notification Delivery Settings for Obligations](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_manage_notification_delivery_settings_for_obligations.htm&release=264.0.0&type=5)**  
    The CLM admin can enable or disable obligation email and in-app notifications from Notification Delivery Settings. The notification is sent for all obligation status changes.