---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c77fe4db08b886c2958387df46651d2fba0cd5556dc7dba1e8e458cf8693b88
title: MailmergeTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mailmergetemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mailmergetemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f265c1df2708f61efe98dfe9beef51589439ba4cb701357eb228f6d2f583e259
products:
  - Salesforce Platform
---

# MailmergeTemplate

Represents a mail merge template (a Microsoft Word document) used for performing mail merges for your organization.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MailmergeTemplate](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_mailmergetemplate.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Body`|Body|base64| | | | |
|`BodyLength`|Body Length|int|8| | | |
|`Category`|Document Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|string| |255| | |
|`Filename`|File|string| |255| | |
|`Id`|Mail Merge Template ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastUsedDate`|Last Used Date|datetime| | | | |
|`Name`|Name|string| |80| | |
|`SecurityOptionsAttachmentHasFlash`|Flash Injection was detected in the attachment|boolean| | | | |
|`SecurityOptionsAttachmentHasXSSThreat`|XSS threat was detected in the attachment|boolean| | | | |
|`SecurityOptionsAttachmentScannedForXSS`|Attachment has been scanned for XSS|boolean| | | | |
|`SecurityOptionsAttachmentScannedforFlash`|Attachment has been scanned for Flash Injection|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

