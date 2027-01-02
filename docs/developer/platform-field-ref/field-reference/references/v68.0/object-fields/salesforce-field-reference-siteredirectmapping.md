---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f887c86c52631fd54fa202baf0c8afc7eabc4793580c29abec76413e826013f
title: SiteRedirectMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-siteredirectmapping.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-siteredirectmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f81156095cb7f43d51347a931eba707913116508c12ed8fdc371645b63a6dcc2
products:
  - Salesforce Platform
---

# SiteRedirectMapping

Represents a site redirect from an external site to an Experience Cloud site. This object is available in API version 52.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SiteRedirectMapping](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_siteredirectmapping.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Action`|Redirect Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Site Redirect Mapping ID|id| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDynamic`|Dynamic|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`SiteId`|Site ID|reference| |18| | |
|`Source`|Source URL|url| |2048| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Target`|Target URL|url| |2048| | |

