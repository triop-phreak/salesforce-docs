---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c300c0e3b896495d2a05a64d10ac59674909d46f0789d688f73859919596b42d
title: ContentDistributionView
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-contentdistributionview.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-contentdistributionview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76a3901549e9e58709dc348624d92d2931a274d051f03e7b16a08e120b81b3dd
products:
  - Salesforce Platform
---

# ContentDistributionView

Represents information about views of a shared document. This read-only object is available in API version 32.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [ContentDistributionView](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_contentdistributionview.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|View Date|datetime| | | | |
|`DistributionId`|Content Delivery ID|reference| |18| | |
|`Id`|Content Delivery View ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDownload`|File Downloaded|boolean| | | | |
|`IsInternal`|Internal View|boolean| | | | |
|`ParentViewId`|Content Delivery View ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

