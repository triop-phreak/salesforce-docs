---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 207bd9b6018ef93241cc2c15759f1bc530d8c8f2cda3f4405f61eda24ee23673
title: Import and Export Dynamic Categorization Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_import_and_export_dynamic_categorization_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_import_and_export_dynamic_categorization_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c75b516193d5de5cc40c6e8233120c938d58813f925ca2966b0a1f58c8922786
description: In Business Manager, easily import and export dynamic categorization rules, including the excluded product list. The Catalogs Import & Export feature now updates the catalog.xsd schema with detailed information on categorization rules and excluded products within the catalog tag structure. Previously, you couldn’t import and export the dynamic categorization rules.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import and Export Dynamic Categorization Rules

In Business Manager, easily import and export dynamic categorization rules, including the excluded product list. The Catalogs Import & Export feature now updates the catalog.xsd schema with detailed information on categorization rules and excluded products within the catalog tag structure. Previously, you couldn’t import and export the dynamic categorization rules.

**How:** The catalog.xsd now includes this information structure.

```
<catalog>
    <category category-id="category-1">
        <categorization-rules-and-excluded-products>
            <categorization-rules xml:lang="locale" site-id="site-id" primary-category-assignment="true" classification-category-assignment="false">
                <categorization-rule id="rule-id" enabled-flag="true" exclusion="false">
                    <categorization-condition id="condition-id" attribute-id="attribute-id" operator="equals">
                        <attribute-value>attribute value name</attribute-value>
                    </categorization-condition>
                    <categorization-condition id="condition-id" attribute-id="attribute-id" operator="equals">
                        <attribute-value>attribute value name</attribute-value>
                    </categorization-condition>
                </categorization-rule>
                <categorization-rule id="rule-id" enabled-flag="true" exclusion="false">
                    <categorization-condition id="condition-id" attribute-id="attribute-id" operator="equals">
                        <attribute-value>attribute value name</attribute-value>
                    </categorization-condition>
                </categorization-rule>
            </categorization-rules>
            <categorization-excluded-products>
                <categorization-excluded-product product-id="product-id1"/>
                <categorization-excluded-product product-id="product-id2"/>
            </categorization-excluded-products>
        </categorization-rules-and-excluded-products>
    </category>
</catalog>
```

If there is no tag `<categorization-rules-and-excluded-products>` and it's elements in the import file, no changes will be applied to the existing rules and excluded products.

To delete all existing rules and product exclusions in the respective category during import, use the empty tag within the category tag `<categorization-rules-and-excluded-products/>`.

If content is set within the `<categorization-rules-and-excluded-products>` tag, it replaces all the existing rules and excluded products for the respective category with the ones mentioned in the current tag.

#### See Also

- [Rule-Based Categorization for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_dynamic_categories.htm&language=en_US)
- [Create a Rule-Based Categorization Rule Set for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_dynamic_categorization_rule.htm&language=en_US)