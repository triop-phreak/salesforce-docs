---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95b07f0c7366d75ebdcb4e7458a3129afb238e89fd7ab5aedc913fdcead38cc8
title: Envelope Notification Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-envelope-send-notification-reques.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-envelope-send-notification-reques.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5982ebc229f24aac0a289b0bd45e5493f02bc5aebf69e170b5bb65c2133603dc
products:
  - Salesforce Contracts
---

# Envelope Notification Input

Input to get notification information for e-signature.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`expirations`|[Envelope Send Notification​Expirations Request](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-envelope-send-notification-expirations-reques.md)|Expiration settings.|Optional|56.0|
|`reminders`|[Envelope Send Notification ​Reminders Request](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-envelope-send-notification-reminders-reques.md)|Reminder settings.|Optional|56.0|
|`useAccountDefaults`|Boolean|Indicates whether or not the account defaults for notifications must be used by the envelope [ true \| false ].|Optional|56.0|

