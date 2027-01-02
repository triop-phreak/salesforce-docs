---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f83687b5c4963a30a90e8b97641996b7c078ad53f3335532232fd99bce8772f8
title: DomainSite
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-domainsite.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-domainsite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 338c8a82aece8d190da0a83296687ae397b8c6a51798610922af61304023cd63
products:
  - Salesforce Platform
---

# DomainSite

Read-only junction object that joins the Site and Domain objects. This object is available in API version 26.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [DomainSite](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_domainsite.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DomainId`|Domain ID|reference| |18| | |
|`Id`|Custom URL ID|id| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`PathPrefix`|Path|string| |255| | |
|`SiteId`|Site ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

