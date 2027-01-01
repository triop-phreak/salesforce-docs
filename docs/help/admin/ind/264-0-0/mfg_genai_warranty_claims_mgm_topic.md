---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 279fe1c1eca3a26e303eed3298453298f0ee6d85ceae4f5d619ca75b514d4a11
title: "Subagent: Warranty Claims Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_warranty_claims_mgm_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_warranty_claims_mgm_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ba4bf4e37d234838cff735dc5e362adce292c8dcd7b40c3a28c97c7f93dbebb
description: Service reps in an Manufacturing original equipment manufacturer (OEM) can use the Warranty Claims Management subagent to summarize submitted warranty claims, check the status of their claims, and validate the warranty information of their assets or parts. This subagent provides a conversational AI assistant, helping service reps to interact with the system using natural language and query information specific to the warranty lifecycle of products and parts, all in one flow.
products:
  - Manufacturing
release: "264"
---
# Subagent: Warranty Claims Management

Service reps in an Manufacturing original equipment manufacturer (OEM) can use the Warranty Claims Management subagent to summarize submitted warranty claims, check the status of their claims, and validate the warranty information of their assets or parts. This subagent provides a conversational AI assistant, helping service reps to interact with the system using natural language and query information specific to the warranty lifecycle of products and parts, all in one flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              with the Agentforce for Manufacturing add-on or included in Agentforce 1
              Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing
              add-on to access the action.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">WarrantyClaimsManagement</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_get_wrnty_claims_for_acct.htm&amp;type=5&amp;language=en_US" target="_blank">​Get Warranty Claims for Account</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_send_eml_to_contacts.htm&amp;type=5&amp;language=en_US" target="_blank">​​Send Email to Contacts</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_get_wrnty_rel_rec_summ.htm&amp;type=5&amp;language=en_US" target="_blank">​Get Warranty Related Record
                    Summary​​</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_check_asset_wrnty.htm&amp;type=5&amp;language=en_US" target="_blank">​Check Asset For Warranty​​</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_srch_cust_acct.htm&amp;type=5&amp;language=en_US" target="_blank">​Search Customer Accounts</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_check_cov_for_parts.htm&amp;type=5&amp;language=en_US" target="_blank">Check Coverage for Parts</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "Search for account named Neogen Industries"
- “Show claims for the Neogen account”
- "Check if this customer's hydraulic asset is currently under warranty?"

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example Here’s how service reps can launch Agentforce from a customer’s account page and summarize warranty claims information for customers by using Agentforce.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22676e160">Example Utterance or User Input</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22676e163">Agent response</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22676e166">Standard Action Engaged</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d22676e160 ">“Show the claims of the Neogen account” </td>

                <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d22676e163 ">The agent searches for and displays the Neogen account, asks for confirmation,
                  then retrieves and displays the list of warranty claims for that account.</td>

                <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d22676e166 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_get_wrnty_claims_for_acct.htm&amp;type=5&amp;language=en_US" target="_blank">​Get Warranty Claims for Account</a></td>

              </tr>
              <tr class="">
                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d22676e160 ">"Check warranty for asset SN-EXC-1001"</td>

                <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d22676e163 ">The agent checks the warranty status and displays available warranty records
                  for the asset.</td>

                <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d22676e166 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_check_asset_wrnty.htm&amp;type=5&amp;language=en_US" target="_blank">​Check Asset For Warranty​​</a></td>

              </tr>
              <tr class="">
                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d22676e160 ">"Is the hydraulic pump covered under this excavator's warranty?"</td>

                <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d22676e163 ">
                  <p>If the hydraulic pump is a serialized part, the agent searches the excavator's
                    asset hierarchy for matching child assets. If multiple matches are found, the
                    agent asks the user to select the correct asset before checking warranty
                    coverage.</p>
                  <p style="margin-bottom:0;">If the hydraulic pump is a non-serialized part, the agent checks the root asset's
                    warranty coverage and returns any covered items matching the user's
                    description.</p>
                </td>

                <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d22676e166 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_check_cov_for_parts.htm&amp;type=5&amp;language=en_US" target="_blank">Check Coverage for Parts</a></td>

              </tr>
              <tr class="">
                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d22676e160 ">"Summarize this warranty record"</td>

                <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d22676e163 ">The agent generates a detailed summary showing warranty status, coverage terms,
                  financial details, and exclusion alerts.</td>

                <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d22676e166 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_get_wrnty_rel_rec_summ.htm&amp;type=5&amp;language=en_US" target="_blank">​Get Warranty Related Record
                    Summary​​</a>​​</td>

              </tr>
              <tr class="">
                <td data-label="Example Utterance or User Input" class="slds-cell-wrap" style="vertical-align:top;" headers="d22676e160 ">“Can you share all this information to the customer’s email address?”</td>

                <td data-label="Agent response" class="slds-cell-wrap" style="vertical-align:top;" headers="d22676e163 ">The agent sends an email with the warranty coverage details to the
                  customer.</td>

                <td data-label="Standard Action Engaged" class="slds-cell-wrap" style="vertical-align:top;" headers="d22676e166 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_send_eml_to_contacts.htm&amp;type=5&amp;language=en_US" target="_blank">​​Send Email to Contacts</a></td>

              </tr>
            </tbody>
          </table>