---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55859492335a60db52d9918917c194df1ca21035bdfdbfa4aab632763f11519b
title: EmailServicesFunction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-emailservicesfunction.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-emailservicesfunction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7997ab5d4668067b17dc83f3897c7d11e47cad516b2d0ad6e2bc50a8370bfdb8
products:
  - Salesforce Platform
---

# EmailServicesFunction

An email service.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EmailServicesFunction](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_emailservicesfunction.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AddressInactiveAction`|Deactivated Email Address Action|picklist| |40| | |
|`ApexClassId`|Class ID|reference| |18| | |
|`AttachmentOption`|Accept Attachments|picklist| |40| | |
|`AuthenticationFailureAction`|Unauthenticated sender action|picklist| |40| | |
|`AuthorizationFailureAction`|Unauthorized sender action|picklist| |40| | |
|`AuthorizedSenders`|Accept Email From|textarea| |4000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`ErrorRoutingAddress`|Route Error Emails to This Email Address|email| |270| | |
|`FunctionInactiveAction`|Deactivated Email Service Action|picklist| |40| | |
|`FunctionName`|Email Service Name|string| |64| | |
|`Id`|Email Service ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsAuthenticationRequired`|Advanced Email Security Settings|boolean| | | | |
|`IsErrorRoutingEnabled`|Enable Error Routing|boolean| | | | |
|`IsTextAttachmentsAsBinary`|Convert Text Attachments to Binary Attachments|boolean| | | | |
|`IsTlsRequired`|TLS Required|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`OverLimitAction`|Over email rate limit action|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

