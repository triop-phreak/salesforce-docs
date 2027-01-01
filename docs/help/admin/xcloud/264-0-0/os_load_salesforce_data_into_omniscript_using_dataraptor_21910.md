---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92af0dda799533bfd3e8a947831c568ccdc2f9024a2a02e0321246649814b2c0
title: Load Salesforce Data into an Omniscript Using an Omnistudio Data Mapper
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_load_salesforce_data_into_omniscript_using_dataraptor_21910.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_load_salesforce_data_into_omniscript_using_dataraptor_21910.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7936e95942e56c9d4c78da8c8514d7e0c4ef545c9f4c8f95723e974c64a7dca7
description: Add Salesforce data to your Omniscript using a Data Mapper Turbo Action or Data Mapper Extract Action.
products:
  - Omnistudio
release: "264"
---
# Load Salesforce Data into an Omniscript Using an Omnistudio Data Mapper

Add Salesforce data to your Omniscript using a Data Mapper Turbo Action or Data Mapper Extract Action.

1. To get data from Salesforce into Omniscript elements, create a Data Mapper Turbo Extract or Data Mapper Extract. See [Omnistudio Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_dataraptors_45587.htm&release=264.0.0&type=5 "Use Omnistudio Data Mappers to declaratively retrieve, write, and modify data between Salesforce and other Omnistudio components. While you can process data with custom code (such as Apex classes), Omnistudio Data Mappers are faster to build, easier to update, and simpler to manage. They’re also reusable, helping you to move solutions quickly from development to production.").
2. Make sure the inputs from the Omniscript match the filter values on the Data Mapper's **Extract** tab.
    
    For example, if the Data Mapper has the filter `Name LIKE Key`, make sure the Omniscript's Data Mapper Turbo Action or Data Mapper Extract Action has an Input Parameter with a **Filter Value** of Key.
3. For a Data Mapper Turbo Extract, make sure the **Response JSON Path** in the Omniscript's Data Mapper Turbo Action matches the Data Mapper Turbo Extract's **Extract Output Path**.
4. Make sure the Data Mapper's output field names match the Name values of Omniscript elements that you want to populate with the data.
    
    For a Data Mapper Turbo Extract, this direct matching only works for the primary object fields, and you can't change the field names. For a Data Mapper Extract, you can name the **Output JSON Path** fields so they match the Name values of Omniscript elements.
    
    For example, if a Data Mapper's output field is named LastName, make sure the Text input element in the Omniscript that it populates is also named LastName.
5. To retrieve related object fields from a Data Mapper Turbo Extract, use the Omniscript element's Default Value property.
    
    For example, if the Data Mapper Turbo Action is in a Type Ahead block, change the Default Value to something like `%Step1:TypeAhead1-Block:Account:Name%`.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
    
    Note To avoid overwriting JSON nodes for related object fields, make sure that the output JSON nodes of Data Mapper Extract and Data Mapper Turbo Extract and the Name values of Omniscript elements do not match.

To make Data Mapper Extract mapping easier, run the Omniscript in Preview, and in the Step with the elements to be populated, copy the **Data JSON** that corresponds to those elements. You can paste this Data JSON into the **Expected JSON Output** pane on the Data Mapper's **Output** tab, which populates the **Output JSON Path** fields.