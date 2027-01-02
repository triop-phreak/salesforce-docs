---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb936bae7800c0ea806969d17fecfc29ae4706f94298f6ff9a16a7b3cd5ed711
title: InvoiceAddressGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-invoiceaddressgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-invoiceaddressgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be74743f668bb615914a28316daa2a4f9cfa203e3f46e33349be7a9818fd602a
products:
  - Salesforce Platform
---

# InvoiceAddressGroup

Stores the buyer's address information. This object is available in API version 50.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [InvoiceAddressGroup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_invoiceaddressgroup.htm) in the *Billing Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Address`|Address|address| | | | |
|`City`|City|string| |40| | |
|`Country`|Country|string| |80| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`GeocodeAccuracy`|Geocode Accuracy|picklist| |40| | |
|`Id`|Invoice Address Group ID|id| |18| | |
|`InvoiceAddressGroupNumber`|Name|string| |255| | |
|`InvoiceId`|Invoice ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`Latitude`|Latitude|double| | |18|15|
|`Longitude`|Longitude|double| | |18|15|
|`PostalCode`|Postal Code|string| |20| | |
|`State`|State|string| |80| | |
|`Street`|Street|textarea| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

