---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b349ee852a59ca62526c2ad279f0fe1ba63ebae50ef9cfa3d1d4ca8bb100426
title: EmailDomainKey
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-emaildomainkey.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-emaildomainkey.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0d13c899a1ab02326c60aa5d5a01fa7bd1cb9d0541ac666eaa9b8422bcfdd3f
products:
  - Salesforce Platform
---

# EmailDomainKey

Represents a domain key for an organization’s domain, used to authenticate outbound email that Salesforce sends on the organization’s behalf. This object is available in API version 28.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [EmailDomainKey](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_emaildomainkey.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AlternatePublicKey`|Alternate Public Key|textarea| |32000| | |
|`AlternateSelector`|Alternate Selector|string| |63| | |
|`AlternateTxtRecordName`|Alternate TXT Record Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Domain`|Domain|string| |255| | |
|`DomainMatch`|Domain Match|picklist| |255| | |
|`DomainMatchPattern`|Domain Match Pattern|string| |255| | |
|`Id`|Email Domain Key ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDnsDelegated`|Is DNS Delegated|boolean| | | | |
|`IsMceShared`|Is MCE Shared|boolean| | | | |
|`KeySize`|Key Size|int|9| | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PlatformType`|Platform Type|picklist| |255| | |
|`PublicKey`|Public Key|textarea| |32000| | |
|`Selector`|Selector|string| |63| | |
|`Status`|Status|picklist| |255| | |
|`StatusMessage`|Status Message|string| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ThirdSelector`|Third Selector|string| |63| | |
|`ThirdTxtRecordName`|Third TXT Record Name|string| |255| | |
|`TxtRecordName`|TXT Record Name|string| |255| | |
|`TxtRecordsPublishState`|TXT Record Status|picklist| |255| | |

