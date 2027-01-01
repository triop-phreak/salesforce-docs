---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2dcf897e5bf11b1805e8dbcbef5609a325af52f760f2e911c6e41fc7be4cf2e
title: Set Up Product Deep Cloning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_set_up_product_deep_clone.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_set_up_product_deep_clone.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfec6acef0315932558844d348f71d8d639076ea9b9cf931567c1194fb030181
description: Customize the product deep clone settings to add the appropriate context definition and expression set.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Product Deep Cloning

Customize the product deep clone settings to add the appropriate context definition and expression set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d209420e40">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209420e40 ">To set up a product deep clone:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209420e40 "> Product Designer </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find Box, enter **Deep Clone Product Settings**, and select it.
2. Select the required context definition and expression set.
    
    You can choose only the ProductDeepCloneContext context definition or a context definition extended from ProductDeepCloneContext.
    
    ProductDeepCloneContext is available as the default context definition. You can extend the ProductDeepCloneContextcontext definition to add standard or custom fields and objects.
    
    Always define context tags on relationship nodes, not on canonical nodes. When performing ExpressionSet calculations, reference context tags from these relationship nodes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Scenario 1: Include a custom field.

You have a custom field on a Product X and want it included in the deep-cloned product, you need to include this custom field in the product X deep clone definition. Extend the product X deep clone definition to include the custom field. Make sure to map this field to the corresponding SObject field in the context mapping.

Scenario 2: Include an extended object.

You have an extended object related to Product X and want to include it in the deep cloned product, extend the product X deep clone definition to include the extended object. Define the appropriate relationship mapping between the two objects within the context definition. Include the fields of the extended object that you want to deep clone.

Scenario 3: Modify field values.

If the current product has a date field set to "TODAY," and you want the cloned product to have a date field set to "TODAY + 10 days," you can define a rule within the expression set to achieve this. Further, the date field must be present in the context definition and must have a context tag defined.