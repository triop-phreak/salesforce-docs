---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8f4c967b42ee288af1c4c135fc23d6f10019992088b08a604c655dfbbb9ab3e
title: Configure Procedure Plan Definition for Business Process Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dro_configure_procedure_plan_definition_for_business_process_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dro_configure_procedure_plan_definition_for_business_process_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b458982743efc5577dc49d451d7a9ea4d79f46fbf2a788a0a41825a098e261b2
description: Use the procedure plan definition to determine the correct context definition and mapping, and orchestrate the business process to create a sales transaction fulfillment request.
products:
  - Revenue Cloud
release: "264"
---
# Configure Procedure Plan Definition for Business Process Orchestration

Use the procedure plan definition to determine the correct context definition and mapping, and orchestrate the business process to create a sales transaction fulfillment request.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of <span>Revenue Cloud</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180346e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180346e73 ">To create, update, and activate procedure plan definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180346e73 ">
              <p>Procedure Plan Access </p>
              <p>AND</p>
              <p style="margin-bottom:0;">DRO Design Time User</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, extend the Sales Transaction context definition, map your entity to the new context definition, and activate the context definition. See [Create Custom Context Definition and Map Business Objects](https://help.salesforce.com/s/articleView?id=ind.dro_create_custom_context_definition_and_map_business_objects.htm&release=264.0.0&type=5 "Extend a standard context definition where you want to inherit all the standard components such as nodes, attributes, and mappings. Then add components to the extended context definition based on your business requirements.").

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_tip.png)

Tip To orchestrate custom business objects, first create custom primary objects to define the process rules for each business process entity that you want to orchestrate. See [Create a Custom Object](https://help.salesforce.com/s/articleView?id=platform.dev_objectcreate_task_lex.htm&language=en_US).

1. Create a custom procedure plan definition.
    1. From Setup, in the Quick Find box, enter Procedure Plan Definitions, and then select it.
    2. Create a procedure plan definition by entering a title and a developer name.
    3. Select **DRO** as the process type.
    4. Select the object that you want to submit for orchestration as the primary object.
        
        For example, Service Request or Case.
    5. Select the custom context definition that you created from the Sales Transaction context definition.
    6. Save your work.
2. Update and activate the procedure plan definition.
    1. Open the procedure plan definition.
    2. Select a value for the read context mapping.
    3. Select the same value for the save context mapping.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
        
        Note The procedure plan definition doesn’t write any information to your object.
    4. Save the plan definition.
    5. Activate the procedure plan definition.