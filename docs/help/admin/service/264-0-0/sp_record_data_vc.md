---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4615b40449fd21a6010f36de1751e2c6da6248af2f0dd6ad2db4d4d447cdb35f
title: Grounding with Voice Call Record Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_record_data_vc.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_record_data_vc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 224a98dba7cd505b06ff6a8afb303e235ad84fcdea6004022307980e554d2d49
description: Learn how Service Assistant grounds in the voice call transcript to create service plans.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Grounding with Voice Call Record Data

Learn how Service Assistant grounds in the voice call transcript to create service plans.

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
            <a name="sp_record_data_vc__image_scz_pgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_record_data_vc__image_scz_pgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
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

For a voice call, Service Assistant grounds in the conversation transcript throughout the entire life cycle of the call. The transcript provides the specific data that describes the customer's issue. After the issue is identified, Service Assistant assigns a subagent to the record and then references your grounding sources, such as knowledge articles, to create plan steps. Service Assistant continues to monitor the transcript to build the most accurate, relevant plan steps for the current context of the call by actively reviewing your grounding sources as it creates each step. Grounding in the conversation transcript is turned on by default when you set up and turn on Service Assistant for Voice.

## Record Processing Initiation

Record monitoring begins after the service rep accepts the call and the call meets your eligibility criteria. Service Assistant then reviews the transcript to identify the customer's intent and issue and assign a subagent. There's no fixed threshold for how much transcript is needed for Service Assistant to identify the issue and start the plan. Plan initiation depends on the telephony model, transcript processing time, and clarity of the transcript. After Service Assistant identifies the issue, it assigns a subagent and immediately presents the first step. Unlike case and messaging processing, voice processing doesn't show a plan summary or a **Start Plan** button.

Along with the context requirements, meet these requirements before record processing starts.

- Salesforce admins and service reps require direct access to your voice call eligibility criteria flow. Because the flow doesn't run on the ServicePlanner User's Run Flows app permission, grant access through a custom permission set. See [Eligibility Criteria](https://help.salesforce.com/s/articleView?id=service.sp_eligibility_reference.htm&type=5&language=en_US) and [Set Up Service Assistant for Voice](https://help.salesforce.com/s/articleView?id=service.sp_setup_vc.htm&type=5&language=en_US).
- The ServicePlanner User requires app and object permissions for the Voice Call object. See [Service Assistant for Voice Permissions](https://help.salesforce.com/s/articleView?id=service.sp_permissions_voice.htm&type=5&language=en_US).

## Transcript Quality

Service Assistant's ability to assign a subagent and create steps depends on the quality and speed of the transcription.

- **Plan generation can be delayed at the start of a call.** Before Service Assistant generates the first step of the plan, it requires enough messages in the transcript to understand the context of the call and the issue to resolve. If the transcript hasn't caught up to the conversation, the first step can take longer to appear. Service Assistant doesn't show a status indicator while it monitors the transcript, so the component stays blank until it identifies the issue and shows the first step. You can see a message such as, “There's not enough information to start the plan. Add more details, then check back here.” Plan processing starts when enough transcript text is available. What counts as enough information varies and depends on the clarity and speed of the transcription and how quickly the customer surfaces the reason for the call.
- **Plan quality depends on transcript quality.** If your transcription provider drops words, introduces errors, or delivers text in large delayed batches rather than incrementally, the plan can be less accurate or less timely. Transcript quality also affects agent actions. If the transcript doesn't clearly capture the context that triggers a specific action, that action doesn't always surface as a step in the plan. For example, a customer requests a refund, but the transcription renders it as an unrelated phrase. Reps can manually start agent actions or quick actions in the agent chat when the plan doesn't reflect what they're hearing on the call.

## Record Processing and Updates

Grounding in a voice call is an active, fluid process. As the conversation unfolds, Service Assistant monitors each new transcript segment and continuously adapts the plan, so the steps always reflect where the conversation stands. For each step, Service Assistant runs a real-time search of all your grounding sources. As soon as the context shifts, Service Assistant adjusts the plan and creates a new step to match. Because a voice call is a live conversation, plan steps are more fluid than in case or messaging plans and can change frequently to stay current with the call.

By default, Service Assistant for Voice grounds on the conversation transcript and standard sources, such as subagents and knowledge articles. To add Voice Call field data and related-record data, choose one of these options.

- **Related record grounding:** Turn on Include Context from Related Records on the Voice tab of the Service Assistant Setup page. A configurable prompt template pulls standard and custom Voice Call field data into the service plan, and an overridable flow retrieves the related record details, such as Case and Account fields. Service Assistant captures updates to the grounding fields, prompt template, or flow and uses them to ground the next plan step. It doesn't regenerate the current step. Related record grounding is supported only in dynamic plans. See [Grounding Voice Service Plans with Related Records (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_rrg_vc.htm&release=264.0.0&type=5 "Learn how to use related records as a grounding source for Service Assistant for Voice to create more contextual and detailed plan steps.") and [Set Up Related Record Grounding for Voice (Optional)](https://help.salesforce.com/s/articleView?id=service.sp_rrg_setup_vc.htm&release=264.0.0&type=5 "Ground voice service plans in related records using a prompt template and flow.").
- **Agent action:** Build an agent action that takes `VoiceCall.Id` as input and queries the `RelatedRecordId` field. Because `RelatedRecordId` is a polymorphic lookup field, your action must handle multiple object types.

For the agent action option, Voice Call records also include `RecipientId` and `EndUserId` fields that identify the participant who received the call. Depending on your configuration, you can query those fields instead of or in addition to the related record. For details, see the [VoiceCall Object reference](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_voicecall.htm).

## Considerations

- Service Assistant is active only when the Voice Call record is owned by a human user. If a bot or queue owns the record, Service Assistant doesn't process the record or generate a plan.
- Voice processing doesn't show a plan summary or a **Start Plan** button. The first step appears automatically after the issue is identified.
- Service Assistant can reference the transcript only from the Voice Call record page. Service Assistant can't access the transcript when it's installed on other record pages, such as Case or Account.
- Service Assistant and the chat box stay available for about 24 hours after the call ends, so reps can complete wrap-up tasks such as requesting a call summary or drafting a follow-up email.
- Service Assistant also supports context variables for passing record data to your actions. See [Set Up Context Variables](https://help.salesforce.com/s/articleView?id=service.sp_setup_cv.htm&type=5&language=en_US).