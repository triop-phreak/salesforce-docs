---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c677d14d34eb728aa0cb3c4f5d81861ee9169b94ae6c67a2edbdd0e5bde99088
title: Mobile App Configuration for Provider Engagement Compliance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_engagement_execution_mobile_app_configuration_provider_compliance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_engagement_execution_mobile_app_configuration_provider_compliance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e552a9e8084cfa0ac675032af853e660cbaa7c871597e8a6876c5a45a3b4907
description: Configure the object schema for supported Provider Engagement Compliance objects and generate a metadata cache to make sure that your sales representatives can manage account compliance on the Life Sciences Cloud mobile app.
products:
  - Life Sciences
release: "264"
---
# Mobile App Configuration for Provider Engagement Compliance

Configure the object schema for supported Provider Engagement Compliance objects and generate a metadata cache to make sure that your sales representatives can manage account compliance on the Life Sciences Cloud mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

To turn on offline access for the objects that support Provider Engagement Compliance in the Life Sciences Cloud mobile app, create these object metadata cache configurations.

 
| object | type |
| --- | --- |
| Care Program | Data |
| Care Program Product | Data |
| Provider Engagement Compliance Cycle | Data |
| Action Plan | Data |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note After you create these configurations, [generate a metadata cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&type=5&language=en_US). This step is important because it makes sure that the mobile app accesses the latest metadata definitions, including any schema changes for supported objects.