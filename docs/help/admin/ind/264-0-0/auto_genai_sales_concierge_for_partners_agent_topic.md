---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f45c56eccdde002c12274511721549d24413c20f8b4a2e5267b038052ddc3db
title: "Subagent: Automotive Sales Concierge for Partners"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_sales_concierge_for_partners_agent_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_sales_concierge_for_partners_agent_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 002969cc8f435887a5a503391327c52f3b6ff7fd7c626e1f970298b2fae6438a
description: Partner users can use the Automotive Sales Concierge for Partners subagent from an Experience Cloud site to search new vehicles for sale and related accessories, capture sales opportunities, create quotes, schedule test drives, initiate trade-in appraisals, and draft emails.
products:
  - Automotive
release: "264"
---
# Subagent: Automotive Sales Concierge for Partners

Partner users can use the Automotive Sales Concierge for Partners subagent from an Experience Cloud site to search new vehicles for sale and related accessories, capture sales opportunities, create quotes, schedule test drives, initiate trade-in appraisals, and draft emails.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">AutomotiveSalesConciergeForPartners</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li>Search Related Product And Parts</li>

                <li>Send Email to Contacts</li>

                <li>Get Work Type Group and Territories</li>

                <li>Search Customer Accounts</li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_veh_for_cust.htm&amp;language=en_US&amp;type=5" target="_blank">Get Vehicles for a Customer</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_auto_get_avl_appt_slots.htm&amp;language=en_US&amp;type=5" target="_blank">Get Available Appointment Slots</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_auto_srch_veh_def.htm&amp;language=en_US&amp;type=5" target="_blank">Search Vehicle Definitions</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_auto_create_veh_appraisal.htm&amp;language=en_US&amp;type=5" target="_blank">Create Vehicle Appraisal</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_create_opportunity_with_products_and_preferred_seller.htm&amp;language=en_US&amp;type=5" target="_blank">Create Opportunity with Products and Preferred
                    Seller</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_mfg_create_quote_from_opportunity.htm&amp;language=en_US&amp;type=5" target="_blank">Create Quote from Opportunity</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_auto_sched_auto_appt.htm&amp;language=en_US&amp;type=5" target="_blank">Schedule Automotive Appointment</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "Create a Quote with 5% discount"
- "I want to initiate a trade-in for this customer"
- "I want to schedule a test drive for Neogen Ionic EV 2024"