---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee7c3cf5b93a0e660fbb2e9802900e20165abd5aed4dbcc21b35236eb662b89e
title: Grounding Messaging Service Plans with Related Records (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_rrg_msg.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_rrg_msg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20d97f76e1f666f6e1a450a580b8744ffeb2f8762e71291625cb275008a8a706
description: Learn how to use related records as a grounding source for Service Assistant for Messaging to create more contextual and detailed plan steps.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Grounding Messaging Service Plans with Related Records (Optional)

Learn how to use related records as a grounding source for Service Assistant for Messaging to create more contextual and detailed plan steps.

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
            <a name="sp_rrg_msg__image_scz_pgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_rrg_msg__image_scz_pgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Messaging</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/crossmark.png" alt="X icon"></span> This article doesn't apply to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case and Voice</td>

        </tr>
      </tbody>
    </table>

Service Assistant grounds service plans for messaging in several standard data sources to create the steps of a service plan: the messaging chat, subagents, knowledge articles, and actions. Optionally, you provide more grounding data from related records with a customizable Messaging Session Related Record Details prompt template that Salesforce provides.

The Messaging Session Related Record Details prompt template includes these default grounding fields for Case and Account.

- **Case**: Case Number, Subject, Description, Priority, Status, Origin, and Type
- **Account**: Name and Description

![Messaging Session Related Record Details default prompt template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_rrg_msg_pt_default.png)

The prompt template is a standard template and is active by default. Use the template as is or modify it to add more objects and fields.

When the prompt template is active, Service Assistant grounds on the data, along with your other grounding sources, to build service plan steps. Because Service Assistant performs a fresh search of all grounding sources when it creates a step, it automatically references the related-record data for each step.

When your grounding fields change or you update the prompt template, Service Assistant captures the updated data and references it when it creates the next step. Changes to fields or the prompt template don't trigger Service Assistant to regenerate the current plan step automatically.

Keep in mind that not every step is grounded in or references the related-record data. Service Assistant reviews the grounded data in relation to the context of the active conversation. If the data isn't relevant to the conversation, the data isn't incorporated in the plan steps.

## Setting Up Related Record Grounding for Messaging

To use related record grounding, turn on Include Context from Related Records on the Messaging tab of the Service Assistant Setup page, and configure the prompt template. When the feature is turned on and the prompt template is active, Service Assistant automatically references the template during plan generation.

![Messaging related record grounding toggle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_rrg_msg.png)

From Prompt Builder, review the Messaging Session Related Record Details prompt template. Use the template as is or modify it to meet your business requirements. Add more Case or Account fields, or add custom objects and fields.

See [Set Up Related Record Grounding for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_rrg_setup_msg.htm&release=264.0.0&type=5 "Ground messaging service plans in related records using a prompt template.").

## Grounding Data Access and Permissions

To include related record data in a messaging service plan, both the ServicePlanner User (agent user) and service reps require read access to all objects and fields included in the prompt template.

If you pass record data to the prompt template using input resources such as a flow or Apex action, the ServicePlanner User and service reps also require access to the fields, objects, and Apex classes that those resources reference.

We recommend providing access through a Messaging Record Grounding custom permission set. Service reps also need the Prompt Template User permission set. The ServicePlanner User's access lets Service Assistant retrieve and pass the data into the plan, and the service rep's access lets that data appear in the service plan. Grant service reps access to the objects and fields set in your configuration according to your data access and sharing rules.

These permissions are in addition to the [Service Assistant Mandatory Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_mandatory.htm&language=en_US&type=5) and [Service Assistant for Messaging Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_messaging.htm&language=en_US&type=5). This table outlines all permissions required for related record grounding.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7836e195">Person</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7836e198">User license</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7836e201">Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Person" class="slds-cell-wrap" style="vertical-align:top;" headers="d7836e195 ">Service Assistant Admin</td>

            <td data-label="User license" class="slds-cell-wrap" style="vertical-align:top;" headers="d7836e198 ">Salesforce</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d7836e201 ">
              <ul>
                <li>Service Planner Builder permission set</li>

                <li>Prompt Template Manager</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Person" class="slds-cell-wrap" style="vertical-align:top;" headers="d7836e195 ">ServicePlanner User (agent user)</td>

            <td data-label="User license" class="slds-cell-wrap" style="vertical-align:top;" headers="d7836e198 ">Einstein Agent</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d7836e201 ">
              <ul>
                <li>Agent Messaging Access custom permission set</li>

                <li>Messaging Record Grounding custom permission set </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Person" class="slds-cell-wrap" style="vertical-align:top;" headers="d7836e195 ">Service Rep</td>

            <td data-label="User license" class="slds-cell-wrap" style="vertical-align:top;" headers="d7836e198 ">Salesforce</td>

            <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d7836e201 ">
              <ul>
                <li>Prompt Template User permission set </li>

                <li>Service Planner User permission set</li>

                <li>Messaging Eligibility Flow Access permission set</li>

                <li>Messaging Record Grounding Access permission set</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Considerations for Messaging Related Record Grounding

- Service Assistant grounds only on text-based field data, including picklists and checkboxes. Any files or images included in the record aren't used for grounding.
- Grounding doesn't require a related record to be closed or ended. Service Assistant can ground on a related record in any state.
- Prompt Builder supports only single-level object and field relationship references from the messaging session.
- Multilevel references across relationships aren't supported, such as Input: MessagingSession.Case.Account.Name.
- If you set up multiple Service Assistant agents for messaging, all agents reference the same prompt template.