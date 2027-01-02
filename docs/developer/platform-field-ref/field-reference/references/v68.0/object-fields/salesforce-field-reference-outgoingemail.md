---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cbba6943f9c492ea4a4f2021b1618dd5571e20f3f63ee969deeb2f6453adfcd
title: OutgoingEmail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-outgoingemail.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-outgoingemail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf73a1ef5e0b62429d74172df092f5e5663eaedd05e35592f89dfc0c55be9ebd
products:
  - Salesforce Platform
---

# OutgoingEmail

For internal use only.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [OutgoingEmail](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_outgoingemail.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BccAddress`|BCC|string| |4000| | |
|`CcAddress`|CC|string| |4000| | |
|`EmailTemplateId`|Email Template ID|reference| |18| | |
|`ExternalId`|External ID|string| |255| | |
|`HtmlBody`|HTML Body|textarea| |128000| | |
|`Id`|Outgoing Email ID|id| |18| | |
|`InReplyTo`|In-Reply-To|string| |4000| | |
|`MessageId`|Message Id|string| |4000| | |
|`References`|References|string| |4000| | |
|`RelatedToId`|Related To ID|reference| |18| | |
|`Subject`|Subject|string| |3000| | |
|`TextBody`|Text Body|textarea| |128000| | |
|`ToAddress`|To|string| |4000| | |
|`ValidatedFromAddress`|From|picklist| |255| | |
|`WhoId`|Name ID|reference| |18| | |

