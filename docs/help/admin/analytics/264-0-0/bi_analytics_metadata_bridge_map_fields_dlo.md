---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 509cfc2e928dd60a5d6df551228190d90db05243f0222fe535def5d479a0bccf
title: Map Fields and Generate Data Lake Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_analytics_metadata_bridge_map_fields_dlo.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_map_fields_dlo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c4f70495e67c3e3f8be45f33403ca6411258b1e75cbdc732fde35c87542ef52
description: Review existing data lake object (DLO) mappings and create DLOs for any unmapped source objects.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Map Fields and Generate Data Lake Objects

Review existing data lake object (DLO) mappings and create DLOs for any unmapped source objects.

This step has two tabs: **Mapped** for source objects already mapped to a DLO, and **Require Action** for source objects that need a DLO.

1. On the **Mapped** tab, review the source objects mapped to existing DLOs in Data 360.
    
    ![Mapping source objects to target DLOs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_new_sm_field_mapping_dlo_gen.png)
2. Click **Review Fields** on any row to review the mapped fields for that object.
    
    ![Review the fields to add to the existing DLO.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_review_fields_details.png)
    
    The Review Field Mapping dialog lists the mapped fields. After editing mapped fields, this action is **Edit Manual Mappings**.
    
    1. Click **Add All** to add the source object fields that aren’t present in the mapped DLO.
        
        Adding fields updates the existing DLO in Data 360. After you add a field, you can only remove it from the DLO in Data 360.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
        
        Note
        
        Before adding fields to an existing DLO, verify that all users with access to that object are authorized to view them.
        
        New fields immediately propagate to every user, data space, semantic model, and downstream asset that references the object, they aren’t confined to the specific model you’re generating. Additionally, Data 360 doesn’t inherit Salesforce field-level security or CRM Analytics protections, such as security predicates and sharing inheritance, from source objects. If you restrict fields in your source org, configure equivalent restrictions in Data 360 before modifying the DLO.
    2. Click **Skip All** to keep the mapped fields in the DLO as is.
    3. Click **Confirm Mapping** to save any field edits.
3. On the **Require Action** tab, identify source objects that don't yet have a corresponding DLO in Data 360.
    
    ![Selecting the option to set up DLO.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_new_sm_selecting_setup_target_dlo.png)
    
    1. For each source object that you want to include, click **Setup Data Lake Object**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
        
        Note If the Target Object Name shows “Not found” and **Setup Data Lake Object** is disabled, click the info icon for details. The Data Cloud Salesforce Connector may not have access to the object. To resolve this, open Data 360 setup, update the object settings in the connector permission set, and refresh the page.
    2. In the **Setup Data Lake Object** dialog, review and confirm the pre-filled values for the object label, data stream name, object API name, and primary key.
        
        ![The Setup DLO dialog with object category selection.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_analytics_metadata_bridge_new_sm_setup_dlo_modal.png)
    3. Select an **Object Category**.
        
        Most DLOs use **Other**. For more information, see [Category](https://help.salesforce.com/s/articleView?id=data.c360_a_category.htm&language=en_US).
    4. Click **Generate Data Lake Object**.
4. After the bridge generates all missing DLOs, the **Require action** tab is disabled and you can click **Next** to proceed.
    
    You’re not required to create DLOs for all source objects before continuing, but the bridge excludes unmapped source objects from the generated semantic model.

Continue to [Map Fields for Data Model Object Generation](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_metadata_bridge_map_fields_dmo.htm&release=264.0.0&type=5 "Review existing data model object (DMO) mappings and create DMOs for any unmapped source objects.").