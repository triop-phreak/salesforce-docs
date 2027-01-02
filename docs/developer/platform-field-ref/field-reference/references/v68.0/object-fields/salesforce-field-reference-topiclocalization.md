---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0db08766f28564d2b2c2a64f4e1919e23e3337105d21139aee7bfd6f7a23e425
title: TopicLocalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-topiclocalization.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-topiclocalization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ccbe2619b1a82d32120a2dc5983c74d1c64db1541ad85b9ac29c5067a69e25f
products:
  - Salesforce Platform
---

# TopicLocalization

Represents the translated version of a topic name. Topic localization applies only to navigational and featured topics in Experience Cloud sites.

For more information, see TopicLocalization in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Translation ID|id| |18| | |
|`Language`|Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`ParentId`|Parent ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Translation Text|textarea| |32000| | |

