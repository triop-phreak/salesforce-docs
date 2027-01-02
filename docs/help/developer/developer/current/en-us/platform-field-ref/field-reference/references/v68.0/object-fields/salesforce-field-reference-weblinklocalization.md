---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e7a4849024f44d7056404127263b8b410621a8f3a6ecddc5f0fff3b4541b33c
title: WebLinkLocalization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-weblinklocalization.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-weblinklocalization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d16afae6c7f029336871a4dfddbe9fddffbc6c5763bb7ec6914d601be6bb5e20
products:
  - Salesforce Platform
---

# WebLinkLocalization

Represents the translated value of the field label for a custom link to a URL or s-control when the Translation Workbench is enabled for your organization.

For more information, see WebLinkLocalization in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Custom Link Localization ID|id| |18| | |
|`Language`|Language|picklist| |40| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`NamespacePrefix`|Namespace Prefix|string| |15| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Value`|Translation Text|string| |1000| | |
|`WebLinkId`|Custom Link ID|reference| |18| | |

