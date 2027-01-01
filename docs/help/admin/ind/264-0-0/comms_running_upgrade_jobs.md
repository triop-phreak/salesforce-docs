---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0d8c4b29ffd4b1e41f76967a512b31486b3ba778856886ddf68d8b4db555327
title: Running Upgrade Jobs for the CME Managed Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_running_upgrade_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_running_upgrade_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 946106ce969e2712f855802e243f1935026d8160f127a090b8ab65da169e52d5
description: This section describes each ​Salesforce Industries Communications, Media, and Energy upgrade job.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Running Upgrade Jobs for the CME Managed Package

This section describes each ​Salesforce Industries Communications, Media, and Energy upgrade job.

To go to the Vlocity CMT Administration upgrade jobs:

1. Click the **All Tabs** button ![All Tabs button in Salesforce Classic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_alltabsbutton.jpg), or click the App Launcher ![App Launcher button in Lightning Experience.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_applauncher.jpg) and then click the **Vlocity CME Admin** app.
2. Click **Vlocity CMT Administration**.
3. Under **Admin Console**, click **Upgrade Jobs**.
4. Next to the upgrade job that you want to run, click **Start**.

- **[Attribute Model Upgrade](https://help.salesforce.com/s/articleView?id=ind.comms_attribute_model_upgrade.htm&release=264.0.0&type=5)**  
    This job is comprised of two smaller jobs that convert a JSON field into two smaller fields which are then populated.
- **[Create Relationship Records](https://help.salesforce.com/s/articleView?id=ind.comms_create_relationship_records.htm&release=264.0.0&type=5)**  
    This upgrade job allows existing customers to update an existing order and it creates the required relationship records for Movement.
- **[EPC Project Item Upgrade Job](https://help.salesforce.com/s/articleView?id=ind.comms_epc_project_item_upgrade_job.htm&release=264.0.0&type=5)**  
    This job populates the Root Item Id and Global Key fields of EPC Project item records if they are blank.
- **[Multi-Service Upgrade](https://help.salesforce.com/s/articleView?id=ind.comms_multi_service_upgrade.htm&release=264.0.0&type=5)**  
    This job converts all group information (currently saved as an attachment) into QuoteMember's records. This job also changes the parent of QuoteGroup records from its group cart to the master quote.
- **[Product Attributes Conversion Job](https://help.salesforce.com/s/articleView?id=ind.comms_product_attributes_conversion_job.htm&release=264.0.0&type=5)**  
    Run the Product Attributes Conversion job once when you enable JSONAttribute v2 to add and populates these new fields for product records.
- **[Populate Missing Action Fields in XLIS](https://help.salesforce.com/s/articleView?id=ind.comms_populate_missing_action_fields_in_xlis.htm&release=264.0.0&type=5)**  
    This job queries all XLIs (OrderItem, QuoteLineItem, OpportunityLineItem records) that do not have Action\_c field populated, uses the ProvisioningStatus\_\_c field value to derive value for the Action\_\_c field and updates Action\_\_c.
- **[Populate Product Hierarchy Global Key Path](https://help.salesforce.com/s/articleView?id=ind.comms_populate_product_hierarchy_global_key_path.htm&release=264.0.0&type=5)**  
    This job populates the product hierarchy global key path from the product hierarchy path for Promotion Item and Override Definition objects.
- **[Populate Reference Time (vlocity\_cmt\_\_CatalogItemReferenceDateTime\_\_c) field for all XLIs/Assets](https://help.salesforce.com/s/articleView?id=ind.comms_populate_reference_time__vlocity_cmt__catalogitemreferencedatetime__c__field_for_all_xlis_assets.htm&release=264.0.0&type=5)**  
    This job populates the `CatalogItemReferenceDateTime__c` field in existing XLI records, such as OpportunityLineItem, QuoteLineItem, OrderLineItem, and Assets.
- **[Populate Requested Start Date](https://help.salesforce.com/s/articleView?id=ind.comms_populate_requested_start_date.htm&release=264.0.0&type=5)**  
    This job populates Requested Start datetimes from old Request dates for each order.
- **[Root Product Child Item Upgrade](https://help.salesforce.com/s/articleView?id=ind.comms_root_product_child_item_upgrade.htm&release=264.0.0&type=5)**  
    This job creates a root product child item for each product for any missing root product child items.
- **[Update Lifecycle Status](https://help.salesforce.com/s/articleView?id=ind.comms_update_lifecycle_status.htm&release=264.0.0&type=5)**  
    This job populates the `LifecycleStatus__c` field in versioned entities (Product2, ObjectType, and Picklist).
- **[Update ChangesAllowed in OrderItems](https://help.salesforce.com/s/articleView?id=ind.comms_update_changesallowed_in_orderitems.htm&release=264.0.0&type=5)**  
    When you upgrade an org to Winter ‘20 from a release prior to Communications, Media, and Energy Summer '18, the old order products do not support the same functionality because Salesforce defaults these fields to False. The Update ChangesAllowed in OrderItems job sets the IsChangesAllowed\_\_c field value to true for all OrderItem records that belong to an order with a status of Draft.
- **[Upgrade Encrypted Field on Attribute Object](https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_encrypted_field_on_attribute_object.htm&release=264.0.0&type=5)**  
    This job updates the Encrypted field on Attribute records based on attribute assignment data.
- **[Upgrade EPC Schema](https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_epc_schema.htm&release=264.0.0&type=5)**  
    Run these jobs to upgrade the existing product data to populate new fields that support the Product Versioning feature. The Product Versioning feature tracks versions of products, picklists, and object types. These fields must be populated and maintained regardless of whether Versioning is enabled.