---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4579d4531deee822a380efac671bcb51eb02ce1d67bbc89db6a031407eb1161c
title: Create Custom Context Definition and Map Attribute to Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_create_custom_context_definition_and_map_attribute_to_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_create_custom_context_definition_and_map_attribute_to_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be71db9b488e52e7f9c2a7f0d1acc7e5762f0d3e98db7f0b57f8a64be84f4f4f
description: Extend a standard definition that you want to inherit all the standard components such as nodes, attributes, and mappings. Then customize the extended definition based on your requirements by adding components to it.
products:
  - Revenue Cloud
release: "264"
---
# Create Custom Context Definition and Map Attribute to Field

Extend a standard definition that you want to inherit all the standard components such as nodes, attributes, and mappings. Then customize the extended definition based on your requirements by adding components to it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d176287e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d176287e43 ">To extend a standard definition:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d176287e43 ">
              <p style="margin-bottom:0;">DRO Admin User</p>
            </td>
          </tr>
        </tbody>
      </table>

Prerequisite: [Enable Permission for Context Service Users](https://help.salesforce.com/s/articleView?id=ind.dro_enable_permission_for_users.htm&release=264.0.0&type=5 "Create and manage context definitions easily and efficiently by assigning permission set licenses to your users. Add permissions to specific user personas to complete the work assigned to their role. System admin users have default access to Context Service without requiring any specific permission set licenses.").

To make sure that your nodes and attributes are updated with the right input data, create a mapping structure for your context definition. After you create your context definition, search for objects, and click the node and attribute icons that you want to connect to the object fields to start mapping.

1. From Setup, in the Quick Find box, enter Context Definitions and select it.
2. For the SalesTransactionsContext record, click ![Down Arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/icons/dro_down_60.png), and select **Extend**.
3. Enter a name for the context definition, and click **Next**.
4. Under the Sales Transaction node, add an attribute by entering a name, type, and data type. For example, with a Cross Plan dependency scope, enter OrchestrationGroupKey, **INPUT OUTPUT** , and **String** respectively.
5. Click **Next**, and save your changes.
6. On the Custom Definition tab, open the newly created context definition to view its details.
7. On the Map tab, for the mapping record that you want to associate with a field, click ![Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/dro/icons/dro_down_60.png), and then select **Edit**.
8. To set this mapping as your default mapping, select **Mark as default**, and then click **Map**.
    
    The page shows the mapping attributes on the left, and the entity fields on the right.
9. Click a mapping attribute, and then click the field that you want to map the attribute to.
    
    A line is drawn between the two items to show the mapping.
10. Save the mapping changes. On the mapping details page, click **Activate**.

#### See Also

- [Map Custom Context Definition with Sales Transaction](https://help.salesforce.com/s/articleView?id=ind.dro_associate_custom_context_definition_with_sales_transaction_attribute.htm&release=264.0.0&type=5 "To start using a context definition, you must associate the context definition's newly created attribute with the context field in the sales transaction node.")