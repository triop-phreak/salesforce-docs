---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 491d068e9a1a2aaff2ad1184145cad726466f2c0ff5ffe2c2c331ef981f7c537
title: SecurityHealthCheckAlertRecipient
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-securityhealthcheckalertrecipient.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-securityhealthcheckalertrecipient.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e96322bfa2f3eb449cff38baa66bda9c99ad8e5d04c8227fce7ed8cb9c1d8dd9
products:
  - Salesforce Platform
---

# SecurityHealthCheckAlertRecipient

Represents a recipient configuration for Security Health Check alerts. Use this object to manage who receives Security Health Check notifications and how they are delivered.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SecurityHealthCheckAlertRecipient](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_securityhealthcheckalertrecipient.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`Id`|Security Health Check Alert Recipient ID|id| |18| | |
|`IsAdminNotifyEnabled`|Admin Notification Enabled|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Name`|Security Health Check Alert Recipient Name|string| |255| | |
|`NotificationType`|Notification Type|string| |32| | |
|`RecipientEmails`|Recipient Emails|textarea| |32000| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

