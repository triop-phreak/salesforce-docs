---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61b51b874ccd6e32f882b66e613b95bbb7fce581c29fb4f88b88351f4b9acf7a
title: Map Data Feed Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_adv_config_data_feeds_maps_field_maps.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_maps_field_maps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ef209854183821eb22847d055c15205cc7582b618cf856dffb85533e22d1d6a
description: Set Field Mappings in Point of Sale to transform data from external sources into the format that Point of Sale uses. Field mappings use transformations and regular expressions. When you import data feeds, the field mappings ensure that your data is accurate and consistent. This consistency helps to streamline your retail operations.
products:
  - Commerce
release: "264"
---
# Map Data Feed Fields

Set Field Mappings in Point of Sale to transform data from external sources into the format that Point of Sale uses. Field mappings use transformations and regular expressions. When you import data feeds, the field mappings ensure that your data is accurate and consistent. This consistency helps to streamline your retail operations.

## Add Fields

You can add fields manually by typing the field names individually, or you can add many fields at once from a file. For CSV, TSV, and PSV files the field names should be in the first row of the file. In an XML file, you can select a parent tag and add all of the child tags that are found beneath the first instance of the specified parent tag.

1. In CMS, go to **Feeds** | **Field Mappings**.
2. Click the blue + icon

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note The Parent Tag is the tag used for a store entry but without the angle brackets. This can be found in the codebase. For example, in this code snippet, <store> is the parent tag used for store entries therefore, what should be entered into CMS is store.

```
<store>
  <name>
  <address>
  <city>
  <phone>
  <store-hours>
</store>
```

![A screenshot shows store entered as the parent tag.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_parent_tag.png)

## Map Fields

To map a Source Field to a Target Field:

1. In CMS, go to **Feeds** | **Field Mappings**.
2. Click a Source Field on the left to select it.
3. Click a Target Field on the right to create the mapping.

Once a mapping has been created, a line points from the Source Field on the left to the Target Field on the right.![A screenshot shows the mapping between the source product ID field and target ID field.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_mapping.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_important.png)

Important In the initial file upload, the required Target Fields (denoted by an asterisk) must be mapped so they can be available as columns. However, they don’t need to have values and just need to line up with the schema.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip The GTIN (Global Trade Item Number) field is required for full POS functionality, particularly for Cycle Count manual search. If your source catalog does not natively populate GTIN, you can map an alternative identifier (such as productId or SKU) to the GTIN target field to ensure products can be added to cycle counts via manual search. For more information, see [Learn about Cycle Counts in Point of Sale](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_modules_learn_about_cycle_counts_in_retail_cloud.htm&release=264.0.0&type=5 "Understand the distinctions among each Cycle Count type to best suit your retail environment.").

## Use Custom Target Fields

When a Source Field does not fit any of the default Target Fields, use a custom Target Field:

- CustomString
- CustomInt
- CustomDecimal
- CustomDateTime

A custom field can be referenced from different contexts like the search config and PDP.

## Map Many to One

It is common for a Target Field to be composed of multiple Source Fields. For example, a product description might be composed of various Source Fields that are transformed and ordered in a particular way. This functionality is easier to manage now. Click on a Target Field to select it and view all Source Fields that are mapped to it.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_tip.png)

Tip Click a Target Field to select it. To unselect a Target Field, click it again or click the BACK button in the top bar.

![A screenshot shows many field mapping to additional image link.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_map_many_to_one.png)

## Set Source Field Sort Order

First, select a Target Field to see the Source Fields that are mapped to it. To change the order in which the Source Fields are concatenated (i.e., the sort order), just drag and drop them into the desired order. ![A screenshot shows fields in sort order.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_set_source_field_sort_order.png)

## Edit Separating Characters

When many Source Fields are mapped to one Target Field, the source fields are concatenated and a separating character or characters is placed between the fields.

To edit the separating characters:

1. Select a target field to see the source fields that are mapped to it.
2. Then click the gear icon. ![A screenshot shows the gear icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_edit_separating_characters.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_example.png)

Example

**Replace Semicolons with Pipes**

Let's say that your feed contains a column called AlternateImages that contains a list of image URLs separated by semicolons. Instead of generating a new feed, you can use a field transformation to replace the semicolons with pipes so that it conforms with the Google spec.

1. Map AlternateImages to additional\_image\_link.
2. Click the mapping line to launch the Transform Function popup.
3. Select **Replace All** from the dropdown.
4. Type ; in **Find** and | in **Replace**.
5. Click **OK** then save.

