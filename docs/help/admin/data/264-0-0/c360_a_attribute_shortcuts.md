---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9190ac8c6a1183cc7bf9e58cf7abb25a00a4b5baa7c90b1c3d3f8f87161cf398
title: Simplify Segment Filters with Shortcuts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_attribute_shortcuts.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_attribute_shortcuts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f35d78129ea9420e33570f0133d2b9142d4582759bb35f6f76be6b4e7d8a734
description: Save commonly used segment filter attributes with their data model paths as shortcuts to reuse them across segments and activations. Instead of navigating the attribute library to find the right data model object (DMO), path, and attribute each time, you can select a saved shortcut that has the required configuration.
products:
  - Data 360
release: "264"
---
# Simplify Segment Filters with Shortcuts

Save commonly used segment filter attributes with their data model paths as shortcuts to reuse them across segments and activations. Instead of navigating the attribute library to find the right data model object (DMO), path, and attribute each time, you can select a saved shortcut that has the required configuration.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

When you build segments, finding the right attribute often requires knowledge of your organization's data model, including which DMOs to use and which paths connect them. Attribute shortcuts reduce that complexity by saving the segment-on object, path, and target attribute as a reusable filter. Create a shortcut one time, and any user with segment-building permissions can use it across segments. You can apply the same filter criteria consistently.

Attribute shortcuts appear in a dedicated Shortcuts tab in the attribute library panel alongside the existing data model tab. The Shortcuts tab appears only after you save your first shortcut.

## How Attribute Shortcuts Work

Each attribute shortcut stores these components.

- The segment-on object that segments are built on
- The object path from the segment-on object to the target DMO
- The target attribute on the final DMO in the path

When you add a shortcut to a segment, Data 360 applies the saved path and attribute configuration automatically. You then configure only the operator and values for your filter criteria.

Attribute shortcuts operate at the filter level, not the container level. A shortcut stores the attribute itself and its path but doesn't capture container-level context, such as aggregation settings or other filters in the same container.

## Considerations

Keep these points in mind when working with attribute shortcuts.

- Use a unique name for every shortcut. If you try to save a shortcut with a name that's in use, you're prompted to select a different name.
- Each attribute path can have only one shortcut. If a shortcut exists for a given path, you can use the existing shortcut or provide a unique path to create one.
- Shortcuts are scoped to the data space where they're created.
- Shortcuts are saved at the org level.
- Shortcuts are packageable through DataKits, making them deployable across orgs and sandbox-compatible.
- Attribute shortcuts are limited to 500 per tenant as a guardrail.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

A data specialist at a retail company frequently builds segments based on products that customers have purchased. The path from the Unified Individual profile through email to Product involves multiple DMOs. Instead of navigating this path each time, the specialist saves it as an attribute shortcut called "Product Drill Up" with the path Unified → Email → Product. Now, any team member building a segment can drag the "Product Drill Up" shortcut to the canvas and immediately start configuring filter values without knowing the underlying data model structure.

- **[Create an Attribute Shortcut](https://help.salesforce.com/s/articleView?id=data.c360_a_create_attribute_shortcut.htm&release=264.0.0&type=5)**  
    Save a frequently used attribute and its data model path as a shortcut so that you and other segment builders can reuse it without navigating the full attribute library each time.
- **[Build a Segment with Attribute Shortcuts](https://help.salesforce.com/s/articleView?id=data.c360_a_build_segment_attribute_shortcuts.htm&release=264.0.0&type=5)**  
    Speed up segment creation by using attribute shortcuts that store filter attributes with preconfigured data model paths. Instead of browsing the full attribute library, select from shortcuts that your team has set up.