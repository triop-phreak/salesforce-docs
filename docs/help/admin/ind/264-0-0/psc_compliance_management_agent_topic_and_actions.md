---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8c7ab61e13dab97117f8036112b5664e91d6d9b2a40c629689624e16d959464
title: Compliance Management Subagents and Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_compliance_management_agent_topic_and_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_compliance_management_agent_topic_and_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: afa7e00960ad04ef826b54bd2337b8b3842ec0c3a0dcf2cba4755706566e9307
description: Public Sector Solutions includes a subagent for regulatory compliance and related agent actions. Add the subagent to your agent that automates key compliance management tasks to help the compliance officers focus on key decision-making and complex tasks.
products:
  - Public Sector
release: "264"
---
# Compliance Management Subagents and Actions

Public Sector Solutions includes a subagent for regulatory compliance and related agent actions. Add the subagent to your agent that automates key compliance management tasks to help the compliance officers focus on key decision-making and complex tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

The Regulatory Compliance subagent includes these purpose-built actions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Description</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Check For Regulatory Code Violation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Evaluates the user's input to determine if it constitutes a regulatory
                code violation. Cross-references the input with the relevant sections or clauses in
                the regulatory code documents. Provides a clear and concise response indicating
                whether the input aligns with or violates the regulations, including specific clause
                references and explanations to support your determination.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Make sure that you configure the retriever and update the prompt template to
                      use it as a resource during setup.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Get Regulatory Code Violation Details</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Analyzes the user's request to identify the relevant section or clause
                from the regulatory code violation documents. Extracts and provides detailed
                information about the identified section or clause, ensuring the response directly
                addresses the user's question and adheres strictly to the regulations outlined
                in the documents. </p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Make sure that you configure the retriever and update the prompt template to
                      use it as a resource during setup.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Create Regulatory Code Violation</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Creates a regulatory code violation record. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Create Regulatory Transaction Fee</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Creates regulatory transaction fee and regulatory transaction fee item
              records.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Create Violation Enforcement Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Creates a violation enforcement action record for a regulatory code
              violation.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Get Violation Enforcement Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Gets violation enforcement actions and penalties to answer a user’s question
                about a specific regulatory code violation.</p>
              <div>
                <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                  <div class="slds-media slds-media_responsive">
                    <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png" alt="Note"></span></div>
                    <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Make sure that you configure the retriever and update the prompt template to
                      use it as a resource during setup.</div>
                  </div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Draft Visit Summary Email</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Generates a professional email summarizing the visit with details about the
              visit, regulatory code violations, enforcement actions, and regulatory fees along
              with their due dates and resolution notes. </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Send Visit Summary Email</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Sends email with the visit summary to the recipient, the responsible
              party.</td>

          </tr>
        </tbody>
      </table>

Customize the subagent, actions, and flows available out of the box, or use them as reference to build your own components to give the agent the required capabilities to assist in your Compliance Management process.

#### See Also

- [Agentforce Standard Asset Reference](https://help.salesforce.com/s/articleView?id=ai.copilot_ref.htm&language=en_US)
- [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.agent_data_usage.htm&type=5&language=en_US)