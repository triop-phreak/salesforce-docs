---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da2aad33574b7c1525f7afb7bc010b8a3762564bbedd2029c418291d5ce40830
title: Usage Types Consumed by the B2C Shopper Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopper_agent_usage_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_usage_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 118b31cd81c882bd2ee377288281284f30078f5be682cf91ee57e519c862198b
description: The Shopper Agent uses generative AI and Data Cloud to ingest, store, and process data. You’re billed in these categories when you use the Shopper Agent. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Usage Types Consumed by the B2C Shopper Agent

The Shopper Agent uses generative AI and Data Cloud to ingest, store, and process data. You’re billed in these categories when you use the Shopper Agent. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_tip.png)

Tip This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:15.000000000000002%">
        <col style="width:15.000000000000002%">
        <col style="width:35%">
        <col style="width:35%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65997e47">Card</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65997e50">Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65997e53">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d65997e56">Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e47 ">Conversations</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e50 ">Agentforce: ASA Messaging</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e53 ">
            <p>For this subtype of the Agentforce usage type, Salesforce calculates usage based on
              conversation windows. A conversation window starts: </p>
            <ul>
              <li>when the user sends a message for the first time after the previous conversation window
                ends, or</li>

              <li>when ASA sends a pre-configured welcome message first.</li>

            </ul>
            <p>The end of the conversation window differs for each Digital Engagement channel on
              which ASA is enabled.</p>
            <p>For the Enhanced Chat channels: </p>
            <ul>
              <li>Messaging for Web: For unauthenticated users, the conversation window ends when the
                user explicitly clicks End Conversation. For authenticated users, the conversation window
                ends 24 hours after the start of the conversation.</li>

              <li>Messaging for In-App: The conversation window ends 24 hours after the start of the
                conversation.</li>

            </ul>
            <p>For these channels, the conversation window ends 24 hours after the start of the
              conversation: </p>
            <ul>
              <li>Enhanced WhatsApp</li>

              <li>Enhanced Facebook Messenger</li>

              <li>Enhanced Apple Messages for Business</li>

              <li>Enhanced SMS</li>

              <li>Bring Your Own Channel</li>

              <li>Enhanced LINE</li>

            </ul>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e56 ">
            <p style="margin-bottom:0;">The Shopper Agent (ASA) only supports inbound conversations, which are conversations that
              a user initiates. See <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&amp;language=en_US" target="_blank">Generative AI
                Billable Usage Types</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e47 ">Data Services Credits</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e50 ">Batch Data Pipeline</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e53 ">Salesforce calculates usage based on the amount of batch data processed by <span>Data 360</span> data streams across all connectors.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e56 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e47 ">Data Services Credits</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e50 ">Data Queries</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e53 ">
            <p>Salesforce calculates usage based on the number of records processed.</p>
            <p style="margin-bottom:0;">The count of records processed depends on the structure of a query and other related
              factors such as the total number of records in the objects being queried.</p>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e56 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e47 ">Data Services Credits</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e50 ">Unstructured Data Processed</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e53 ">
            <p>Salesforce calculates usage based on the amount of unstructured data processed. For
              example, if the search index processes 100 PDF documents that are 1 MB each, Salesforce
              calculates usage as 100 MB. If the search index processes five audio/video files that are
              on average 100 MB each, Salesforce calculates usage as 500 MB.</p>
            <p style="margin-bottom:0;">In <span>Data 360</span>, unstructured data can be chunked and vectorized using an
              embedding model. Salesforce computes usage only once across both these activities. For
              example, if one 100 MB PDF document is chunked and vectorized, Salesforce computes usage as
              100 MB, not as 200 MB.</p>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e56 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e47 ">Data Storage</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e50 ">Storage Beyond Allocation</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e53 ">Salesforce calculates usage based on the amount of storage used above the amount
            allocated.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e56 ">Storage refers to the amount of data stored in <span>Data 360</span>. Storage
            used outside of <span>Data 360</span>, such as data stored on the Salesforce Lightning
            Platform, isn't counted toward this limit. Data you ingest into <span>Data 360</span> B2C Shopper Agent conversations is counted toward your storage allocation. If you use
            more data than allocated, usage is charged.</td>

        </tr>
        <tr class="">
          <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e47 ">Einstein Requests</td>

          <td data-label="Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e50 ">Einstein Requests</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e53 ">
            <p>Einstein Requests is a usage metric for generative AI. The use of generative AI
              capabilities, in either a production or sandbox environment, consumes Einstein Requests and
              possibly <span>Data 360</span> credits. To learn more, see <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&amp;language=en_US" target="_blank">Data Cloud
                Billable Usage Types</a>.
            </p>
            <p>API calls to the LLM gateway use Einstein Requests. For each API call to the LLM gateway,
              the number of Einstein Requests used depends on the API call size factor and the LLM usage
              type multiplier. To learn more, see the <a href="https://www.salesforce.com/content/dam/web/en_us/www/documents/einstein-platform-sku-rate-card-base-co-create.pdf" target="_blank">Rate Card for Einstein Requests</a>.</p>
            <p>Einstein Requests are available in: </p>
            <ul>
              <li>Enterprise, Performance, and Unlimited editions with an Einstein for Sales, Einstein
                for Platform, or Einstein for Service add-on. To purchase the Einstein for Sales, Einstein
                for Platform, or Einstein for Service add-on, contact your Salesforce account
                executive.</li>

              <li>All Einstein 1 Editions</li>

              <li>Marketing Cloud — Growth — Enterprise Edition and Unlimited Edition</li>

            </ul>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e56 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&amp;language=en_US" target="_blank">Generative AI
              Billable Usage Types</a>. </td>

        </tr>
        <tr class="">
          <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e47 ">Flex Credits</td>

          <td data-label="Type" class="slds-cell-wrap" id="b2c_shopper_agent_usage_types__standard_action_type" style="vertical-align:top;" headers="d65997e50 ">Standard Action</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e53 ">
            <p>The number of standard agent actions determines usage. Each standard agent action
              includes the processing of up to 10,000 tokens. Tokens are units of data processed by AI
              models. Actions exceeding this limit count as a separate standard action each time the
              action exceeds the 10,000 token limit. For example, processing 20,001 tokens is 3 standard
              actions. Actions involving lengthy prompts sent to the LLM can count as multiple actions
              where the action exceeds the 10,000 tokens per action limit. </p>
            <p>Standard agent actions are
              actions that are available out-of-the-box. To check the list of standard actions, see <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&amp;type=5&amp;language=en_US" target="_blank">Standard Action Reference</a>. </p>
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Use of
                  some standard agent actions require that each user who accesses these actions has purchased
                  a subscription, such as a subscription to Agentforce for Sales Add-on or Agentforce for
                  Service Add-on. To determine which subscription is required for such standard actions, see
                  Standard Action Reference at <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&amp;type=5&amp;language=en_US" target="_blank">Standard Action Reference</a>. While this
                  requirement is not technically enforced yet, users who don’t have the required add-on
                  license will lose access to such actions for which they don’t have a license when
                  Salesforce enforces the requirement.</div>
              </div>
            </div>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e56 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Card" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e47 ">Flex Credits</td>

          <td data-label="Type" class="slds-cell-wrap" id="b2c_shopper_agent_usage_types__custom_action_type" style="vertical-align:top;" headers="d65997e50 ">Custom Action</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e53 ">
            <p>The number of custom actions determines usage. Each custom action includes the
              processing of up to 10,000 tokens. Tokens are units of data processed by AI models. Actions
              exceeding this limit count as a new custom action each time the action exceeds the 10,000
              token limit. For example, processing 20,001 tokens is 3 custom actions. Actions involving
              lengthy prompts sent to the LLM can count as multiple actions where the action exceeds the
              10,000 token per-action limit. </p>
            <p style="margin-bottom:0;" dir="ltr">Custom actions are actions that you create or
              which result from your modification of a standard action. To learn more about what customer
              created actions are, see <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Create a Custom Agent Action</u></a>. To learn more
              about how standard actions become custom actions, see <a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_edit_reference.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Editing Standard Agent Action Reference
                  Actions</u></a>.</p>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d65997e56 ">&nbsp;</td>

        </tr>
      </tbody>
    </table>