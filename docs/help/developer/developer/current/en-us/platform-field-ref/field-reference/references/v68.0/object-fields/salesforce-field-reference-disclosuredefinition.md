---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 450cc3f9ecad43ebf53dfacad3c67e657d9ae74253ff7e56faff3c850a9a404a
title: DisclosureDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-disclosuredefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-disclosuredefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5a3cba528dcfb1a6842bfc9e15cf43755ba167853bdadab29a2ef330dd599b5
products:
  - Salesforce Platform
---

# DisclosureDefinition

Represents information that defines a disclosure type, such as details of the publisher or vendor who created or implemented the report.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see DisclosureDefinition in the *Net Zero Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32768| | |
|`DeveloperName`|Developer Name|string| |80| | |
|`DisclosureType`|Disclosure Type ID|picklist| |255| | |
|`Id`|Disclosure Definition ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Language`|Master Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`MasterLabel`|Name|string| |80| | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

