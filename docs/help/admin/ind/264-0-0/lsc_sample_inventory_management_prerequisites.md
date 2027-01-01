---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3de145f231f7669521b5847c5f4a5806363337cb297f5d90a044ea198a5947a
title: Prerequisites for Sample Inventory Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2346854c85f49ded62aa897d8914f58b55e3bfd89f78172e3728340777d1707d
description: Before setting up Sample Inventory Management, review and complete the prerequisite tasks.
products:
  - Life Sciences
release: "264"
---
# Prerequisites for Sample Inventory Management

Before setting up Sample Inventory Management, review and complete the prerequisite tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Permission Sets

- To enable sample inventory admins to configure the necessary sample inventory data, assign the Life Sciences Commercial Admin permission set.
- To help users create inventory count assessments and inventory operations, and acknowledge received samples, assign the Field Sales Representative permission set and the Health Cloud Starter permission set.
- To request and perform inventory audits, clone the Life Sciences Commercial permission set. Assign the Perform audits of Inventory Count Assessment records user permission to the user who’s the auditor. Assign the Request audits of multiple Inventory Count Assessment records user permission to the user who requests the audits.

## Product Data Setup

- [Create a Product record and a Life Science Marketable Product record](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_configure_products_product_types.htm&release=264.0.0&type=5 "Help users to use the Product Hierarchy and the Product Territory Alignment settings by defining products and product types."). Make sure you select Drop or Drop and Ship as the distribution method in the Life Science Marketable Product record. This action ensures that sample products are visible during visits.
- Add the Production Batch and Product Item related lists to the Product object.
- [Create product record types](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_product_record_types.htm&release=264.0.0&type=5 "Life Sciences organizations develop a diverse range of products that include sellable and non-sellable products. You can classify both sellable and non-sellable products into markets, brands, products, therapeutic areas, brand indications, and indications. You can also categorize sellable or physical products into order items, promotional items, and samples. To keep track of all types of sellable or physical products, classify and organize them with record types in the Product2 object.").
- [Associate the product record types with the product specification types](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_map_record_types.htm&release=264.0.0&type=5 "Create product specification record types to align each product record type with the related product specification type, and in turn with the related workflow in Life Sciences. Life Sciences includes the Sample Product, Promotional Item, and Order Item product specification record types.").
- [Create picklist values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&type=5&language=en_US) for these fields.
    - Location object’s Location Type field
    - Inventory Operation’s Status field
    - Product Transfer’s Status field
    - Product Request’s Status field
    - Production Batch’s Quantity Unit Of Measure field
        
        You must add “Each” as a unit of measure.

## Object Metadata Cache Configurations

To provide offline access to Sample Inventory Management in the mobile app, [create object metadata cache configurations](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.") of type Data for these objects. For the Location object, add the primaryUserId = '{USER.ID}' SOQL filter condition.

- ProductItem
- ProductBatchItem
- InventoryOperation
- ProductDisbursement
- ProductionBatch
- Location
- Product2
- LifeSciMarketableProduct

## Trigger Handlers

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure you activate these trigger handlers before you create records for Sample Management.

Sample Limits

- CalculateShippedQuantityHandler
- SampleLimitTransactionHandler
- NewAccountSampleLimitInitHandler
- NewAccountSampleLimitInitHandlerforHCO

Sample Inventory Management

- ProductTransferLockHandler
- ReceivedProductAllocationHandler
- ProductTransferValidationHandler
- TransferOutTriggerHandler
- ProductDisbursementSubmitLockHandler
- ProductDisbursementInventoryOpCreation
- LocationUserDupHandler
- LocationUserSharingHandler
- ProductBatchItemOwnershipHandler
- InventoryOperationLockHandler
- InventoryOperationSyncTxnHandler
- InventoryCountAssessmentLockHandler
- InventoryCountPBILockHandler
- ProductRequestLockHandler
- PrdReqLineItmUpdateAllocationHandler
- ProductRequestLineItemLockHandler
- ProductBatchItemUpdateByLotHandler
- InventoryCntPBIValidationHandler

## Additional Configurations

On the Visit Administration tile’s Visit Settings tab, select **Validate sample limits**.

#### See Also

- [Trigger Handler Administration](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_administration.htm&release=264.0.0&type=5 "View and activate trigger handlers in the Life Sciences Customer Engagement Admin Console.")
- [Trigger Handlers by Object](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.")
- [Set Up Product Management Features](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management.htm&release=264.0.0&type=5 "In the Life Sciences industry, delivering value to customers—healthcare professionals, organizations, and patients—depends on making sure that the right products are available, accessible, and aligned with regulatory requirements. In Life Sciences Cloud, Product Management supports this goal by making it easier to configure, classify, and manage the products that your organization discusses, markets, sells, and distributes.")
- [Create Object Metadata Cache Configuration](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.")
- [Get Your Org Ready for Visit Management](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_get_ready.htm&release=264.0.0&type=5 "​​Before you get started with visits in Life Sciences Cloud for Customer Engagement, complete a few tasks to prepare your org for visit management features. These include ensuring your Life Sciences org meets the prerequisites and has the necessary permissions, page layouts, and core settings configured.")