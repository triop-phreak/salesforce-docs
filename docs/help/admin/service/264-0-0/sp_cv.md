---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d553677bdb812732f34945d44855696ecffcc30ee16ab52e6597ff24cce7c3fb
title: Grounding with Context Variables (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_cv.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_cv.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03415c7caa034f99a50672159f2bf11d27e2942313fd1b0f9066a0ec1898a070
description: Learn how Service Assistant uses context variables to pass the active record ID into plan steps and actions, and review the configuration guidelines.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Grounding with Context Variables (Optional)

Learn how Service Assistant uses context variables to pass the active record ID into plan steps and actions, and review the configuration guidelines.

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
            <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case, Messaging, and Voice with the Adaptive Experience
            Add-on License</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note This article provides reference guidance for context variables. Find setup guidance in [Set Up Context Variables](https://help.salesforce.com/s/articleView?id=service.sp_setup_cv.htm&type=5&language=en_US).

- [Context Variables in Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_cv.htm&release=264.0.0&type=5)
- [Using Context Variables with Action Inputs](https://help.salesforce.com/s/articleView?id=service.sp_cv.htm&release=264.0.0&type=5)
- [Considerations](https://help.salesforce.com/s/articleView?id=service.sp_cv.htm&release=264.0.0&type=5)

## Context Variables in Service Assistant

Context variables are predefined values that Service Assistant reads automatically at the start of a session to generate more relevant plan steps. They let actions work with the current record without the service rep entering that information manually.

Service Assistant uses these context variables.

- SeedPlanWithGuidance: Guides how Service Assistant generates a sevice plan and the step-by-step guidance. It's provided automatically and isn't shown on the Context tab in Agentforce Builder. It’s visible only from the subagent's action inputs and you can’t modify it.
- currentRecordId: Passes the ID of the record into plan steps and actions. Service Assistant doesn't automatically read the record's field values or related data. You create this variable manually.

The behavior of currentRecordId depends on the object.

- For cases, currentRecordId is the case record ID, the 18-character Salesforce ID of the case that the rep has open.
- For messaging sessions, currentRecordId is the messaging session ID, not the contact ID. Service Assistant draws conversation and customer context only from the transcript and the currentRecordId context variable. It doesn't receive additional context from the record itself or related records such as Contact or Case.
- For voice calls, currentRecordId is the voice call, ID, not the contact ID. Service Assistant draws conversation and customer context only from the transcript and the currentRecordId context variable. It doesn't receive additional context from the record itself or related records like Account

To make record context available to actions and plan steps, create the currentRecordId context variable and assign it to your action inputs. See [Set Up Context Variables for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_setup_cv.htm&release=264.0.0&type=5 "Give Service Assistant the ID of the active record so that it can complete actions such as closing a case or updating a record without the service rep entering the ID manually.").

You assign currentRecordId to an action's input so the action can perform work such as looking up order history or updating related records, without the rep entering the ID or contact information manually.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_important.png)

Important There's an existing Messaging Session context variable on the Context tab, but it isn't available for use. Use currentRecordId to pass the messaging session ID into actions.

## Using Context Variables with Action Inputs

To use context variables with actions, add them to the action's input field. When you assign currentRecordId to an action input, Service Assistant automatically passes the current record ID into the action at session start. The rep doesn't enter a record ID manually, such as when an action closes or escalates a case.

For steps to create and add the context variable, see [Set Up Context Variables for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_setup_cv.htm&release=264.0.0&type=5 "Give Service Assistant the ID of the active record so that it can complete actions such as closing a case or updating a record without the service rep entering the ID manually."). If you use a flow-based action, you must complete additional steps in Flow Builder to add the context variable as an input to the flow.

## Considerations

- **Context variables are session-scoped.** They're set when the session starts and don't update mid-session. If the rep navigates to a different record during a session, the context variable still reflects the record that was open when the session began.
- **Specify the expected ID format in the action input instructions.** If an action input expects an 18-character Salesforce record ID, state that explicitly. For example: The 18-character Salesforce record ID of the case. Don't use the case number. This reduces the risk of the Service Assistant passing the wrong value.