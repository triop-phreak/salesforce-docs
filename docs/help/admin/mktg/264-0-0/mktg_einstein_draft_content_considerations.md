---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a51e2ff50bed5abaa20221d74e59c0d440adb340bb465647bebd8b239d983bfd
title: Considerations for the Content Creation Agent in Marketing Cloud Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_einstein_draft_content_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_einstein_draft_content_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 082f008eafc4be1bdcedb85482e89488f23ed8562760d697ed97fd50598ecb11
description: When using the Agentforce Content Creation agent to generate content, keep in mind these usage limits and considerations.
products:
  - Marketing
release: "264"
---
# Considerations for the Content Creation Agent in Marketing Cloud Next

When using the Agentforce Content Creation agent to generate content, keep in mind these usage limits and considerations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note

This content does not refer to [Agentic Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_create.htm&release=264.0.0&type=5 "Generate, refine, and publish personalized, on-brand content and images for email, SMS, MMS, and RCS campaigns in a collaborative AI workspace. Ground generated content in your marketing briefs, customer data, and brand guidelines. Generate channel-ready content variations side by side, while applying personalization and localization. Teams can review, refine, and approve content and images. When content is ready, publish it to Salesforce CMS for use in campaigns.").

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

## Language and Locale Support

  
| Language | locale | culture code |
| --- | --- | --- |
| English | English (United States) | en\_US |

## Large Language Model Support

Drafting and saving a campaign brief supports this model.

| Model |
| --- |
| OpenAI GPT-4o mini |

## Einstein Trust Layer Service Support

Drafting and saving a campaign supports these Trust Layer services.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d83910e151">Service</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d83910e154">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Service" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d83910e151 ">Dynamic Grounding with Secure Data Retrieval</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d83910e154 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Service" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d83910e151 ">
              <p style="margin-bottom:0;" dir="ltr">Prompt Defense (System policies and prompt injection detection)</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d83910e154 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Service" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d83910e151 ">Data Masking</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d83910e154 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Service" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d83910e151 ">Toxicity Detection</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d83910e154 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Service" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d83910e151 ">Audit and Feedback</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d83910e154 ">Yes</td>

          </tr>
        </tbody>
      </table>

## Region Support

Drafting content supports these models for geo-aware request routing.

 
| Model | api name |
| --- | --- |
| OpenAI GPT-4o | llmgateway\_GPT4Omni |

## Usage Types Consumed by Content Creation

Content creation uses generative AI and Data 360 to ingest, store, and process data. You’re billed in these categories when you use content creation. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage, including whether you use Einstein Requests or Flex Credits.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_tip.png)

Tip

This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US&type=5).

