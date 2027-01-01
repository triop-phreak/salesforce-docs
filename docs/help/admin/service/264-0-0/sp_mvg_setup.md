---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb22b69b2857b98c2d2748aff4d2b7bedd9502c3f547a6b6e479ec1788638cc4
title: Set Up Related Record Grounding for Case (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_mvg_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_mvg_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d42904731fe0b4bedaba922fa5f03e67661618735d071ce84ccfd4f13f91ef72
description: Ground service plans on messaging sessions and voice call records that are associated with the case.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Set Up Related Record Grounding for Case (Optional)

Ground service plans on messaging sessions and voice call records that are associated with the case.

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
              <a name="sp_mvg_setup__image_scz_pgf_5cc"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_mvg_setup__image_scz_pgf_5cc" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case with guidance and dynamic plans.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/crossmark.png" alt="X icon"></span> This article doesn't apply to:
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Messaging and Voice.</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7596e94">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7596e94 ">To set up Messaging Session and Voice Call record grounding:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7596e94 ">Service Planner Builder permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note This section provides the set up steps for Messaging Session or Voice Call record grounding. Set up is optional. For reference information on how the feature works and considerations, see [Grounding Case Service Plans with Related Records](https://help.salesforce.com/s/articleView?id=service.sp_mvg.htm&language=en_US).

When a Case is created from a Messaging Session or a Voice Call, Service Assistant analyzes the record transcripts as a grounding source. As a result, the case summary and service plan includes key details from the conversation.

Specifically, the service plan summary states what occurred in the conversation and what resolution steps were completed. In addition, the drafted plan starts the plan steps from where the conversation left off. The record grounding provides service reps with more context-specific and streamlined resolution guidance in the service plan.

Keep in mind that Service Assistant references only the text transcript from the related records as a grounding source. Attachments (such as images or files) included in the related records aren’t used as grounding sources. In addition, Service Assistant only ground on messaging sessions that are set to Ended or voice calls that are set to Complete. Service Assistant can’t ground on active messaging sessions or voice calls.

## Turn on Messaging and Voice Record Grounding

1. From the Service Assistant Setup page, go to the Customize Experience by Object section.
2. From the Case tab, go to the Turn on Messaging and Voice Record Grounding section and then turn the toggle to On.

![Record grounding Setup page toggle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_msg_voice_setup_page.png)

## Assign Permissions for Related Record Grounding

Create and assign the Conversation Grounding Access custom permission set to the ServicePlanner User.

The ServicePlanner User (the agent user) requires a custom permission set with specific app and object permissions. This grants Service Assistant record-level access to process the Messaging Session or Voice Call transcripts and include the information in a service plan.

Service reps don’t require additional permissions to view data from Messaging Session or Voice Call records included in drafted service plans. However, accessing the messaging session or voice call record from the case still adheres to your organization's sharing rules. Service reps must have record-level access to open and view the records attached to the Case.

1. From the Service Assistant Setup page, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. From the Permission Sets Setup page, click **New**.
3. From the Label field, enter Conversation Grounding Access. This is a suggested name. You can enter an alternative name.
4. From the License field, select **Einstein Agent**.
5. Click **Save**.
6. From the permission set detail page, add these permissions to the permission set.
    1. App Permission: Access Conversations Entries, View all Voice and Video Calls
    2. Messaging Sessions Object Permission: Read, View All Fields
7. Assign the permission set to the ServicePlanner User.

Cases created from Messaging Sessions and Voice Calls are now used as grounding sources when drafting service plans. An example is provided below. To be used as a grounding source, Messaging Sessions must have the status set to Ended, and Voice Call records must have the status set to Completed.

For cases with existing service plans, any messaging or voice record that is either already attached to the case or added after the feature is turned on is considered new information. The Redraft Plan button shows and service reps can redraft the plan to incorporate the record data into the service plan.

Find more details and considerations in the Grounding Scenarios section of [Grounding with Related Records](https://help.salesforce.com/s/articleView?id=service.sp_mvg.htm&language=en_US).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_example.png)

Example

![Record grounding processing analysis](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_msg_record_summary_state_td3.png)