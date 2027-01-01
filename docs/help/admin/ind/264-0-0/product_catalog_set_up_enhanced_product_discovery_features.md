---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 580e9f5dca3809fe4dadbf268f16efbd71ed8edaac711b622dd363bba3e3febc
title: Set Up Enhanced Product Discovery Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_set_up_enhanced_product_discovery_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_set_up_enhanced_product_discovery_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9e68a65892f466032a481c3f1b91028aa14c5279c4d5d6101400f918c4f455d
description: Turn on enhanced Product Discovery features so that Product Discovery can show transaction previews, configuration rule outcomes, and rule-based recommendations, and automatically save product changes while users browse the catalog.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Enhanced Product Discovery Features

Turn on enhanced Product Discovery features so that Product Discovery can show transaction previews, configuration rule outcomes, and rule-based recommendations, and automatically save product changes while users browse the catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d38944e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38944e64 ">To manage enhanced product discovery:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38944e64 ">Product Catalog Management Designer</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Product Discovery is enabled in your org.
- Product Catalog Management is configured for the catalog you use for quoting.

## Turn On Enhanced Product Discovery Features

1. From Setup, in the Quick Find box, enter Product Discovery, and then select **Product Discovery Settings**.
2. Turn on **Transaction Preview, Configuration Rules, Product Recommendations, and Auto Save**.

## Configure Constraint Rules for Product Discovery

In Product Configurator, you can define rules in a constraint model to control how products behave during Product Discovery, including which products are disabled, which products are recommended, and which messages users see. After you activate the model, Product Discovery evaluates these rules in real time as users add products to the transaction.

1. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note
    
    Set the virtual type annotation to true for the transaction type so Product Discovery can evaluate rules against the transaction header, such as a Quote or Order, during catalog browsing.
    
    Set up Constraint Rules Engine for Product Configurator. See [Set Up Constraint Rules Engine for Product Configurator](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_constraints_engine.htm&release=264.0.0&type=5 "Before you define product configuration rules and constraints by using Constraint Rules Engine, set up Constraint Rules Engine for Product Configurator.")
2. [Create a Constraint Model](https://help.salesforce.com/s/articleView?id=ind.product_configurator_create_a_constraint_model.htm&release=264.0.0&type=5 "To create a constraint model, in the Constraint Models app, name the constraint model and specify a context definition.")
3. In the constraint model, add or update rules that evaluate transaction line items.
    
    Use disable rules to make products unavailable when the current transaction meets specific conditions. Use message rules to show info, warning, or error messages when the current transaction meets specific conditions. Use recommendation rules to show related or add-on products based on the current transaction, without blocking selection.
4. Save your changes to the constraint model.
5. Activate the updated model so Product Discovery evaluates the rules at run time.
    
    For detailed rule authoring, see the [Constraint Modeling Language](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/cml_what_is_constraint_modeling_language.htm)