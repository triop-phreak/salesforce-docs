---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 118995f352e6cf1b787137683d68cd94b2d204ab0856b3fe977aed0c9899e563
title: Update References to Omnistudio Components After Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_migrate_update_references_to_dataraptors_from_apex_after_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_migrate_update_references_to_dataraptors_from_apex_after_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33b0f8c204f4da889227e23b2a17feee09ea298118dd037f51fb1990488611ba
description: In the standard object data model, Data Mapper names, Flexcard names, and Omniscript and Integration Procedure types and subtypes can contain only alphanumeric characters.
products:
  - Omnistudio
release: "264"
---
# Update References to Omnistudio Components After Migration

In the standard object data model, Data Mapper names, Flexcard names, and Omniscript and Integration Procedure types and subtypes can contain only alphanumeric characters.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

When you use the Omnistudio Migration Tool to migrate these Omnistudio components:

- Omniscripts: It automatically updates Omniscript references within Flexcards. However, if your Omniscript is referenced in other places, like Apex or other dependencies, and its name includes special characters, you must manually rename those references.
- Flexcards: It automatically updates Flexcard references within Omniscripts. However, if your Flexcard is referenced in other places, like Apex or other dependencies, and its name includes special characters, you must manually rename those references.
- Integration Procedures: It automatically updates Integration Procedure references within Flexcards and Omniscripts. However, if your Integration Procedure is referenced in other places, such as in Apex or other dependencies, or the type or subtype name contains special characters, you must manually rename those references or the type or subtype.
- Data Mappers: It automatically updates Data Mapper references within Flexcards, Omniscripts, and Integration Procedures. However, if your Data Mapper is referenced in other places, such as in Apex or other dependencies, and its name includes special characters, you must manually rename those references.

Data Mappers are called through the DRGlobal. Therefore, you can find references to Data Mappers in Apex classes by searching in `.cls` files retrieved through the Metadata API or Salesforce CLI. If you change a reference to a Data Mapper in Apex, then create a corresponding Data Mapper with the new name using the custom data model.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_example.png)

Example

```
/* Specify Data Mapper extract or transform to call */
String DRName = 'DataMapperName'; 
/* Populate the input JSON */
Map<String, Object> myTransformData = new Map<String, Object>{'MyKey'=>'MyValue'}; 
/* Call the Data Mapper */
vlocity_ins.DRProcessResult result = vlocity_ins.DRGlobal.process(myTransformData, DRName); 
/* Deserialize the Data Mapper output for processing in Apex */ 
List<Map<String, Object>> myTransformResult = (List<Map<String, Object>>)result.toJsonList();
```