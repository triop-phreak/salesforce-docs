---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f0dc469d2d96328b5a5b357d6edcab73095a6aceb991d2c9cad862f77b763ee
title: Use Type Ahead Block with Omnistudio Data Mapper (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_use_type_ahead_block_with_dataraptor.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_use_type_ahead_block_with_dataraptor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 660e5d4c5d66591e6bf16c224ee9a7838326d0d12567af1fe4bf03872be003b4
description: For the managed package runtime, retrieve an object record using a Type Ahead Block with a Data Mapper. For example, type a few letters of an Account Name in the Type Ahead Block, and the Data Mapper finds the Account records with Names containing those letters.
products:
  - Omnistudio
release: "264"
---
# Use Type Ahead Block with Omnistudio Data Mapper (Managed Package)

For the managed package runtime, retrieve an object record using a Type Ahead Block with a Data Mapper. For example, type a few letters of an Account Name in the Type Ahead Block, and the Data Mapper finds the Account records with Names containing those letters.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Type Ahead Blocks usually use Name but can use another field. The following task steps use Name.

To download an example Type Ahead Omniscript and its Data Mapper Extract that you can import, click [here](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/Qg000000w2mD/OjGQe2sHBY06pSxghTIqYp0.VeblOTYoj5stuQ.fI0Y).

1. Create a Data Mapper Turbo Extract or a Data Mapper Extract with a filter of Name **LIKE** Key. If needed, you can add other filters.
2. Add a Step component to your Omniscript, or use the first Step.
3. [Add a Type Ahead Block](https://help.salesforce.com/s/articleView?id=xcloud.os_add_and_configure_a_type_ahead_block.htm&release=264.0.0&type=5 "For the managed package runtime, configure how users can create and edit records in Edit Block.") to the Step in your Omniscript.
4. In the Type Ahead Block Properties, set the **Typeahead Key** to Name.
5. Drag an [Omnistudio Data Mapper Turbo Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_turbo_action.htm&release=264.0.0&type=5 "For the managed package runtime, beginning with Vlocity Insurance and Health Spring '20, Invoke a Data Mapper Turbo Extract to retrieve data from a single Salesforce object. Unlike a standard Data Mapper Extract, a Data Mapper Turbo Extract doesn't support formulas or complex field mappings.") or [Omnistudio Data Mapper Extract Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_extract_action.htm&release=264.0.0&type=5 "For the managed package runtime, invoke a Data Mapper Extract to retrieve data from one or more related Salesforce objects. You can also use formulas and complex field mappings.") component into the structure of the Type Ahead Block.
6. In the Data Mapper Action Properties, set the **Data Mapper Interface** to the name of the Data Mapper Turbo Extract or Extract you created.
7. To pass the Type Ahead Block input to the Data Mapper, in the Data Mapper Extract Action Properties, go to **Input Parameters**. Set one **Data Source** to the **Name** of the Type Ahead Block, for example TypeAhead1. Set the corresponding **Filter Value** to Key.
8. Set any other **Input Parameters** that the Data Mapper Extract requires for other filters.
9. For a Data Mapper Turbo Extract, make sure the **Response JSON Path** in the Omniscript's Data Mapper Turbo Action matches the Data Mapper Turbo Extract's **Extract Output Path**.
10. (Optional) Add fields to the Type Ahead Block. To populate the fields, set the element names to match the Data Mapper Turbo Extract or Extract's Output JSON Path fields.
    
    For more information on populating elements, see [Load Salesforce Data into an Omniscript Using an Omnistudio Data Mapper (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_load_salesforce_data_into_omniscript_using_dataraptor.htm&release=264.0.0&type=5 "For the managed package runtime, add Salesforce data to your Omniscript using a Data Mapper Turbo Action or Data Mapper Extract Action.").
11. To populate subsequent Omniscript elements with data from the Type Ahead Block's Data Mapper, use `%StepName:TypeAheadName-Block:DROutputField%`, for example `%Step1:TypeAhead1-Block:AnnualRevenue%`.