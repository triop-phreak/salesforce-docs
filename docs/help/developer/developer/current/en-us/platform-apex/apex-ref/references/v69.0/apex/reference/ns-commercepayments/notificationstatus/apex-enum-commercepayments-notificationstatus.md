---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fa7fa41b855fac5f9b1c4e71c91ca1571806fd58b923560b214e5cd05640a64
title: NotificationStatus Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/notificationstatus/apex-enum-commercepayments-notificationstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-commercepayments-notificationstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e548ae9e7ae1127e9d1f0f3881ab98446412b917c3530d7f5d8e6cc0350c8791
products:
  - Salesforce Platform
---

# NotificationStatus Enum

Shows whether the payments platform successfully received the notification from the gateway.

## Usage

When the gateway sends a notification for a payment request, the payments platform delegates the notification request to the gateway adapter. First, the adapter evaluates the signature from the notification request. If the signature is valid, the adapter builds a notification object to store information about the notification. During this process, the adapter sets the `NotificationStatus` to `Failed` or `Success` based on information from the notification request.

## Enum Values

The following are the values of the `commercepayments.NotificationStatus` enum.

|Value|Description|
|-----|-----------|
|`Failed`|The payments platform couldn’t receive the notification due to an error.|
|`Success`|The payments platform received the notification.|

