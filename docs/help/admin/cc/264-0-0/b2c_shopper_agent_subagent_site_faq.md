---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0784b35502224a6fd84702178b38d29ff3a4c211fc4ac6feb0f594122efc4127
title: B2C Shopper Agent | Site FAQ Subagent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_shopper_agent_subagent_site_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_shopper_agent_subagent_site_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b509facecd0cc6cbf662f8f985af17b13f8902c6611c78d3bf0a3007f21de1f
description: The Site FAQ subagent answers shopper questions about store policies, such as FAQs, shipping costs, return time frames, and refunds. It draws answers only from connected knowledge bases and returns a graceful response when it can't find a match.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Shopper Agent | Site FAQ Subagent

The Site FAQ subagent answers shopper questions about store policies, such as FAQs, shipping costs, return time frames, and refunds. It draws answers only from connected knowledge bases and returns a graceful response when it can't find a match.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.70083102493075%">
          <col style="width:39.335180055401665%">
          <col style="width:32.96398891966759%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64807e40">Subagent Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64807e43">Subagent Handles</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64807e46">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Subagent Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d64807e40 ">site_faq</td>

            <td data-label="Subagent Handles" class="slds-cell-wrap" style="vertical-align:top;" headers="d64807e43 ">
              <p>Defines the actions the agent can invoke based on the user
                request and reasoning instructions. It answers questions such as:</p>
              <ul>
                <li>What's your return policy?</li>

                <li>What is the cost to ship to Canada?</li>

                <li>What does the warranty cover?</li>

              </ul>
            </td>

            <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d64807e46 ">Customized action inputs and outputs, filters, and post-run
              logic. No predefined actions.</td>

          </tr>
        </tbody>
      </table>

To customize this subagent:

- Replace `__SITE_FAQ_CONTENT__` with your store's policy and FAQ content files. The subagent answers from these sources. Alternatively, connect the subagent to a knowledge base and use retrieval-augmented generation (RAG) to get answers. Use these actions to customize subagent behavior.
    - `rag_feature_config_id`—identifies the RAG feature configuration to use.
    - `citations_url`—base URL for source citations.
    - `citations_enabled`—turns source citations on or off.
- Modify the instructions to adjust the tone of the information presented, and the formatting, such as bullets instead of prose. If the agent can't find an answer, you can configure the subagent's return message.