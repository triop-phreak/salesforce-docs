---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 149a9a5b1191dfd202d42fe76697a3594a65c174c557495a0e5a920e0b045631
title: Set Up Dynamic Plan Translation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_dp_translation_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_dp_translation_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd2eaf2560b0ff4c2d9187b0402100eb0a91d78b73ef3cc472798d8ec456fd54
description: Add a language parameter to your agent's Agent Script so that Service Assistant translates dynamic plans into service reps' languages.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Set Up Dynamic Plan Translation

Add a language parameter to your agent's Agent Script so that Service Assistant translates dynamic plans into service reps' languages.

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

            <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case, Messaging, and Voice with dynamic plans.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/crossmark.png" alt="X icon"></span> This article doesn't apply to:
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case with guidance plans.</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51695e89">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51695e89 ">To set up dynamic plan translation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51695e89 ">
              <p>Service Planner Builder permission set</p>
              <p>AND</p>
              <p>Agentforce Default Admin
                permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application permission OR System Administrator
                profile</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_important.png)

Important These setup steps apply only to Service Assistant agents in the new Agentforce Builder. These include agents that you create in the new builder using the Service Assistant agent template and agents that you migrate from the legacy builder.

Before you begin, configure your agent's language settings, including the Agent Default Language and Agent Allowed Languages. See [Update Language Settings](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm&type=5&language=en_US). Service Assistant doesn't support Adaptive Language Mode.

To translate dynamic plans, Service Assistant requires a specific language parameter in the agent's configuration settings in Agent Script. This parameter is required for all Service Assistant agents and each agent version that you want to use.

1. From the Agents list in the Agentforce Studio app, open your Service Assistant agent.
2. In Agent Editor, select the **Script** toggle.
3. Go to the `config:` section of your Agent Script.
4. After the agent `description:` entry, add `additional_parameter__enforce_end_user_language: True`.
    
    A warning message appears. This is expected, and you can ignore it.
    
    ![Example of the warning message that appears after you add the language parameter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_language_configuration.png)
5. Save your agent.

After you save your agent, run a basic test of your setup in Preview. Enter any phrase related to your subagents. Confirm that the agent translates its response.

To run the test, make sure your Salesforce user language is set to one of the Allowed Languages in the agent's Language Settings. Responses are based on the language setting of the user running the test, not the language of the message entered in the chat.

![Example of a translated response in a service plan](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_language_configuration_preview.png)

Testing in Preview is only a general setup check. To confirm full service plan translation, test on a live case, messaging session, or voice call record. Your user language must also be set to one of the Allowed Languages for that test.

Before you test on live records, commit and activate your agent. To understand how Service Assistant translates dynamic plans, see [Dynamic Plan Translation](https://help.salesforce.com/s/articleView?id=service.sp_dp_translation.htm&release=264.0.0&type=5 "Learn how and when Service Assistant translates dynamic plans.").

![The Service Assistant component showing a dynamic plan in Spanish for a service rep whose language is Spanish. The component name, steps, and chat box are also in Spanish.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_dp_translation.png)