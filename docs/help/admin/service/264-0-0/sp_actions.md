---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d92a8c47a883574a8f17e695cbfa79681b1fb6589dc3c8280cca89a799220fca
title: Grounding Service Assistant with Agent Actions (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de01250b6d31f633387bc9355dc6332443f5ac20b9b083448399b0fd7d40be23
description: Learn how Service Assistant uses agent actions to automate plan steps and review our recommended configuration guidelines.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Grounding Service Assistant with Agent Actions (Optional)

Learn how Service Assistant uses agent actions to automate plan steps and review our recommended configuration guidelines.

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
            <a name="sp_actions__image_scz_pgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_actions__image_scz_pgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case, Messaging, and Voice with the Adpative Expereince Add-on
            License.</td>

        </tr>
      </tbody>
    </table>

Agent actions are an optional grounding source that lets Service Assistant automate the completion of plan steps. When plan steps are created, Service Assistant uses action descriptions to identify specific tasks that can be automated based on the information found in the record, subagent instructions, and knowledge that are used to ground the step. When a match is identified, Service Assistant adds the action to the plan step.

This section details how to apply general Agentforce action guidelines specifically to Service Assistant. Service Assistant follows the standard Agentforce configuration requirements, and we provide guidelines for action descriptions and input and output instructions. This metadata is important because it lets Service Assistant match actions to the context of the record, subagent instructions, and knowledge articles.

The guidelines in this article provide details on how to write action descriptions and input and output configurations, and how that action metadata is matched against the record data and relevant grounding sources to surface in a plan step.

The provided guidelines apply to both service plan types, but actions behave differently in guidance and dynamic plans.

- With guidance plans, Service Assistant executes actions only in a reactive capacity. Service reps use the agent chat to ask Service Assistant to launch actions, such as drafting an email or updating a record. After the action runs, Service Assistant waits for the service rep's next instruction. It doesn't guide the service rep to the next step or recommend another action.
- With dynamic plans, Service Assistant creates each step in real time. As it builds a step, it reviews the latest record data, subagent instructions, and knowledge articles to make the step as accurate as possible. Service Assistant identifies opportunities to automate the step by comparing the details found in the record data and your grounding sources with the action description and input and output instructions.

## General Details About Actions in Service Assistant

Here are a few key points about actions in Service Assistant. More specific detailed are provided in the subsequent articles.

- Service Assistant supports standard and custom Agentforce actions.
- Because actions rely on your specific business requirements, we don't provide prebuilt actions for Service Assistant.
- Service Assistant supports the use of custom Lightning types. Setup of custom Lightning types follows all configuration guidelines and best practices in [Agent Action Custom Lightning Types](https://help.salesforce.com/s/articleView?language=en_US&id=ai.copilot_actions_enhance.htm&type=5).
- Custom Lightning types in Service Assistant don't support sending values or utterances back into the chat conversation from within the LWC.
- You can assign context variables to action inputs so Service Assistant automatically passes session information, such as the current record ID, into the action at session start. See [Grounding with Context Variables](https://help.salesforce.com/s/articleView?id=service.sp_cv.htm&language=en_US).
- Including action names in subagent instructions is supported. Doing so provides a way to make sure the action always surfaces in a plan step that may be mandatory for workflow. For example, “As a first step, always verify the customers identity using the Verify Identity action”. When referencing actions in instructions, always use the action label, not the action API name. Referencing the API name causes in surfacing the action in a plan step.
- Service Assistant executes all actions automatically unless Requires User Confirmation is enabled for the action. For any action that requires human confirmation before it runs, such as closing a case, turn on Require User Confirmation on the action. All actions executed automatically by the ServicePlanner User are unmetered. If an action requires manual confirmation or input from a service rep, they must have the [Unmetered User Based AI permission set license](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&type=5&language=en_US) for the action to be unmetered.

## Agent Actions Permissions

All actions execute in the context of the ServicePlanner User. Grant the ServicePlanner User the permissions to access the functionality your actions rely on, such as Apex classes, flows, and prompt templates. Action permissions follow the guidelines in [Common Access for Actions](https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&type=5&language=en_US). Here are a few more details to keep in mind.

- **Apex class access**. Explicitly grant the ServicePlanner User access to each Apex class the action calls. Without it, the action fails with a generic error message.
- **Apex sharing mode**. Use actions that query customer data without sharing in the Apex class. If the class uses sharing, the query can return zero results with no error message.
- **Object permissions**. Grant Read access on any object the action queries. If the action also creates or updates records, add Create and Edit access.
- **Field-level security (FLS)**. Each field the action reads needs explicit Read access granted on the permission set. Without permissions access, blank values are returned, which can look like a data problem but is a permissions issue.

- **[Actions in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_actions_matching.htm&release=264.0.0&type=5)**  
    Service Assistant automatically adds actions to plan steps by comparing your action descriptions and input and output instructions against the record details and grounding sources.
- **[Guidelines for Creating Actions](https://help.salesforce.com/s/articleView?id=service.sp_actions_guidelines.htm&release=264.0.0&type=5)**  
    Follow these guidelines to write effective action descriptions and to set up Service Assistant action inputs and outputs.