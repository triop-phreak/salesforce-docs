---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a293d830baf60fe7cfc5ee12495ad43b07d37bc354400ec5fd608a34bb3911b9
title: Campaign Engagement Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_campaign_engagement_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_campaign_engagement_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4259e8fb7bc11ad6b4cfb76fc40dec0ecf18a87854cd3e909344172a1e65c38b
description: Here are some examples of common campaign engagement use cases.
products:
  - Data 360
release: "264"
---
# Campaign Engagement Filters

Here are some examples of common campaign engagement use cases.

## No Action Taken after Interacting with Marketing Campaign

This filter finds individuals who didn’t act on 10 or fewer engagements for a marketing campaign.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Device Application Engagement | Count | At Most | 10
- Engagement Channel Action | Has No Value

![../bundle\_data\_cloud/images/segmentation\_campaign\_filters\_yesterday.png](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/segmentation_campaign_filters_no_action.png)

## Engaged with Marketing Campaign Yesterday

This filter finds individuals who engaged with this marketing campaign yesterday.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

- Message Engagement | Count | At Least | 3
- Engagement Date Time | Is Yesterday

![Message Engagement Filter and Engagement Date Time Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/segmentation_campaign_filters_yesterday.png)

#### See Also

- [_Salesforce Help_: Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&release=264.0.0&type=5 "Create, view, and manage data model objects (DMOs). DMOs are fundamental to Data 360. Familiarize yourself with the definitions, concepts, and resources related to DMOs before creating or working with them.")