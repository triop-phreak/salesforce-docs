---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dd4b72d35c13ce1ad1d065ecca2e3c43c65ddeb0f721a7fdc4b75029e759ae0
title: List Group and List Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/bre_list_filters_and_list_groups_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.bre_list_filters_and_list_groups_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b47fa227e82e1da570a83ce03547e4c679fe7004d1420eedd0d864ff6fedd4b7
description: "A list group step element filters items in a list based on the filter conditions, and then performs further operations on the filtered list. A list group can have these elements: list filter, calculation, lookup table, and business element. A list filter is always the first step in a list group, and defines how items in list variables are filtered. A list group can have only one list filter, but multiple calculation, lookup table, or business elements."
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# List Group and List Filter

A list group step element filters items in a list based on the filter conditions, and then performs further operations on the filtered list. A list group can have these elements: list filter, calculation, lookup table, and business element. A list filter is always the first step in a list group, and defines how items in list variables are filtered. A list group can have only one list filter, but multiple calculation, lookup table, or business elements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note You can add a business element to a list group only if your Salesforce org has a business element. The business element must have the same usage type as the expression set whose version the element is to be added to.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_example.png)

Example Donisha, a rule designer, wants to design an expression set version to filter items in an apparel catalog based on the item’s fabric and size. She then wants to apply a 10 percent discount on the price of such filtered list items. Here’s how she configures the expression set and its version:

- Creates an expression set that’s associated with a context definition that has attribute tags that store various details related to the apparel catalog.
- Adds a list group step element to the expression set version.
- Configures the list filter in the list group, to filter items from the catalog that are made from cotton or have the size S.
- Adds a calculation step to calculate the updated price of the filtered items after deducting 10% from the price.

![List group example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/list_group_example.png)

In this image, the items listed under ApparelCatalog are context definition tags that appear as list variables in the version. In the list filter, Donisha adds two conditions: The Fabric is cotton or the Size is S. The filter shows the items from the apparel list that meet either condition. Donisha then adds a calculation step to get the updated price for the filtered items. Price is a tag from the ApparelCatalog context definition and is used as a list variable in the calculation. Therefore, when the expression set runs, the updated price is written back to the context definition.

She then simulates the version to verify that her rule works as expected.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/images/icon_note.png)

Note To simulate expression set versions that use list variables in the steps, use the Advanced input mode to enter your inputs in JSON format.

![Advanced input mode in simulation](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/list_group_example1.png)

Here’s how she simultaneously passes multiple sets of input values for the simulation.

```
{
  "ApparelCatalog": [
    {
      "Size": "M",
      "Price": "50",
      "Fabric": "Silk"
    },
    {
      "Size": "S",
      "Price": "45",
      "Fabric": "Linen"
    },
    {
      "Size": "S",
      "Price": "40",
      "Fabric": "Cotton"
    },
    {
      "Size": "L",
      "Price": "55",
      "Fabric": "Cotton"
    }
  ]
}
```

The simulation results indicate that the filter condition evaluated to true for three of the four values passed for the list variables.

![List filter simulation example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/list_group_example2.png)

Here’s the corresponding discounted price of the filtered items.

![List group's simulation on calculation element.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/list_group_example3.png)