---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a5b0b3f08b4f2763289ccabce1ea60533dcd409604634828e3dc8f2072d07ce
title: Mobile App Configuration for Activity Timeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_timeline_mobile_app_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_mobile_app_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a65818fea0cb40adfe54eb44d157948a1fa61c7d465a3a7e9c7e525e005e8d6
description: Make Activity Timeline available on the Life Sciences Cloud mobile app and give your mobile app users access activity-related data by configuring the required objects.
products:
  - Life Sciences
release: "264"
---
# Mobile App Configuration for Activity Timeline

Make Activity Timeline available on the Life Sciences Cloud mobile app and give your mobile app users access activity-related data by configuring the required objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Configure Object Metadata Cache for Activity Objects

To enable Activity Timeline in the mobile app, create these [object metadata cache configurations](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&language=en_US).

 
| Object | Type |
| --- | --- |
| Assessment Task | Data |
| Inquiry | Data |
| Life Science | Data |
| Survey Response | Data |
| Visit | Data |

## Configure Object Metadata Cache for Supporting Objects

Create object metadata cache configurations for related objects that are required for Activity Timeline features on mobile but don’t appear as activities in the timeline.

 
| Object | Type |
| --- | --- |
| Presentation | Data |
| Product Disbursement | Data |
| Provider Visit | Data |
| Provider Visit Product Detailing | Data |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note To show custom activities in the Activity Timeline on the mobile app, create metadata cache configuration of type Data for the custom container object and the associated custom activity source objects.

After you create these configurations, [generate metadata cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US). This step is important because it makes sure that the mobile app accesses the latest metadata definitions, including any schema changes for supported objects.