## Find Source and Target Fields

To filter the Source Fields and Target Fields, type into the search bars above the fields. This feature helps you locate fields and create mappings quickly.

![A screenshot shows filtered lists of source and destination fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_filter_source_and_target_fields.png)

## Filter Source Fields for Inventory Events

While creating field mappings for Inventory Event Exports you can filter the source column further by using the Event Picker Pulldown Menu.

![A screenshot shows the event picker pull down menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_filter_source_fields_for_inventory_events.png)

## Create Field Transformations

![A screenshot shows the transform function dialog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_create_field_transformations.png)

Field transformations are used to manipulate the data inside of a column.

To create a field transformation:

1. Click on the mapping line.
2. Select the type of transformation.
3. Complete any required fields.
4. Click **OK** then save.

Field transformations are indicated by a circular icon on top of the field mapping arrow. The letter inside the icon corresponds with the type of transformation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note For examples of field transformations, refer to the [Transformations & Regular Expressions](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_maps_regx.htm&release=264.0.0&type=5 "Point of Sale data mapping uses transformations and regular expressions so you can get values in the correct formats. Use transformations such as applying arithmetic operations, formatting text, and converting date and time values. Regular expressions use patterns to find and replace strings to refine your data mapping.") article.

## Test a Field Transformation

To test a field transformation function:

1. Click on the mapping line to view the transformation function.
2. Click **Test Transformation**.
3. Enter an input value and click **Test**.![A screenshot shows test values in the transform function dialog.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_test_a_field_transformation.png)

## Map the ERP Config Field

Point of Sale includes a data mapping from the feed server, which will allow merchants to upload the store ERP configuration through the feed.

1. Click the blue + in the upper left next to Source Fields. Tip: Clicking the store\_erp\_configuration field will change the UI to something similar to this: ![A screenshot highlights the plus icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_map_the_erp_config_field_step1.png)
2. Select **Add Field Manually**.
3. You will need to add new fields that the store ERP requires. E.g., storeDepartmentId, storeLocationId, storeCustomerId. The key names are referenced in the CSV. ![A screenshot shows the specification of a field name.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_map_the_erp_config_field_step3.png)
4. Map all the keys to the store\_erp\_configuration under Target Fields. ![A screenshot shows an example field mapping.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_map_the_erp_config_field_step4.png)
5. Click on the Composite icon (C) to modify the transform using these rules:
    1. First field transformation rule example:
    2. Transformation 1 Replace Value: `{"fieldName":`"![A screenshot shows transformation 1.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_map_the_erp_config_field_step5_1a.png)
    3. Transformation 2 Replace Value: `"` ![A screenshot shows transformation 2.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_map_the_erp_config_field_step5_1b.png)
    4. Middle field transformation rule example (Note: The store ERP could contain multiple middle fields):
    5. Transformation 1 Replace Value: ,`"fieldName":"`![A screenshot shows transformation 1.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_map_the_erp_config_field_step5_2a.png)
    6. Transformation 2 Replace Value: `"` ![A screenshot shows transformation 2.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_map_the_erp_config_field_step5_2b.png)
    7. End field transformation rule example:
    8. Transformation 1 Replace Value: `,"fieldName":"` ![A screenshot shows transformation 1.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_map_the_erp_config_field_step5_3a.png)
    9. Transformation 2 Replace Value: `"}` ![A screenshot shows a transformation 2.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_map_the_erp_config_field_step5_3b.png)
6. If null is passed to the fields, then the ERP configuration will remain as the old ERP configuration in the Point of Sale database.

You can modify the order of the Source Fields by clicking and dragging the double vertical ellipsis. But _make sure_:

- The first (top) field follows the[First field transformation rule](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_maps_field_maps.htm&release=264.0.0&type=5).
- Any middle field follows the [Middle field transformation rule](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_maps_field_maps.htm&release=264.0.0&type=5).
- The last (end) field follows the [End field transformation rule](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_data_feeds_maps_field_maps.htm&release=264.0.0&type=5).

![A screenshot shows the handles used for ordering source fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_adv_config_data_feeds_maps_field_maps_map_the_erp_config_field_tip.png)

## Additional Tips

- Use labs environment - When testing a new feed or changes to field mappings do these tests in the labs environment.
- Debug with small files - When debugging, don't use large feed files. Modify the file so that it is as small as possible but still allows for debugging.
- Use regex tools - Use tools, i.e., [regex101](https://regex101.com/) and [Java Regular Expression Tester](https://www.freeformatter.com/java-regex-tester.html) when working with regular expressions.