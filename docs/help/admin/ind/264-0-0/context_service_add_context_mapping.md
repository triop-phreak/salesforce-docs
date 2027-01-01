---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba58aa670ba34137da905f4c2a9edd2b47ec1afd0361c8154f04199e3e6677e3
title: Add Context Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/context_service_add_context_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.context_service_add_context_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74eaf73533a449103357e1fb5179fc52f7fd85a7047ac4e3ce623d50d2689cb0
description: To make sure that your nodes and attributes are updated with the right input data, Salesforce objects, or context definition objects, create a mapping structure for your context definition.
products:
  - Manufacturing
release: "264"
---
# Add Context Mapping

To make sure that your nodes and attributes are updated with the right input data, Salesforce objects, or context definition objects, create a mapping structure for your context definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1976e74">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1976e74 ">To create context mappings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1976e74 ">Context Service Admin</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/images/icon_important.png)

Important

- You can add a mapping to only an inactive context definition. We recommend that you create a context definition, define its structure, set its mapping, and only then make the context definition active.
- To make a context definition active, you must set up a default mapping.
- You must map the nodes first and then map all the attributes.
- To save a context map, map at least one attribute and a node.
- The Profile, UserRole, RecordType, and Permission Set Assignment entities aren’t available for mapping.

1. From Setup, in the Quick Find box, find and select Context Definitions.
2. On the Custom Definitions tab, select the context definition that you want to add a mapping to.
3. On the Context Definition Details page, select the **Map Data** tab.
4. Click **Add Mapping**.
5. Specify the mapping details.
    
    1. Give your mapping a name.
    2. Provide a description. Enter additional details about the context mapping, if necessary.
    3. To automatically map your definition to standard objects, select **Automatic Salesforce Object Mapping**.
    4. To set this mapping as your default mapping, select **Mark as default**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/images/icon_note.png)
    
    Note To manually map your context definition, deselect the Automatic Salesforce Object Mapping checkbox.
6. Click **Next**.
7. On the Mapping Intent Details tile, select at least one Mapping Intent operation. For more information, see [Mapping Intent Types](https://help.salesforce.com/s/articleView?id=ind.context_service_mapping_intent_type.htm&release=264.0.0&type=5 "Context mapping connects your context structure (a logical data model) with real data. Mapping Intent specifies what you intend to do with this context mapping.").
    
    ![Option to select mapping intent.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/context_service/images/context_service_mapping_intent.png)
8. To begin the mapping, click **Map**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/images/icon_note.png)
    
    Note The Context Mapping’s builder page opens so you can begin to map your nodes and attributes.
9. To map a node to an object, click **Select Object**.
10. To select an sObject or to retrieve data from a Data Model Object (DMO),
    1. Click the **sObjects & DMO** tab, then search for the object or DMO you want to connect with the node.
    2. Select the objects you want to connect with the node, then click **Save**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/images/icon_note.png)
        
        Note You can map to only one type of object in a single context mapping.
11. To select a context definition,
    
    1. Click the **Context Definition** tab, then click Proceed.
    2. Select a definition from the list of available context definitions for mapping.
    3. Click **Confirm**.
        
        The mapped reference context definition is displayed in the attribute mapping screen for all nodes.
    4. To change the mapped reference context definition, click **Change**.
    
    ![Change the mapped reference context definition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/context_service/images/ctx_change_mapped_ctx_def.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/images/icon_note.png)
    
    Note You can map to only one type of object in a single context mapping.
12. To map an attribute,
    1. In **Select Fields**, search for the field you want to map it to.
    2. Select the fields and save your changes.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/images/icon_note.png)
        
        Note You can map attributes to fields that have a matching or supported data type.
13. After you create all your mappings, save your changes.
    
    ![Context mapping page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/context_service/images/ctx_mapping_UI.png)

After you define your context definition, its structure, and its mapping, activate it. Your consuming application can now use the context definition to perform application processes with improved performance.

To remove a mapping, select the node, click the mapped object, click **Clear All**, and save your changes.

To remove an attribute mapping, click the mapped field, click **Clear All**, and save your changes.

#### See Also

- [Create a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_create_context_definitions.htm&release=264.0.0&type=5 "Create a context definition by choosing nodes, defining their relationship, adding attributes, and applying context tags.")
- [Activate a Context Definition](https://help.salesforce.com/s/articleView?id=ind.context_service_activate_context_definition.htm&release=264.0.0&type=5 "To start using the context definition, you must first activate it. After it’s activated, your consuming application can execute various procedures using context definitions.")
- [Object Field Data Types Mapping to Attribute Data Types](https://help.salesforce.com/s/articleView?id=ind.context_service_attribute_data_type_to_object_field_data_type_mapping.htm&release=264.0.0&type=5 "When you map nodes and attributes in a context definition to their source data using a mapping structure, you can map the fields only when the data type of the attribute matches with the supported data type of the object's field.")
- [Context Service Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/context_service_overview.htm)
- [Context Service API (DELETE, GET)](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_context_service_runtime.htm?q=context+service)