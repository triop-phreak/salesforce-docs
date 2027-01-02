---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7d15fa141825bb72aaf26e3e5684cdd83bcfd12e689714cc462a6d3ffa0f9bd
title: E-signature Notification Settings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-notification-setting-respons.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-notification-setting-respons.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ad650eadd927852d76c9d6d00f76110412e8aa4f5197fe258ef5a0cd656c829
products:
  - Salesforce Contracts
---

# E-signature Notification Settings

E-signature notification settings.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`expirations`|[Notification ​Expiration Setting](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-notification-expiration-respons.md)|Expirations settings for notification setting.|Small, 56.0|56.0|
|`reminders`|[Notification ​Reminder Setting](https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-notification-reminder-respons.md)|Reminder settings for notification setting.|Small, 56.0|56.0|
|`useAccountDefaults`|Boolean|Indicates whether the Account defaults for notifications should be used by the envelope [ true \| false ].|Small, 56.0|56.0|

## JSON Example


```nolang

{  
   
    "useAccountDefaults": true,
    "reminders": {
        "reminderEnabled": true,
        "reminderDelay": 4,
        "reminderFrequency": 5
    },
    "expirations": {
        "expireEnabled": true,
        "expireAfter": 4,
        "expireWarn": 5
    }
    
}
```

