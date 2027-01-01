---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 829d90acf3939b4d396c4814489e94cf147aa374de09e32296fbe5e6906d8d18
title: Product Versioning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_product_versioning_3.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_product_versioning_3.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82bd637a4b666fcd89b3fe6b6ac654366dbd46dff4570ac8b9b8c395cff0dd41
description: With the Product Designer , you can create and configure a product, Vlocity picklist, or Vlocity object type to track any changes.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Product Versioning

With the Product Designer , you can create and configure a product, Vlocity picklist, or Vlocity object type to track any changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Versioning is supported for commercial products only. Technical products do not have versions. If you're using Digital Commerce APIs, you can enable versioning in Spring '22 or later.

You can introduce those changes without making them visible to sales channels or other catalog functions. When you are ready to deploy your changes, you can release a specific draft version of the product, picklist, or object type with effective dates and a custom auto-generated version number to sales channels or other catalog functions.

After you deploy a new version of the product, picklist, or object type, any further changes are not allowed to that version except for a few fields. See [Lifecycle Status for Objects, Products, Projects, and Picklists](https://help.salesforce.com/s/articleView?id=ind.comms_lifecycle_status_for_objects__products__projects__and_picklists.htm&release=264.0.0&type=5 "The Lifecycle Status field is available for objects, product specifications, product offers, picklists, and EPC projects. Using the lifecycle status allows you to manage changes to picklist values over time in a controlled way."). Any changes require a new version of the product, object type, or picklist.

Every versioned object supports multiple versions in draft and released states.

- You can create a draft version from any version of the product.
- You cannot delete released versions of product specifications, picklist values, and object types.
- When you need to change a released version of a product specification, picklist value, or object type, you must create a new version. Released versions must have a naming scheme, effective dates, and status.

**Searching and Viewing Versions**

You can search for existing product specifications, offerings, picklists, and object types by several criteria, including name, description, and version. The search results show you all available versions. You can see the draft and released version details and compare two or more versions to verify the changes.

**Viewing Version History**

You can see the version history of your product or picklist by clicking Version History. The **Versions** dialog appears with the version of your product or picklist, the availability dates, and the created date. From the Versions dialog, you can click New Version and create a new version of your product or picklist.

- **[Versioning and EPC Entities](https://help.salesforce.com/s/articleView?id=ind.comms_versioning_and_epc_entities.htm&release=264.0.0&type=5)**  
    When you create a version of an object, commercial product, or picklist, the related entities for each are either automatically cloned or reused across the versions.
- **[Lifecycle Status for Objects, Products, Projects, and Picklists](https://help.salesforce.com/s/articleView?id=ind.comms_lifecycle_status_for_objects__products__projects__and_picklists.htm&release=264.0.0&type=5)**  
    The Lifecycle Status field is available for objects, product specifications, product offers, picklists, and EPC projects. Using the lifecycle status allows you to manage changes to picklist values over time in a controlled way.
- **[Versioning Reference Dates](https://help.salesforce.com/s/articleView?id=ind.comms_versioning_reference_dates.htm&release=264.0.0&type=5)**  
    For versioned products, reference dates determine which product version to use and affect the product structures. The reference dates and their use vary by object and business process. The availability of products is not based solely on the Versioning Start and End dates.
- **[Product Versioning Start and End Dates](https://help.salesforce.com/s/articleView?id=ind.comms_product_versioning_start_and_end_dates.htm&release=264.0.0&type=5)**  
    A product version’s **Versioning Start Date Time** and **Versioning Start End Time** fields are key for runtime use. The version of a product is picked during runtime, and the available version is derived from these fields.
- **[Enable Versioning in EPC](https://help.salesforce.com/s/articleView?id=ind.comms_enable_versioning_in_epc.htm&release=264.0.0&type=5)**  
    To use the versioning feature in Product Designer and CPQ, you must update the product data and enable the feature.
- **[Create New Versions of Picklists](https://help.salesforce.com/s/articleView?id=ind.comms_create_new_versions_of_picklists.htm&release=264.0.0&type=5)**  
    With Product Designer, you can track changes to picklist values. When you need to change a released version of a picklist, create a new version.
- **[Create New Versions of Object Types](https://help.salesforce.com/s/articleView?id=ind.comms_create_new_versions_of_object_types.htm&release=264.0.0&type=5)**  
    Use Product Designer to track changes to object types. For example, you can track changes whenever you add a new Attribute Assignment to an ObjectType or make an existing AttributeAssignment inactive. You can also add or remove Product2 fields to or from an ObjectType.
- **[Create New Versions of Products](https://help.salesforce.com/s/articleView?id=ind.comms_create_new_versions_of_products.htm&release=264.0.0&type=5)**  
    As a product administrator, you can create a version of a product offer in a workspace in draft mode and modify the product offer until you release it. If you need to change a released version of a product offer, create a new version and apply your changes to it.
- **[View Version History and Compare Versions](https://help.salesforce.com/s/articleView?id=ind.comms_view_version_history_and_compare_versions.htm&release=264.0.0&type=5)**  
    To see how products and offerings have changed, you can view their version history and compare versions for additions, modifications, and deletions.
- **[Export a Product Version Report](https://help.salesforce.com/s/articleView?id=ind.comms_export_a_product_version_report.htm&release=264.0.0&type=5)**  
    You can create a PDF report that lists all the related objects for a specific version of a product specification or offer. The newer version clones or inherits these related objects. Use this report to review and approve changes for new versions.
- **[DataPacks and Data Migration with Versioning](https://help.salesforce.com/s/articleView?id=ind.comms_datapacks_and_data_migration_with_versioning.htm&release=264.0.0&type=5)**  
    With the introduction of product versioning, the related objects of a product are classified into two categories: cloned (version dependent) and reused (version agnostic). Both types of objects are migrated, and all versions of a product are migrated.