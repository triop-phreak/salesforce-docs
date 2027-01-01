---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adf3ca825e81c0eba62bb00017c80cd4d168183321dc04786c6dab03f3268e45
title: Import Boost and Bury Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_import_boost_and_bury_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_import_boost_and_bury_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bb0a40a615bf656a2aaaff3b8758aa3f4381f48f99e7b82532493bb2a8ef3bd
description: Use search import and export to create, update, or replace boost and bury rules in bulk on your B2C Commerce storefront.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import Boost and Bury Rules

Use search import and export to create, update, or replace boost and bury rules in bulk on your B2C Commerce storefront.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Search** | **Import & Export**.
2. In the Import and Export Files section, click **Upload** and upload your sort file. See the example sort file.
3. In the Sorting Rules section, click **Import**, select the uploaded file, and click **Next**.
4. After validation, select an operation: **Merge**, **Update**, **Replace**, or **Delete**.
5. Click **Next** to run the import.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_example.png)

Example

Set `object-type` on a `boostable-attribute` element to identify where the attribute comes from. Valid values are `Product` (the default), `ProductActiveData`, and `ProductAvailability`. A rule can target an availability attribute only if you import it as a boostable attribute with `object-type="ProductAvailability"`. The example uses the `ats` availability attribute (available to sell).

Valid availability attribute IDs are `ats`, `availability`, `isOrderable`, `skuCoverage`, and `timeToOutOfStock`. To match these IDs to the attribute names in Business Manager, see [Availability Attributes](https://help.salesforce.com/s/articleView?id=cc.b2c_boost_and_bury_rules.htm&release=264.0.0&type=5). Import each one with `object-type="ProductAvailability"` and `system="true"`. Every `boostable-attribute` element requires `system`. Set it to `true` for system attributes, including all availability and active data attributes, and to `false` for custom attributes. For boolean attributes such as `isOrderable`, use `true` or `false` (not case-sensitive). The values `1` and `0` aren't valid.

There's no separate bury flag in the import file. To bury products, set a negative `factor` on the rule. The factor can be from -100 through 100, but it can't be 0. For example, a rule with `factor="-50"` and a target of `attribute-name="isOrderable"`, `attribute-value="false"`, and `operator="is equal"` buries products that aren't orderable. The example file includes this rule.

Set `operator` on a `boost-bury-target` element to one of these values: `is equal`, `is not equal`, `contains`, `starts with`, `is greater than`, `is less than`, `is defined`, or `is not defined`. If you omit `operator`, the target uses `is equal`. Availability and active data attributes support only some operators. See [Availability Attributes](https://help.salesforce.com/s/articleView?id=cc.b2c_boost_and_bury_rules.htm&release=264.0.0&type=5).

```
<boostable-attribute attribute-id="name" system="true"/>

 <boostable-attribute attribute-id="viewsDay" system="true" object-type="ProductActiveData"/>

 <boostable-attribute attribute-id="ats" system="true" object-type="ProductAvailability"/>

 <boostable-attribute attribute-id="isOrderable" system="true" object-type="ProductAvailability"/>

 <boost-bury-rule rule-id="active bnb rule 2" active-flag="true" factor="50" target-logical-operator="AND">
   <description>Rule for view equals 1</description>
   <boost-bury-qualifier type="Search Term Scope" value="dress"/>
   <boost-bury-target attribute-name="viewsDay" attribute-value="1" operator="is equal"/>
 </boost-bury-rule>

 <boost-bury-rule rule-id="availability bnb rule 1" active-flag="true" factor="50" target-logical-operator="AND">
   <description>Rule for ATS greater than 100</description>
   <boost-bury-qualifier type="Search Term Scope" value="dress"/>
   <boost-bury-target attribute-name="ats" attribute-value="100" operator="is greater than"/>
 </boost-bury-rule>

 <boost-bury-rule rule-id="availability bnb rule 2" active-flag="true" factor="-50" target-logical-operator="AND">
   <description>Bury products that aren't orderable</description>
   <boost-bury-target attribute-name="isOrderable" attribute-value="false" operator="is equal"/>
 </boost-bury-rule>

 <boost-bury-rule rule-id="product bnb rule 1" active-flag="true" factor="50" target-logical-operator="AND">
   <description>rule name equals floral</description>
   <boost-bury-qualifier type="Search Term Scope" value="dress"/>
   <boost-bury-target attribute-name="name" attribute-value="Floral" operator="is equal"/>
 </boost-bury-rule>
```