## Einstein Requests

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Einstein Requests is one of the usage metrics
                for generative AI. The use of generative AI capabilities, in either a production or sandbox
                environment, can consume Einstein Requests and possibly <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&amp;language=en_US" target="_blank">Data 360 credits</a>. To learn when Einstein Requests
                applies, see <a href="https://csqa6sb1.help.sfdc.sh/s/articleView?id=ai.generative_ai_usage_metering_logic.htm&amp;type=5" target="_blank">Metering for Agentforce and Generative AI
                  Usage</a>.</p>
              <p>Direct API calls to the LLM gateway use Einstein Requests. To learn
                more, see the <a href="https://www.salesforce.com/products/einstein/skus/" target="_blank">Rate Card for Einstein Requests</a>.</p>
              <p>Einstein Requests
                are available in: </p>
              <ul>
                <li>Enterprise, Performance, and Unlimited editions with an Einstein for Sales, Einstein
                  for Platform, or Einstein for Service add-on. To purchase the Einstein for Sales, Einstein
                  for Platform, or Einstein for Service add-on, contact your Salesforce account
                  executive.</li>

                <li>All Einstein 1 Editions</li>

                <li>Salesforce Enterprise and Unlimited Editions with Marketing Cloud Next Growth or
                  Advanced Edition</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Flex Credits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83910e345">Usage Type / Subtype</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83910e348">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Usage Type / Subtype" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e945" style="vertical-align:top;" headers="d83910e345 ">Standard Action</td>

            <td data-label="Description" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e948" style="vertical-align:top;" headers="d83910e348 ">
              <p>Usage is determined by the number of standard actions called by the agent in a text
                conversation. Currently, every standard action called by the agent is metered as one
                standard action, irrespective of the number of tokens processed. </p>
              <p>Standard agent actions are actions that are available out-of-the-box. To check the list
                of Standard actions, see <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Standard Action Reference</u></a>.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Use of some standard agent actions require that a subscription has been purchased for
                      each user that accesses these actions, such as a subscription to Agentforce for Sales
                      Add-on or Agentforce for Service Add-on. To determine which subscription is required for
                      such standard actions, see Standard Action Reference at <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Standard Action Reference</u></a>. While this
                      requirement is not technically enforced yet, users who don’t have the required add-on
                      license will lose access to such actions for which they don’t have a license when the
                      requirement is enforced.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage Type / Subtype" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e974" style="vertical-align:top;" headers="d83910e345 ">Custom Action</td>

            <td data-label="Description" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e977" style="vertical-align:top;" headers="d83910e348 ">
              <p>Usage is determined by the number of custom actions called by the agent in a text
                conversation. Currently, every custom action called by the agent is metered as one custom
                action, irrespective of the number of tokens processed. </p>
              <p style="margin-bottom:0;">Async calls to Salesforce AI in custom action implementation may incur additional
                charges.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage Type / Subtype" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e989" style="vertical-align:top;" headers="d83910e345 ">Standard Voice Action</td>

            <td data-label="Description" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e992" style="vertical-align:top;" headers="d83910e348 ">
              <p>Usage is determined by the number of standard actions executed by the agent in a voice
                conversation.</p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Use of some standard agent actions require that a subscription has been purchased for
                    each user that accesses these actions, such as a subscription to Agentforce for Sales
                    Add-on or Agentforce for Service Add-on. To determine which subscription is required for
                    such standard actions, see Standard Action Reference at <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Standard Action Reference</u></a>. While this
                    requirement is not technically enforced yet, users who don’t have the required add-on
                    license will lose access to such actions for which they don’t have a license when the
                    requirement is enforced.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage Type / Subtype" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1008" style="vertical-align:top;" headers="d83910e345 ">Custom Voice Action</td>

            <td data-label="Description" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1011" style="vertical-align:top;" headers="d83910e348 ">
              <p>Usage is determined by the number of custom
                actions called by the agent in a voice conversation. </p>
              <p dir="ltr">Custom actions are actions
                that are created by you or which result from your modification of a standard action. To
                learn more about what customer created actions are, see <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Create a Custom Agent Action</u></a>. To learn more
                about how standard actions become custom actions, see <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_edit_reference.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Editing Standard Agent Action Reference
                    Actions</u></a>.</p>
              <p style="margin-bottom:0;">Async calls to Salesforce AI in custom action implementation
                may incur additional charges.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage Type / Subtype" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1029" style="vertical-align:top;" headers="d83910e345 ">Starter Prompts</td>

            <td data-label="Description" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1032" style="vertical-align:top;" headers="d83910e348 ">
              <p>Usage is calculated based on two factors: the number
                of direct requests to the LLM via the LLM gateway, and whether the gateway uses a Bring Your
                Own Large Language Model (BYOLLM).</p>
              <p>Each starter prompt includes the processing of up to
                2,000 tokens. Usage is measured in total tokens, which include both input and output tokens.
                Total tokens are counted in 2,000-token chunks, rounded up. Requests with more than 2,000
                total tokens are metered as multiple prompts, with each additional 2,000-token chunk
                counting as a new prompt. For example, a request with 6,500 total input and output tokens is
                metered as 4 prompts.</p>
              <p style="margin-bottom:0;">Tokens are units of data processed by the
                AI models.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage Type / Subtype" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1043" style="vertical-align:top;" headers="d83910e345 ">
              <p>Standard Prompts</p>
              <p>Basic Prompts</p>
              <p style="margin-bottom:0;">Advanced Prompts</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1055" style="vertical-align:top;" headers="d83910e348 ">
              <p>Usage is calculated based on two factors:
                the number of direct requests to the LLM via the LLM gateway, and whether the gateway uses a
                Salesforce managed large language model. The specific category depends on the model that is
                used. See Large <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&amp;language=en_US" target="_blank">Language Model Support</a> to find out which usage types
                apply. </p>
              <p>All Standard, Basic, and Advanced prompts process up to 2,000 total tokens per
                prompt, including input and output tokens. Usage is measured in total tokens. Total tokens
                are counted in 2,000-token chunks, rounded up. Requests with more than 2,000 total tokens
                are metered as multiple prompts, with each additional 2,000-token chunk counting as a new
                prompt. For example, a request with 6,500 total input and output tokens is metered as 4
                prompts. </p>
              <p>Tokens are units of data
                processed by the AI models. </p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Advanced Prompts were launched with a designated multiplier listed in the Agentforce
                      <a href="https://www.salesforce.com/agentforce/rates/" target="_blank">Flex Credits Rate Card</a>. Salesforce will start metering the use of Advanced
                      Prompts on July 21, 2026.
                    </div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage Type / Subtype" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1076" style="vertical-align:top;" headers="d83910e345 ">Translation</td>

            <td data-label="Description" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1079" style="vertical-align:top;" headers="d83910e348 ">
              <p>Translation converts text from one human language into
                text of another, a process executed by machine translation models. Translation usage is
                metered by the number of characters processed for the translation. </p>
              <p style="margin-bottom:0;">To understand how your
                consumption appears in the Digital Wallet, consider a scenario where you process 9,000
                characters for translation. Because this usage is in units of one million characters, your
                actual consumption is 0.009 units (9,000 divided by 1,000,000). In the Digital wallet, this
                usage is rounded to two decimal places and the value is displayed as 0.01 units.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage Type / Subtype" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1087" style="vertical-align:top;" headers="d83910e345 ">Agentforce Voice Minutes</td>

            <td data-label="Description" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1090" style="vertical-align:top;" headers="d83910e348 ">
              <p>Usage is determined by the duration of the
                voice call between an end user and Agentforce Voice. Usage is rounded up to the next full
                minute, meaning any fraction of a minute is treated as a full minute. </p>
              <p>For example, </p>
              <ul>
                <li>A call of 60 seconds is billed as 1 minute. </li>

                <li>A call of 61 seconds is billed as 2 minutes.</li>

              </ul>
              <p style="margin-bottom:0;">If your org has both Agentforce Voice Actions and Agentforce Voice Minutes enabled,
                Voice Minutes take precedence for billing. When Agentforce Voice Minutes are available in
                your org, only Agentforce Voice Minutes are metered, and Voice Actions usage types are not
                applied to the same activity. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage Type / Subtype" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1108" style="vertical-align:top;" headers="d83910e345 ">Speech-to-Text</td>

            <td data-label="Description" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1111" style="vertical-align:top;" headers="d83910e348 ">Speech-to-Text converts spoken audio into written
              text, a process run by automatic speech recognition (ASR) models. Usage is calculated based
              on the duration of the audio processed for each transcription, in seconds. In Digital
              Wallet, this usage is aggregated and displayed in minutes. </td>

          </tr>
          <tr class="">
            <td data-label="Usage Type / Subtype" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1117" style="vertical-align:top;" headers="d83910e345 ">Text-to-Speech</td>

            <td data-label="Description" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1120" style="vertical-align:top;" headers="d83910e348 ">
              <p>Text-to-Speech converts written text into
                natural-sounding spoken audio, a process run by automatic Speech Synthesis models. Usage is
                metered by the number of text characters processed for the speech generation. In the Digital
                Wallet, this usage is aggregated and displayed in units of million characters. </p>
              <p style="margin-bottom:0;">To
                understand how your consumption appears in the Digital Wallet, consider a scenario where
                you process 9,000 characters for conversion from text to speech. Because this usage is in
                units of one million characters, your actual consumption is 0.009 units (9,000 divided by
                1,000,000). In the Digital wallet, this usage is rounded to two decimal places and the
                value is displayed as 0.01 units.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage Type / Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d83910e345 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d83910e348 ">&nbsp;</td>

          </tr>

          <tr class="">
            <td data-label="Usage Type / Subtype" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1136" style="vertical-align:top;" headers="d83910e345 ">Email</td>

            <td data-label="Description" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1139" style="vertical-align:top;" headers="d83910e348 ">Usage is calculated based on the number of
              interactions resolved by Help Agent through email.</td>

          </tr>
          <tr class="">
            <td data-label="Usage Type / Subtype" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1145" style="vertical-align:top;" headers="d83910e345 ">Enhanced Chat &amp; Portal</td>

            <td data-label="Description" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1148" style="vertical-align:top;" headers="d83910e348 ">
              <p style="margin-bottom:0;">Usage is calculated based on the number of interactions resolved by Help Agent through
                Enhanced Chat or a portal. A resolution is defined as up to 2 hours of interaction. If the
                user interacts with the agent for more than 2 hours, it is counted as a second resolution.
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Usage Type / Subtype" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1157" style="vertical-align:top;" headers="d83910e345 ">Third-Party Messaging Channels</td>

            <td data-label="Description" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1160" style="vertical-align:top;" headers="d83910e348 ">Usage is calculated based on the number of interactions resolved by Help Agent through
              third-party messaging channels such as WhatsApp, Facebook Messenger, or SMS. A resolution is
              defined as up to 2 hours of interaction. If the interaction exceeds 2 hours, it is counted
              as a second resolution.</td>

          </tr>
          <tr class="">
            <td data-label="Usage Type / Subtype" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1166" style="vertical-align:top;" headers="d83910e345 ">Voice Channel </td>

            <td data-label="Description" class="slds-cell-wrap" id="mktg_einstein_draft_content_considerations__d379e1169" style="vertical-align:top;" headers="d83910e348 ">Usage is calculated based on the number of
              interactions resolved by Help Agent through a voice call. The duration limit for a single
              resolution is 10 minutes. Calls extending beyond 10 minutes are counted as multiple
              resolutions (for example, a 12-minute call is counted as 2 resolutions when
              resolved).</td>

          </tr>
          <tr class="">
            <td data-label="Usage Type / Subtype" class="slds-cell-wrap" style="vertical-align:top;" headers="d83910e345 ">&nbsp;</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d83910e348 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

When you create content, credits can be consumed in usage types on other consumption cards by related features such as [Agentforce Data Library](https://help.salesforce.com/s/articleView?id=ai.data_library_parent.htm&language=en_US), [Audit and Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&language=en_US), or [Data 360 Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&language=en_US).

## Data Cloud One Support

Drafting content in Marketing Cloud Next isn't supported in Data Cloud One companion orgs.

## Limits and Allowances

Generative AI features in Marketing Cloud Next consume AI requests.

#### See Also

- [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US)