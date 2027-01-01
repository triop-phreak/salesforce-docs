---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83fec0ed3a2fb5d604016be2acdef25f13e2ce7b6ab896512305fb94c29dcf51
title: Extend the ProductDiscoveryContext Context Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_extend_productdiscoverycontext_context_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_extend_productdiscoverycontext_context_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ecd252d01f78e087ce8ce91292198d21501b736e60c68a57336bca00c003b7e
description: To add the nodes, attributes, mappings, and tags for your qualification procedure, extend the ProductDiscoveryContext context definition.
products:
  - Revenue Cloud
release: "264"
---
# Extend the ProductDiscoveryContext Context Definition

To add the nodes, attributes, mappings, and tags for your qualification procedure, extend the ProductDiscoveryContext context definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d148220e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148220e62 ">To extend context definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148220e62 ">Context Service Admin</td>

          </tr>
        </tbody>
      </table>

Product Catalog Management provides a Product Discovery Context Definition template for you. However, you can't edit this out-of-the-box template. Instead you must extend the context definition to make a version that you can customize.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note

Extend context definitions instead of cloning them. When you extend a context definition, you can use the Sync option to easily upgrade the extended definitions to their latest version. Extending a context definition also ensures that all the mandatory mappings are preserved.

Before you extend the built-in context definition, check to see if there's an extended context definition you can use. Some organizations already have a customizable context definition called BrowseProductsCtxDefinition. If so, you can simply customize the existing context definition.

To extend the Product Discovery Context Definition, follow these instructions:

1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Definitions**.
2. On the Standard Definitions tab, click ![Show actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_show_actions.jpg) corresponding to ProductDiscoveryContext, and then select **Extend**.
    
    See [Extend Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_extend_context_definitions.htm&type=5&language=en_US).
3. Enter a name, ensure that ProductDiscoveryContext is selected in the Inherited From field, and click **Next**.
4. If you don’t need to map the attributes in the CategoryProduct node to Product object fields, use the default mapping. To map the attributes in the CategoryProduct node to Product object fields, create a custom mapping.
    1. On the Map Data tab, click **Add Mapping**.
    2. Enter a name and description.
    3. Ensure that the Automatic Salesforce object mapping and the Mark as Default checkboxes are deselected.
    4. On the Mapping Intent Details page, ensure that Association, Hydration, Persistence, and Translation are selected.
    5. Click **Map**.
    6. Map CategoryProduct attributes to Product fields.
    7. Save the changes.
    8. On the Map Data tab, from the Context Definition dropdown of the new mapping, select **Input Mapping**.
    9. Click **Generate All Mappings**.
    10. In the Generate all mappings? window, click **Retain and Generate**.
    11. Save the changes.
    12. Click ![The Context Definitions button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_Context_Definitions_dropdown.png) corresponding to ProductDiscoveryMapping, and then click **Edit**.
    13. Deselect **Mark as Default**.
    14. Click ![Context Definitions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_Context_Definitions_dropdown.png) corresponding to the new mapping, and then click **Edit**.
    15. Select **Mark as Default**.
5. Add the nodes and attributes that are required for qualification or disqualification of products and categories.
    
    See [Create Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&type=5&language=en_US).
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)
    
    Important To use object mapping, make sure that the node has an “id” attribute and a corresponding unique tag.
6. Map the nodes and attributes to the corresponding entities and fields.
    
    See [Add Context Mapping](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&type=5&language=en_US).
7. [Activate the context definition](https://help.salesforce.com/s/articleView?id=ind.context_service_activate_context_definition.htm&language=en_US).

Update the context definition in:

- [Product Discovery Pricing Procedures](https://help.salesforce.com/s/articleView?language=en_US&id=ind.qocal_create_a_pricing_procedure_for_product_discovery.htm)
- [Qualification Rule Procedure](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_qual_rule_procedure_for_product.htm&type=5&language=en_US)
- [Product Discovery Settings](https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_product_discovery.htm&language=en_US)

#### See Also

- [Trailhead Module: Context Service Basics](https://trailhead.salesforce.com/content/learn/modules/context-service-basics)