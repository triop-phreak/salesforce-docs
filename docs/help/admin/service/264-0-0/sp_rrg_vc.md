---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10ac17ec770925842332103c1e16e7f26d261b901335ee3a0c04451bd1594190
title: Grounding Voice Service Plans with Related Records (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_rrg_vc.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_rrg_vc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b9cfa1276c2d01d8427f2fe59030a733c19ebffc722b8502f2ff2e3bf41acb5
description: Learn how to use related records as a grounding source for Service Assistant for Voice to create more contextual and detailed plan steps.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Grounding Voice Service Plans with Related Records (Optional)

Learn how to use related records as a grounding source for Service Assistant for Voice to create more contextual and detailed plan steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions.</a></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <a name="sp_rrg_vc__image_scz_pgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_rrg_vc__image_scz_pgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Voice</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/crossmark.png" alt="X icon"></span> This article doesn't apply to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case and Messaging</td>

        </tr>
      </tbody>
    </table>

Service Assistant grounds service plans for voice calls with several standard data sources: the transcript data, subagents, knowledge articles, and actions. You add data by grounding on related records with a configurable Voice Call Related Record Details prompt template and a Get Related Record Details for a Voice Call flow that we provide you. The two resources work together to ground the service plan in both Voice Call field data and related-record data.

The Voice Call Related Record Details prompt template grounds the plan in standard and custom Voice Call fields. Use the template to add standard and custom Voice Call fields as inputs. Manually add the fields you want to ground on. No Voice Call fields are included by default.

![Voice Call Related Record Details default prompt template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_rrg_vc_pt_default.png)

The prompt template includes only a default input to a configurable flow that retrieves the related object data to ground on. Because Voice Call has a polymorphic lookup for related records, the prompt template can't identify which related object a field included in the template points to.

Instead, use the Get Related Record Details for a Voice Call template-triggered prompt flow to specify the related object and fields to ground on. By default, the flow grounds the plan on these Case and Account fields specified in [Prompt Instruction Elements](https://help.salesforce.com/s/articleView?language=en_US&id=platform.flow_ref_elements_add_prompt.htm&type=5).

- **Case**: Case Number, Subject, Description, Priority, Status, Origin, Type
- **Account**: Name, Type, Industry, Annual Revenue, Phone, Website, Account Description

The flow is a standard flow and is active by default. You can use the flow as is, add or remove the standard fields, or add objects and fields.

![Get Related Record Details for a Voice Call default flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_rrg_vc_flow_default.png)

When the prompt template and flow are active, Service Assistant incorporates the referenced data, along with your other grounding sources, to build service plan steps. Because Service Assistant performs a fresh search of all grounding sources when it creates a step, it automatically references the related-record data for each step. When your grounding fields change or you update the prompt template or flow, Service Assistant captures the updated data and uses it to create the next step. Field, prompt template, or flow updates don't trigger Service Assistant to automatically regenerate the current plan step.

Keep in mind that not every step is grounded in or references the related-record data. Service Assistant reviews the grounded data in relation to the context of the active conversation. If the data isn't relevant to the conversation, the data isn't incorporated in the plan steps.

## Setting Up Related Record Grounding for Voice

To use related-record grounding, turn on Include Context from Related Records from the Voice tab of the Service Assistant Setup page and configure the prompt template and flow. When the feature is turned on from the Setup page and the prompt template and flow are active, Service Assistant automatically references the related-record data during plan generation. You don't need to assign the flow or prompt template to Service Assistant.

![Voice related record grounding toggle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_rrg_vc.png)

From Prompt Builder, review the default Voice Call Related Record Details prompt template and optionally add standard or custom Voice Call object fields to ground on. The prompt template is a standard template and is active by default.

From Flows Setup, review the default Get Related Record Details for a Voice Call flow. Edit the default configuration to add, remove, or modify the default grounding objects and fields. Save and activate the flow.

See [Set Up Related Record Grounding for Voice](https://help.salesforce.com/s/articleView?id=service.sp_rrg_setup_vc.htm&release=264.0.0&type=5 "Ground voice service plans in related records using a prompt template and flow.").

## Required Permissions and Data Access

To include related-record data in a voice service plan, grant the ServicePlanner User (agent user) and service reps access to all objects and fields included in the prompt template and flow. Grant access by creating a Voice Record Grounding custom permission set. Service reps also need the Prompt Template User permission set.

The ServicePlanner User's access retrieves and passes the data into the plan, and the service rep's access lets that data appear in the service plan. Grant service reps access to the objects and fields set in your configuration according to your data access and sharing rules.

These permissions are in addition to the [Service Assistant Mandatory Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_mandatory.htm&language=en_US&type=5) and [Service Assistant for Voice Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_voice.htm&language=en_US&type=5). This table summarizes all permissions required for related record grounding.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68698e203">Person</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68698e206">User license</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d68698e209">Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Person" class="slds-cell-wrap" style="vertical-align:top;" headers="d68698e203 ">Service Assistant Admin</td>

            <td data-label="User license" class="slds-cell-wrap" style="vertical-align:top;" headers="d68698e206 ">Salesforce</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68698e209 ">
              <ul>
                <li>Service Planner Builder permission set</li>

                <li>Prompt Template Manager</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Person" class="slds-cell-wrap" style="vertical-align:top;" headers="d68698e203 ">ServicePlanner User (agent user)</td>

            <td data-label="User license" class="slds-cell-wrap" style="vertical-align:top;" headers="d68698e206 ">Einstein Agent</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68698e209 ">
              <ul>
                <li>Agent Voice Access custom permission set</li>

                <li>Voice Record Grounding custom permission set </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Person" class="slds-cell-wrap" style="vertical-align:top;" headers="d68698e203 ">Service Rep</td>

            <td data-label="User license" class="slds-cell-wrap" style="vertical-align:top;" headers="d68698e206 ">Salesforce</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d68698e209 ">
              <ul>
                <li>Prompt Template User permission set </li>

                <li>Service Planner User permission set</li>

                <li>Voice Record Grounding Access permission set</li>

                <li>Voice Call Eligibility Flow Access permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Considerations for Voice Related Record Grounding

- Service Assistant grounds only on text-based field data including picklists and checkboxes. Any files or images included in the record aren't used for grounding.
- Grounding doesn't require a related record to be closed or ended. Service Assistant can ground on a related record in any state.
- If you set up multiple Service Assistant agents for voice, all agents reference the same prompt template and flow.