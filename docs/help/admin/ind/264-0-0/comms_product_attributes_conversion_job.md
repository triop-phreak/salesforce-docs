---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cc138c8f1a299569016fc45a2c0d32b509aa089ae033789d066ef393f3ab6d8
title: Product Attributes Conversion Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_product_attributes_conversion_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_product_attributes_conversion_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8cbe7f6f2c4b2d0295dd8d53ce2a2050215fe9f7efe4bb740cf9fcb5b8c3b41
description: Run the Product Attributes Conversion job once when you enable JSONAttribute v2 to add and populates these new fields for product records.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Product Attributes Conversion Job

Run the Product Attributes Conversion job once when you enable JSONAttribute v2 to add and populates these new fields for product records.

![The Product Attributes Conversion job on the Upgrade Jobs page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/product_attributes_conversion_job.png)

For information about running this job, see [Running Upgrade Jobs for the CME Managed Package](https://help.salesforce.com/s/articleView?id=ind.comms_running_upgrade_jobs.htm&release=264.0.0&type=5 "This section describes each ​Salesforce Industries Communications, Media, and Energy upgrade job.") and Upgrading the Attribute Schema.

If you enable JSONAttribute v2JSONAttributeSupport, you need to populate two new fields on the entity filter:

- Attribute Metadata Field Name
- Attributes Values Field Name

If you enable JSONAttribute v2 and then create new entity filters, you must manually update these fields after adding them in the layout.

To expose these fields in the layout:

1. In Salesforce Classic experience, go to All Tabs > Vlocity Entity Filters.
2. Expand the Quick Access menu and select **View Object**.
    
    ![Image of the Salesforce Classic Entity Filters tab highlighting the Quick Access menu's View Object selection](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/entity_filters_view_object.png)
    
    The Custom Object details appear.
3. Scroll down to the Field Sets section.
    
    ![The Field Sets section.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/custom_object_field_sets.png)
4. Next to Entity Filter Edit Field Set, click **Edit**.
    
    ![The In the Field Set section of the layout.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/entity_filters_edit_field_set.png)
5. Add Attribute Metadata Field Name and Attributes Values Field Name to the layout.
6. Click **Save**.
    
    The Attribute Metadata Field Name and Attributes Values Field Name fields are available in the layout when you create a New Entity Filter and then manually populate it.
    
    ![Attribute Metadata Field Name and Attributes Values Field Name fields on the Vlocity Entity Filter Edit page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/new_vlocity_entity_filter.png)