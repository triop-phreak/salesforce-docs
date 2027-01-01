---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7bb037b50b8be3120f279b24552f060d63dea347fa66b68c8160090d386bd1c
title: Set Up Related Record Grounding for Voice (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_rrg_setup_vc.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_rrg_setup_vc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7590ee019f27bb837eeff9db19727e820ac4dda36e0ebc5c014a4860c2727d54
description: Ground voice service plans in related records using a prompt template and flow.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Set Up Related Record Grounding for Voice (Optional)

Ground voice service plans in related records using a prompt template and flow.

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
              <a name="sp_rrg_setup_vc__image_scz_pgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_rrg_setup_vc__image_scz_pgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91503e94">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91503e94 ">To set up related record grounding for Voice:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91503e94 ">
              <p>Customize Application OR System Administrator</p>
              <p>AND</p>
              <p>Service Planner Builder permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Prompt Template Manager</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note This section provides the setup steps for Voice related record grounding. Reference information is provided in [Grounding Voice Service Plans with Related Records](https://help.salesforce.com/s/articleView?id=service.sp_rrg_vc.htm&language=en_US).

Before you begin, confirm you have completed these tasks.

- [Set Up Service Assistant for Voice.](https://help.salesforce.com/s/articleView?id=service.sp_setup_vc.htm&language=en_US&type=5)
- Confirm your users have the required [Service Assistant for Voice permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_voice.htm&language=en_US&type=5).

Grounding voice service plans in related records requires setting up a prompt template and flow that we provide you.

Prompt Template: Voice Call Related Record Details

The Voice Call Related Record Details prompt template grounds service plans in standard and custom Voice Call fields that you add to the template. You must manually add the fields you want to ground on as resources for the template. We don't include any default fields. The template includes a flow resource to gather related record data from other objects and fields.

![Voice Call Related Record Details default prompt template](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_rrg_vc_pt_default.png)

Flow: Get Related Record Details for a Voice Call

The Get Related Record Details for a Voice Call template-triggered prompt flow grounds service plans in related records attached to the voice call using [Prompt Instruction Elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_add_prompt.htm&type=5&language=en_US). By default, the flow includes Case and Account as grounding sources. You can modify the flow to add additional fields and objects. The flow is a standard flow, so you can configure and activate the flow directly.

![Get Related Record Details for a Voice Call default flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_rrg_vc_flow_default.png)

These are the default fields set in the Prompt Instruction elements of the flow for Case and Account. Modify the default flow configuration to add additional fields and objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20.491803278688526%">
          <col style="width:79.50819672131148%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91503e223">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91503e226">Fields included</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91503e223 ">Case</td>

            <td data-label="Fields included" class="slds-cell-wrap" style="vertical-align:top;" headers="d91503e226 ">
              <ul>
                <li>Case Number: {!GetCase.CaseNumber}</li>

                <li>Subject: {!GetCase.Subject}</li>

                <li>Description: {!GetCase.Description}</li>

                <li>Priority: {!GetCase.Priority}</li>

                <li>Status: {!GetCase.Status}</li>

                <li>Origin: {!GetCase.Origin}</li>

                <li>Type: {!GetCase.Type}</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d91503e223 ">Account</td>

            <td data-label="Fields included" class="slds-cell-wrap" style="vertical-align:top;" headers="d91503e226 ">
              <ul>
                <li>Name: {!GetAccount.Name}</li>

                <li>Type: {!GetAccount.Type}</li>

                <li>Industry: {!GetAccount.Industry}</li>

                <li>Annual Revenue: {!GetAccount.AnnualRevenue}</li>

                <li>Phone: {!GetAccount.Phone}</li>

                <li>Website: {!GetAccount.Website}</li>

                <li>Account Description: {!GetAccount.Description}</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

You can use either the prompt template, the flow, or both depending on your requirements. If you only use the flow, you only need to configure and activate your flow. You don't need to activate the prompt template. It's active by default and the flow is included as an input in the prompt template.

## Turn On Related Record Grounding

Turn the feature on from the Service Assistant Setup page.

1. From the Service Assistant Setup page, go to the Customize Your Experience by Object section.
2. Select the Voice tab, and then go to the Include Context from Related Records section.
3. Turn the feature on.
4. Click **Go to Prompt Template**.
    
    The Voice Call Related Record Details prompt template opens in Prompt Builder.

![Voice related record grounding toggle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_rrg_vc.png)

## Configure the Prompt Template

Use the grounding prompt template to ground service plans in standard and custom Voice Call fields. If you choose to only ground on related objects and fields, skip this step and go to the next procedure.

1. From the Include Context from Related Records section, select **Go to Prompt Template**.
    
    The Voice Call Related Record Details prompt template opens in Prompt Builder.
2. Click **Deactivate**.
3. Click **Save As** and then click **Save As New Version**.
4. Click **Insert Resource** and then add the voice call fields you want to ground on as inputs in the prompt template.
    
    By default, the template only includes a flow resource that pulls Case and Account information using the Get Related Record Details for a Voice Call flow.
5. Save your work and activate the prompt template.

Afterward, go to the Flows Setup page to configure the Get Related Record Details for a Voice Call flow to ground the service plan in related records.

## Configure the Flow

Use the Get Related Record Details for a Voice Call flow to edit the default data pulled in from Account and Case or add additional objects and fields.

1. From the Flows Setup page, under All Flows, select the Get Related Record Details for a Voice Call flow. The flow is active by default.
2. From Flow Builder, review the default flow configuration and modify the flow to add additional objects and fields using Add Prompt Instruction elements.
    
    By default, the flow automatically retrieves data from Case and Account through Add Prompt Instruction elements. The element adds the data into the Voice Call Related Record Details prompt template for Service Assistant to reference and ground the service plan. Add additional Prompt Instruction elements for other objects and fields you want to ground on.
3. After making your configurations, activate the flow.

## Provide Access to Your Grounding Data

Grant the ServicePlanner User and service reps read access to the objects and fields included in your prompt template and flow.

To include related record data in a voice service plan, both the ServicePlanner User (agent user) and service reps require read access to all objects and fields in your prompt template and flow. We recommend providing access through a Voice Record Grounding custom permission set. Service reps also need the Prompt Template User permission set.

The ServicePlanner User's access retrieves and passes the data into the plan, and the service rep's access lets that data appear in the service plan. Grant service reps access to the objects and fields included in your prompt template and flow according to your data access and sharing rules.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
            <col style="width:33.33333333333333%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91503e515">User</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91503e518">User License</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91503e521">Permission Sets</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d91503e515 ">ServicePlanner User (agent user)</td>

              <td data-label="User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d91503e518 ">Einstein Agent</td>

              <td data-label="Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d91503e521 ">
                <ul>
                  <li>Agent Voice Access custom permission set</li>

                  <li>Voice Record Grounding custom permission set </li>

                </ul>
              </td>

            </tr>
            <tr class="">
              <td data-label="User" class="slds-cell-wrap" style="vertical-align:top;" headers="d91503e515 ">Service Rep</td>

              <td data-label="User License" class="slds-cell-wrap" style="vertical-align:top;" headers="d91503e518 ">Salesforce</td>

              <td data-label="Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d91503e521 ">
                <ul>
                  <li>Prompt Template User permission set </li>

                  <li>Service Planner User permission set</li>

                  <li>Voice Record Grounding Access permission set</li>

                </ul>
              </td>

            </tr>
          </tbody>
        </table>

## Test and Troubleshoot

Test your setup by starting a service plan on a voice call and work through the plan reviewing the steps to verify related record information is present in the plan.

For example, if you added a custom field like Input:Account.LoyaltyStatus\_\_c to the prompt template instructions of the flow, the customer's loyalty status is indicated in relevant plan steps along with all other grounding field data.

Another way to quickly confirm that Service Assistant captures the data is to ask for record information using the agent chat.

![Related record grounding testing using the agent chat](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_rrg_test_chat.png)

If Service Assistant can't access the data from the record, you'll see a message from Service Assistant in the form of "I can't assist you because there's no information in your company documents related to the provided context." Check that the object and field are included in your prompt template and that both Service Assistant and the service rep have access.

![Related record grounding data access message](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_rrg_test_data_access.png)

Service Assistant tracks any new information found in your related record grounding fields. When new information is detected or you update the prompt template to add additional fields, Service Assistant captures the new data and uses it as context to create the next plan step. Field or prompt template updates don't trigger Service Assistant to automatically regenerate the active plan step.

Keep in mind that not every step is grounded in or references the related-record data. Service Assistant reviews the grounded data in relation to the context of the active conversation. If the data isn't relevant to the conversation, the data isn't referenced in the plan steps.

If related record data isn't showing in the plan steps, check the following.

- Confirm that the prompt template and the flow are both active.
- Confirm that the Include Context from Related Records toggle is turned on from the Voice tab of the Service Assistant Setup page.
- Confirm that the agent user and service reps have read access to all objects and fields included in the prompt template.
- If you have multiple Service Assistant for Voice agents:
    - Confirm that all your agents are active.
    - Confirm that your agent assignment flow is active in Flow Builder and is selected in the Set Up Your Agent Assignment section of the Setup page.
    - Confirm that each agent has access to the objects and fields in your prompt template. All agents use the same prompt template, but you must grant access to each agent individually.