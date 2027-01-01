---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23712edf938481a8904fd548b9de35c10fc5f2a8484f7cdc0e9294c4bfaaf9fb
title: Map the Context Definition to Data Sources and Activate the Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_map_the_context_definition_to_data_sources_and_activate_the_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_map_the_context_definition_to_data_sources_and_activate_the_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2083a2b570060be9285ebb4f9ab89aaed806efc2a0dec07a23559212516ee374
description: After you create the context definition, map the definition’s nodes and attributes to objects and their fields. The mapping feeds data into the definition and this data is used by the expression set to evaluate the qualification of service process products.
products:
  - Financial Services
release: "264"
---
# Map the Context Definition to Data Sources and Activate the Definition

After you create the context definition, map the definition’s nodes and attributes to objects and their fields. The mapping feeds data into the definition and this data is used by the expression set to evaluate the qualification of service process products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_prerequisites_configure_eligibility_rules_user_access_control_service_processes.htm&amp;release=264.0.0&amp;type=5" title="To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing service process definitions in Service Process Studio to Product Catalog Management. Before you sync service process definitions, review these considerations.">required licenses</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46604e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46604e72 ">To create context mappings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46604e72 ">
              <p style="margin-bottom:0;">Product Catalog Management Designer OR Financial Services Cloud Extension OR
                FSC Service</p>
            </td>

          </tr>
        </tbody>
      </table>

In this example, we’re mapping the AccountUserContext context definition’s nodes and attributes to the Account and User objects. These objects have fields that are similar to the attributes in the context definition’s nodes.

1. From Setup, in the Quick Find box, enter Context Definitions, and then select **Context Definitions**.
2. To open the AccountUserContext context definition that you want to map the data to, select **AccountUserContext** from the definitions list.
3. Select**Map Data**.
4. Click **Add Mapping**.
    
    The mapping page opens on a new tab.
5. Provide the mapping details.
    1. Enter AccountUserMapping as the name.
    2. Enter a description.
    3. Select **Automatic Input Schema mapping** and **Automatic sObject mapping** as the mapping type.
    4. Select **Mark as Default**.
    5. Click **Map**.
6. Map the context definition’s nodes and attributes to the objects and their fields.
    1. To map the nodes to objects, select a node and then select the object.
        
        This mapping forms a connection between the node and the object.
    2. To map attributes to object fields, select an attribute, and then select the field.
        
        This mapping forms a connection between the attribute and the field.
        
        Here’s the mapping of Account and User nodes, and their attributes to the corresponding Account and User objects and fields.
        
        ![sObjects mapping](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/sobjects_mapping.png)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
        
        Note Do not manually map the Catalog, Category, and CategoryProduct nodes and their attributes to objects and fields. The Context Service derives their mapping automatically.
    3. Save the mapping.
7. Return to the context definitions list.
8. Activate the AccountUserContext context definition.

#### See Also

- [Map Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_map_context_definitions.htm&type=5&language=en_US)