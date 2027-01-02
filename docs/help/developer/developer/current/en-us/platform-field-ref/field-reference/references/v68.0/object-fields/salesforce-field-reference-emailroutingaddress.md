---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec7da484c53c255605a35593b5fd791f63cbba6a6e60240c65d8505f2483cd04
title: EmailRoutingAddress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-emailroutingaddress.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-emailroutingaddress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2e57cd27b9af538aa6adabb075e0f9795adf9e1c7a7344ee74663070041d4f2
products:
  - Salesforce Platform
---

# EmailRoutingAddress

An email address used for Email-to-Case. Email routing addresses store a unique email services address provided by Salesforce and configuration options for emails received by this address.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EmailRoutingAddress](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_emailroutingaddress.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Address`|Email Address|email| |270| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EmailServicesAddressId`|Email Services Address ID|reference| |18| | |
|`Id`|EmailRoutingAddress ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PersonalName`|Routing Name|string| |300| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

