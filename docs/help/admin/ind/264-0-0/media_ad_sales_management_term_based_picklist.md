---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1c945a1945db50554b2ea76288c2bfecdf0406ae95a950f2bf19d658fd4d455
title: Add Media Type Picklist Value in the Related Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_term_based_picklist.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_term_based_picklist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b68330e1ac4117fcfef3b9a84a7c9779c81bfd964762b97072e84196970f38ab
description: Add the new Subscription Services media type to the related media objects. Until you add the media type to those objects, term-based products that use it don't appear consistently in media plans.
products:
  - Media
release: "264"
---
# Add Media Type Picklist Value in the Related Objects

Add the new Subscription Services media type to the related media objects. Until you add the media type to those objects, term-based products that use it don't appear consistently in media plans.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

Add the media type as a picklist value on each of these objects and fields:

 
| Object | Picklist Field |
| --- | --- |
| Ad Quote | Media Type |
| Ad Available Target Segment | Media Type |
| Ad Creative Size Type | Media Type |
| Ad Opportunity | Media Type |
| Ad Order Item | Media Type |
| Ad Product Default Target Value | Media Type |
| Media Channel | Media Type |

For information on adding picklist values to objects, see [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US).