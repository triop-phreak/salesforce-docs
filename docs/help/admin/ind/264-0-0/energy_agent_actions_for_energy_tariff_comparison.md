---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 022bd8e1843f1df6da65caa52b3c554650a7be69feeb875cf67b31b586838b80
title: Agent Actions for Energy Tariff Comparison
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_agent_actions_for_energy_tariff_comparison.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_agent_actions_for_energy_tariff_comparison.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d26b7d5b856e60dfa009c419d484373ece121d1ee43f8430885801f2bbbf8cc1
description: These are the agent actions available for tariff comparison in Energy & Utilities to run the jobs requested by reps.
products:
  - Energy and Utilities
release: "264"
---
# Agent Actions for Energy Tariff Comparison

These are the agent actions available for tariff comparison in Energy & Utilities to run the jobs requested by reps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Energy &amp; Utilities add-on</td></tr></tbody></table>

## Included Agent Actions

These are the agent actions included in this subagent to run the jobs requested by sales reps.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34724e75">Included Agent Action</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34724e78">description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Included Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d34724e75 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_energy_get_gully_priced_prooducts.htm&amp;language=en_US" target="_blank">Get Fully Priced Products</a></td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34724e78 ">Gets the fully priced tariff plans for the selected category at the customer's
              premise, priced against the provided consumption value, service points, and
              attributes.</td>

          </tr>
          <tr class="">
            <td data-label="Included Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d34724e75 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_energy_get_tariff_configurations.htm&amp;language=en_US" target="_blank">Get Tariff Configurations</a></td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34724e78 ">Gets the tariff configuration for a specified catalog and category to return
              the catalogs, categories, consumption parameters, and tariff attribute
              schema.</td>

          </tr>
          <tr class="">
            <td data-label="Included Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d34724e75 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_energy_get_available_service_points.htm&amp;language=en_US" target="_blank">Get Available Service Points</a></td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34724e78 ">Gets a collection of available service point records at the selected premise,
              including market identifiers and distribution regions, to drive category selection,
              pricing, and enrollment.</td>

          </tr>
          <tr class="">
            <td data-label="Included Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d34724e75 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_energy_get_customer_service_addresses.htm&amp;language=en_US" target="_blank">Get Customer Service Addresses</a></td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34724e78 ">Gets a list of active service address records linked to a known customer
              account.</td>

          </tr>
          <tr class="">
            <td data-label="Included Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d34724e75 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_energy_submit_customer_enrollment.htm&amp;language=en_US" target="_blank">Submit Customer Enrollment</a></td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34724e78 ">Submits a tariff enrollment order for a known Energy &amp; Utilities customer
              using the provided customer details, pricing details, and service points.</td>

          </tr>
          <tr class="">
            <td data-label="Included Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d34724e75 "><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_energy_generate_tariff_pricing_request.htm&amp;language=en_US" target="_blank">Generate Tariff Pricing Request</a></td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d34724e78 ">
              <p>Generates the pricing request for the Get Fully Priced Products action from the
                selected fuel category, consumption context, chosen service points, and
                price-impacting tariff attributes. Emits one service point entry per required fuel
                (Electricity, Gas, or both for Dual Fuel), each with its consumption details and
                resolved tariff attributes.
              </p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This action needs to be used in combination with the Get Fully Priced
                    Products action.</div>
                </div>
              </div>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Agents and Data Usage](https://help.salesforce.com/s/articleView?id=ai.copilot_data_usage.htm&language=en_US)