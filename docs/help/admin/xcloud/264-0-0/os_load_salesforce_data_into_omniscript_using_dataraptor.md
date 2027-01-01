---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 915dd6b9169961863b7a8266eed17972f878899f4a90e931726c1b925ceaf844
title: Load Salesforce Data into an Omniscript Using an Omnistudio Data Mapper (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_load_salesforce_data_into_omniscript_using_dataraptor.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_load_salesforce_data_into_omniscript_using_dataraptor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7468583458d1d7059abb1615bde0be8e100c32cbb45aca15f5932e5d78f61a1d
description: For the managed package runtime, add Salesforce data to your Omniscript using a Data Mapper Turbo Action or Data Mapper Extract Action.
products:
  - Omnistudio
release: "264"
---
# Load Salesforce Data into an Omniscript Using an Omnistudio Data Mapper (Managed Package)

For the managed package runtime, add Salesforce data to your Omniscript using a Data Mapper Turbo Action or Data Mapper Extract Action.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. To get data from Salesforce into Omniscript elements, create a Data Mapper Turbo Extract or Data Mapper Extract. See [Omnistudio Data Mapper Turbo Extract Overview (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_turbo_extract_overview.htm&release=264.0.0&type=5 "For the managed package runtime, a Data Mapper Turbo Extract retrieves data from a single Salesforce object type, with support for fields from related objects. You can filter the data and select the fields to return. Unlike a standard Data Mapper Extract, a Data Mapper Turbo Extract doesn't support formulas. There’s no Output tab, so you can't use mappings to structure the output. Custom JSON, default values, attributes, and translations aren't supported.") or [Omnistudio Data Mapper Extract Overview (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_extract_overview.htm&release=264.0.0&type=5 "For the managed package runtime, Data Mapper Extracts read Salesforce data and return results in JSON, XML, or custom formats. You can filter the data and select the fields to return. Formulas, attributes, default values, and translations are supported. Extracts typically provide Omniscripts, Integration Procedures, and Cards with the data they require.").
2. Make sure the inputs from the Omniscript match the filter values on the Data Mapper's **Extract** tab.
    
    For example, if the Data Mapper has the filter `Name LIKE Key`, make sure the Omniscript's Data Mapper Turbo Action or Data Mapper Extract Action has an Input Parameter with a **Filter Value** of Key.
3. For a Data Mapper Turbo Extract, make sure the **Response JSON Path** in the Omniscript's Data Mapper Turbo Action matches the Data Mapper Turbo Extract's **Extract Output Path**.
4. Make sure the Data Mapper's output field names match the Name values of Omniscript elements that you want to populate with the data.
    
    For a Data Mapper Turbo Extract, this direct matching only works for the primary object fields, and you can't change the field names. For a Data Mapper Extract, you can name the **Output JSON Path** fields so they match the Name values of Omniscript elements.
    
    For example, if a Data Mapper's output field is named LastName, make sure the Text input element in the Omniscript that it populates is also named LastName.
5. To retrieve related object fields from a Data Mapper Turbo Extract, use the Omniscript element's Default Value property.
    
    For example, if the Data Mapper Turbo Action is in a Type Ahead block, change the Default Value to something like `%Step1:TypeAhead1-Block:Account:Name%`.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note To avoid overwriting JSON nodes for related object fields, make sure Data Mapper Turbo Extract output JSON nodes and Name values of Omniscript elements **don't** match.

To make Data Mapper Extract mapping easier, run the Omniscript in Preview, and in the Step with the elements to be populated, copy the **Data JSON** that corresponds to those elements. You can paste this Data JSON into the **Expected JSON Output** pane on the Data Mapper's **Output** tab, which populates the **Output JSON Path** fields.