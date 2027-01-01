---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9984d3127972330684f743391cbf5537d27ccd6ff0f3c5afacf35ddde546e594
title: Troubleshoot Synced Sharing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/troubleshoot_synced_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.troubleshoot_synced_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d05152014d0a9ecbc460c5f932d98f390d76f31b8e646def3dfeb1598eff2927
description: Synced Sharing can be complex, which means it’s sometimes difficult to know where document access went wrong when you or your users encounter unexpected results.
products:
  - Quip
  - Cross Cloud
release: "264"
---
# Troubleshoot Synced Sharing

Synced Sharing can be complex, which means it’s sometimes difficult to know where document access went wrong when you or your users encounter unexpected results.

If something goes wrong with Synced Sharing, try some of these troubleshooting options to address common issues:

## If a linked document is in a shared folder and Synced Sharing is enabled, does @everyone notify all folder members?

Users who have viewed, commented on, or edited a document in a shared folder are notified when @mentions are used in that document.

## Does Synced Sharing apply to Quip files in the Files component or Notes and Attachments component?

Synced Sharing is enabled only for files attached to the Quip Associated Documents component.

## If Restrict Synced Sharing Access is enabled, can users still become permanent document members?

The Restrict Synced Sharing Access setting stops users from becoming permanent document members through Synced Sharing. However, if user A with Full Access to the document directly shares the document with user B, then user B becomes a permanent document member.

## If a user accesses a document via Synced Sharing and Restrict Synced Sharing Access is enabled, can that user be @mentioned in the document?

Users who are permanent document members or who can access a document via Synced Sharing and have viewed the document can be @mentioned.

## If Synced Sharing is enabled, but a user with access to the record can’t open a linked document, how can I troubleshoot?

- To access documents linked to a Salesforce record, the user must complete the Quip and Salesforce connection.
- Make sure that the user has connected a Salesforce org to their Quip site.

## If Synced Sharing is enabled and the Copy Document action is used in Flow Builder to create a document from a template, do users with access to the record have access to the newly created document?

For Synced Sharing to come into effect on the new document, you must link that document to the Quip Associated Documents component. You can do this via automation by adding the Attach Document to Record action to your flows or processes.