---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ae302d4f783299a38ad97d18619334e9b4202c2330eb52b72492441634c9c45
title: Lightning Sync Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_admin_security_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_security_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a743fbafc072deb5d4210d9040ea17e3c4105b01ccbaca902bc75284cb15dc55
description: Review the transactions made by Lightning Sync in response to the work your users complete in Salesforce, and the order in which they occur.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Lightning Sync Transactions

Review the transactions made by Lightning Sync in response to the work your users complete in Salesforce, and the order in which they occur.

Lightning Sync initiates communication between Salesforce and your mail service asynchronously, so that the sync process doesn’t slow down the users’ intended Salesforce transaction.

- Changes made from Salesforce are queued for transmission to the email service.
- Changes made from the email service are retrieved by a periodic polling mechanism.

When contacts or events are synced to the opposite system, Lightning Sync impersonates the user who created or updated the original item. This behavior preserves accurate data on the items’ last update.

For specific transaction details, review these scenarios.

## Sync Contacts from Salesforce to Email Service

1. User creates a contact.
2. Asynchronous job is enqueued to sync the transaction. Lightning Sync:
    1. Determines which users who are configured for sync should sync the contact.
    2. Checks whether contact meets sync filters.
    3. Calls the email service to see whether the contact exists.
        1. If it does exist, the contact is updated in the email service.
        2. If the contact doesn’t exist, Lightning Sync calls the email service to create the contact.
    4. Matching contacts are mapped between Salesforce and the email service for future syncing.

## Sync Events from Salesforce to Email Service

1. User creates an event.
2. Lightning Sync checks whether the user is set up to sync events.
3. Asynchronous job is enqueued to sync the transaction.
    1. Lightning Sync checks whether the event meets sync filters.
    2. Lightning Sync calls the email service to see whether the event exists.
        1. If it does exist, the event is updated in the email service.
        2. If the event doesn’t exist, Lightning Sync calls the email service to create the event.
    3. Matching events are mapped between Salesforce and the email service for future syncing.

## Sync Event Deletion from Salesforce to Email Service

1. User deletes an event.
2. Lightning Sync checks whether the record has been mapped to an event in the email service.
3. Lightning Sync checks whether the user is set up to have deleted events automatically removed from the other system.
4. If mapped to an event, asynchronous job is enqueued. Lightning Sync calls the mail service to delete the event.

## Sync Contact or Event Creation, Update, or Deletion from Email Service to Salesforce

Lightning Sync runs a job for all syncing users semi-continuously. The number of syncing users impacts job frequency.

1. Lightning Sync checks whether contacts or events were created or updated, or whether events were deleted from the email service.
    1. Lightning Sync checks for matched items to update. If items are discovered to have no match, new records are created in Salesforce.
    2. For deleted events, Lightning Sync checks whether users are set up to have deleted events automatically removed from the opposite system. If so, the event is deleted from Salesforce.