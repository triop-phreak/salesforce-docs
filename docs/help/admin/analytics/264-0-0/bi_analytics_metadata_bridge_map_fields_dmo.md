---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 244903ed37b0ca9eb243942f7b142db7aba7ba0256534acdd2e3e1bfe58107eb
title: Map Fields and Generate Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_analytics_metadata_bridge_map_fields_dmo.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_map_fields_dmo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f80812e6b5cfc428e299bf6eb41d69d8a4190b69be4b2789fa921fb2ba712314
description: Review existing data model object (DMO) mappings and create DMOs for any unmapped source objects.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Map Fields and Generate Data Model Objects

Review existing data model object (DMO) mappings and create DMOs for any unmapped source objects.

This step has two tabs: **Mapped**, for source objects already mapped to a DMO, and **Require Action**, for source objects that still need a DMO.

1. On the **Mapped** tab, review how source objects map to their target DMOs.
    
    ![Mapping source objects to target DMOs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_new_sm_field_mapping_dmo_gen.png)
    
    1. To change a DMO mapping, select a different target from the target object name dropdown.
        
        ![Selecting the target DMO for mapping](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_new_sm_field_mapping_selecting_target_dmo.png)
2. Click **Review Fields** on any row to review the mapped fields for that object.
3. On the **Require Action** tab, identify source objects that don't yet have a corresponding DMO in Data 360.
    1. For each source object that you want to map, click **Setup**.
        
        ![Selecting the option to set up DMO](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_new_sm_selecting_setup_target_dmo.png)
    2. In the **Generate a DMO** dialog, review and confirm the object details.
        
        ![Setup DMO modal](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_new_sm_setup_dmo_modal.png)
    3. Click **Generate** to create the DMO.
4. After all source objects have a DMO mapping, the **Require Action** tab is disabled and you can click **Next** to proceed.

Continue to [Generate Your Semantic Model](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_generate_semantic_model.htm&language=en_US).