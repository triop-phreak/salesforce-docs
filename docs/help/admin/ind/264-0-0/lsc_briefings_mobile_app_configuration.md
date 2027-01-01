---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72c7c3d392fbd6a8cc9c04d377c03476116999c8ad8e47a96f263c32bad16349
title: Mobile App Configuration for Briefings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_briefings_mobile_app_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_briefings_mobile_app_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f4315e56f415d1edfa17b637f7e09b8be0cb0537e6b72a89b016d3caeb97094
description: Configure the object schema for supported Briefings objects and generate a metadata cache to make the relevant objects available in the Life Sciences Cloud Mobile app. The mobile app uses on-device text-to-speech capability, powered by Kokoro, to generate personalized, up-to-date audio briefings for your users.
products:
  - Life Sciences
release: "264"
---
# Mobile App Configuration for Briefings

Configure the object schema for supported Briefings objects and generate a metadata cache to make the relevant objects available in the Life Sciences Cloud Mobile app. The mobile app uses on-device text-to-speech capability, powered by Kokoro, to generate personalized, up-to-date audio briefings for your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise and Unlimited Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement, Agentforce for LifeSciences Cloud, Einstein GPT Prompt Builder, and Einstein GPT Platform Add-on licenses, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Audio files are created and stored on the device, organized as a playlist in the same order as the field user's visit schedule for the day. Field users can listen to these briefings via the built-in audio player in the mobile app. The playlist is updated during the next sync when new audio files are available.

Each audio file has an effective end date, after which it is automatically removed. This date is defined in the object metadata cache configuration for the associated Presentation Content record.

Configure the object metadata cache for these objects:

   
| Object | Type | Sync | where Clause |
| --- | --- | --- | --- |
| Presentation Content | Data | Unidirectional | (EffectiveStartDate = NULL OR EffectiveStartDate <= TODAY) AND EffectiveEndDate >= TODAY AND (TargetUserId = '{USER.ID}' OR TargetUserId = NULL) AND (TerritoryId = '{USER.TERRITORYID}' OR TerritoryId = NULL) |
| Presentation Content Usage Summary | Data | Bidirectional | UserId = '{USER.ID}' AND PresentationContentId IN ( SELECT Id FROM PresentationContent WHERE (EffectiveStartDate = NULL OR EffectiveStartDate <= TODAY) AND (EffectiveEndDate >= TODAY OR EffectiveEndDate = NULL) AND (TargetUserId = '{USER.ID}' OR TargetUserId = NULL) AND (TerritoryId = '{USER.TERRITORYID}' OR TerritoryId = NULL) ) |
| Presentation Content Definition Assignment | Configuration | Unidirectional | IsActive = true |
| Presentation Content Definition | Configuration | Bidirectional | NA |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note After you create these configurations, [generate a metadata cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&language=en_US). The metadata cache downloads the required objects so users can access their audio briefings even in areas with limited network coverage, and ensures the mobile app accesses the latest metadata definitions, including any schema changes for supported objects.

#### See Also

- [_Salesforce Help:_ Set Up the Life Sciences Cloud Mobile App](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_mobile_app_setup.htm&language=en_US)
- [_Salesforce Help:_ Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&language=en_US)