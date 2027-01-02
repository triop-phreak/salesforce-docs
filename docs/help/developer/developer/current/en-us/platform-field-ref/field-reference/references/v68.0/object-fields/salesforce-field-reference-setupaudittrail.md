---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53bb6889264653c84636a1ca472272bb847c0173a11afee74d28bcce403b8cd7
title: SetupAuditTrail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-setupaudittrail.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-setupaudittrail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3e8bbdc3eefd623280b5c22e5db6e179a6da371d0d711269b6b4146ff3f474b
products:
  - Salesforce Platform
---

# SetupAuditTrail

Represents changes you or other admins made in your org’s Setup area for at least the last 180 days. This object is available in API version 15.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SetupAuditTrail](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_setupaudittrail.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Action`|Action|string| |120| | |
|`CreatedByContext`|Created By Context|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedByIssuer`|Created By Issuer|string| |80| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DelegateUser`|Delegate User|string| |80| | |
|`Display`|Display|string| |1000| | |
|`Id`|Setup Audit Trail ID|id| |18| | |
|`ResponsibleNamespacePrefix`|Source Namespace Prefix|string| |15| | |
|`Section`|Section|string| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

