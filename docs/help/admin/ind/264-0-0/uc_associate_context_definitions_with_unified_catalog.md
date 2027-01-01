---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1cbb138a488f0c4380e71e1b326f3e512fbd910afd29386f4be0647d149b5d33
title: Associate Context Definitions with Unified Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_associate_context_definitions_with_unified_catalog.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_associate_context_definitions_with_unified_catalog.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 924809b278b4e79d45226ad1a685799e63c52bd0e476f2d9e39b73ed65d4ead7
description: Associate active context definitions with Unified Catalog to make their predefined attributes available when you build service processes for Case, Incident, or Service Request. If a flow sends custom context data to an invocable action, configure Apex-defined resources in Flow Builder.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Associate Context Definitions with Unified Catalog

Associate active context definitions with Unified Catalog to make their predefined attributes available when you build service processes for Case, Incident, or Service Request. If a flow sends custom context data to an invocable action, configure Apex-defined resources in Flow Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">Unified Catalog Editions and Permissions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1646e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1646e62 ">To associate context definitions with Unified Catalog:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1646e62 ">
              <ul>
                <li>Unified Catalog Admin</li>

                <li>Context Service Admin</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before associating a context definition with Unified Catalog, [create a context definition](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&type=5&language=en_US), [map attributes](https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&type=5&language=en_US), and [activate the context definition](https://help.salesforce.com/s/articleView?id=ind.context_service_activate_context_definition.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_note.png)

Note

Unified Catalog uses only the Output and Input-Output attribute types for each node.

## Associate an Apex Class with a Context Definition

1. From Setup, in the Quick Find box, enter Unified Catalog, and then select **Unified Catalog**.
2. Click **New Context Definition**.
3. Specify the context definition details.
    1. Select the context definition to associate with **Unified Catalog**.
    2. Select the mappings for **Read** and **Write**.
    3. To handle custom logic, click **New Apex Class** and create custom Apex classes. Otherwise, use the provided default options.
        
        This process requires Apex classes. The classes define the data structure required to transfer information from a Salesforce flow to an invocable Apex action.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_note.png)
        
        Note All custom Apex classes must use the context definition's API name as a prefix. All classes must also include the tag names of the context-definition attributes as properties or class fields.
4. Save your context definition.
    
    The context definition is now available for selection within the Unified Catalog's selected process type.

## Send Custom Context Data from Flow Builder

If a flow sends custom data to an invocable action, use Apex-defined resources to define the data structure and pass the collected data to the action.

1. In **Flow Builder**, go to the Manager tab and click **New Resource**.
2. Set **Resource Type** to Variable.
3. Enter an API name, such as `contextDef`, and optionally enter a description.
4. Set **Data Type** to Apex-Defined.
5. Select the **Apex Class** that you defined when creating the context definition.
    
    If your data structure requires deep nesting, you must repeat these steps to create separate Apex-Defined Variables for the nested custom types.
6. If the variable requires access outside the flow, select **Available for input** or **Available for output**.
7. Click **Done**.
8. Add an Assignment element to the flow to populate the data structure. Specify its name and API name, such as `assignContextData`.
9. In the Set Variable Values section, populate the custom data structure:
    - Assign values to the attributes of the variables.
    - Use the Add operator to build the nested structure by adding the nested Apex-Defined variables into their parent variable.
10. To send the data to the invocable action, add an Action element to the flow for the invocable action. For example, use the illustrative action name `SampleService`.
11. In the Set Input Values section, turn on the Context Attributes switch to include context resources and add the new resource.
12. Locate the input field for the context data, such as `contextDef`, and use the populated Apex-Defined variable from the Assignment step as the input value.
13. Save and activate the flow.