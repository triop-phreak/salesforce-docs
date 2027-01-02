---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bdf4580c75dd9ab71694d1c31494ab9f226c8cc66a2904646bcc3680e82eca5
title: Envelope Notification Expiration Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-envelope-send-notification-expirations-reques.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-envelope-send-notification-expirations-reques.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 468c549ddf500220c45a72ff5ca5a614baff6cd376c9b9967351a4e9c3a78c7c
products:
  - Salesforce Contracts
---

# Envelope Notification Expiration Input

Input to get notification expiration information.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`expireAfter`|String|An integer specifying the number of days that a sent envelope remains active before it expires.|Optional|56.0|
|`expireEnabled`|String|Indicates whether or not the envelope is no longer available for signing after the specified number of days after it was sent.|Optional|56.0|
|`expireWarn`|String|Integer that specifying the number of days before the envelope expires that an expiration warning email is sent to the recipient; if set to 0 (zero), no warning email is sent.|Optional|56.0|

