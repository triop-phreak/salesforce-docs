---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a2d939f901b666d8f3be1d13bb64a4e70fe26f8bc56d569a706aa1f28cd02be
title: Create Product Related Component Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_create_product_related_component_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_create_product_related_component_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35ea4ffc5923e3cfdaac70311e158ba5ca10b4af3cfdb04a8b6589d1ac16da55
description: Make sure that the parent and child products exist in the product catalog, the required Manufacturing Cloud features are enabled, and your team can access the Product and Product Related Component objects. Apply relationship roles and flags consistently to maintain data integrity.
products:
  - Manufacturing
release: "264"
---
# Create Product Related Component Records

Make sure that the parent and child products exist in the product catalog, the required Manufacturing Cloud features are enabled, and your team can access the Product and Product Related Component objects. Apply relationship roles and flags consistently to maintain data integrity.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From the App Launcher, find and select Products.
2. Select New, and create the parent product (finished good).
3. Repeat the preceding step for each child product, component, or part.
4. From the App Launcher, select Product Related Component. You can also access Product Related Component from the Product Related Components related list on the parent Product record.
5. Select New.
6. Select the parent and child products, specify how the component relates to the parent, and configure whether the component is required or optional.
7. Define the quantity, scaling behavior, and component sequence.
8. Save your changes.
9. On the parent Product record, verify that the new record appears in the Product Related Components related list.

The Product Related Component record links the component to the parent product.

For field descriptions, see [Product Related Component](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productrelatedcomponent.htm).