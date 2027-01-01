---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb67550b5879ff82dd3b826a6b9e2a74e6a4944838688d1f477a69109e0451f8
title: Create New Versions of Object Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_new_versions_of_object_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_new_versions_of_object_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 014cb6e84f40ad3248ed7af07227a8e33cfc422c733fc666eaecfb750171b104
description: Use Product Designer to track changes to object types. For example, you can track changes whenever you add a new Attribute Assignment to an ObjectType or make an existing AttributeAssignment inactive. You can also add or remove Product2 fields to or from an ObjectType.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create New Versions of Object Types

Use Product Designer to track changes to object types. For example, you can track changes whenever you add a new Attribute Assignment to an ObjectType or make an existing AttributeAssignment inactive. You can also add or remove Product2 fields to or from an ObjectType.

Versioning is supported for these types of objects:

- Product2 objects
- ObjectClass\_\_c (Object Type)
- Picklist\_\_c

Every versioned object supports multiple draft versions and multiple released versions. By default, a draft is a copy of the latest released version. But you can change the draft version to any version for editing. You can delete draft versions, subject to validations. To change a released version of an object type, create a new version and apply your changes to it.

1. On the Products tab, click **Vlocity Objects and Object Types**.
2. Click an object, such as the Product2 object.
    
    Any object related to Product2 can be versioned.
    
    ![List of example objects for the Product2 Object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_versioning_object_with_map_version.png)
3. In the Object Type list, click the **+** (New Version) button for an object type, for example, beside **Installation Kit Parent Class Obj Type**.
4. In the New Version dialog, enter a version label and click **Save**.
    
    A new version of the object type is created with a Lifecycle Status of Draft. The new version of the Object Type appears as a new row in the Object Type column with the version number beside it.
    
    For details on which associated objects are cloned or reused, see [Versioning and EPC Entities](https://help.salesforce.com/s/articleView?id=ind.comms_versioning_and_epc_entities.htm&release=264.0.0&type=5 "When you create a version of an object, commercial product, or picklist, the related entities for each are either automatically cloned or reused across the versions.").
5. In the new version, make any changes to the **General Properties** and **Effectivity dates** on the Details tab, and make any changes to the properties, fields, and attributes on the Layout Management tab.
6. To map an object type version to one or more products simultaneously, click ![Map Version icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_map_version_icon.png) Map Version.
    
    See [Map Object Type Versions to Multiple Products](https://help.salesforce.com/s/articleView?id=ind.comms_map_object_type_versions_to_products.htm&release=264.0.0&type=5 "Product designers can change the object type version for multiple products simultaneously without going to the DETAILS tab of every product in Product Designer. Object type version mapping creates new versions of products if the selected products are in the Released state. If the selected products are in the Draft status, you can update existing product versions or create new product versions. The map version capability is available only in Vlocity Product Designer.")
7. To set an object type's lifecycle status to Released, click the **Release** icon.
    
    ![Highlighted Release icon for an object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_version_object_release_with_map_version.png)
    
    Before you release an object type, check these items to avoid validation errors:
    
    - You must release the parent object type before you can release the current object type, except if the parent is Product2 Object. Product2 Object is not meant to be released.
    - You must release any associated unreleased picklists through the Attribute Assignments unreleased picklists.

See Also:

[Lifecycle Status for Objects, Products, Projects, and Picklists](https://help.salesforce.com/s/articleView?id=ind.comms_lifecycle_status_for_objects__products__projects__and_picklists.htm&release=264.0.0&type=5 "The Lifecycle Status field is available for objects, product specifications, product offers, picklists, and EPC projects. Using the lifecycle status allows you to manage changes to picklist values over time in a controlled way.")

[Versioning and EPC Entities](https://help.salesforce.com/s/articleView?id=ind.comms_versioning_and_epc_entities.htm&release=264.0.0&type=5 "When you create a version of an object, commercial product, or picklist, the related entities for each are either automatically cloned or reused across the versions.")

- **[Map Object Type Versions to Products](https://help.salesforce.com/s/articleView?id=ind.comms_map_object_type_versions_to_products.htm&release=264.0.0&type=5)**  
    Product designers can change the object type version for multiple products simultaneously without going to the DETAILS tab of every product in Product Designer. Object type version mapping creates new versions of products if the selected products are in the Released state. If the selected products are in the Draft status, you can update existing product versions or create new product versions. The map version capability is available only in Vlocity Product Designer.
- **[Object Type Version Mapping to Products Using Apex](https://help.salesforce.com/s/articleView?id=ind.comms_map_object_type_version_to_products_using_apex_.htm&release=264.0.0&type=5)**  
    Propagate object type version changes to multiple products by running Apex code in the developer console.