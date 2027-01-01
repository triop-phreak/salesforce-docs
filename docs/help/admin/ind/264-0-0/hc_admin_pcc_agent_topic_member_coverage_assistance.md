---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ffcf2ad7249512404ac02fbf26817b212e343d7ce1bfd8094c19f4ab729bc25
title: "Subagent: Member Coverage Assistance"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_agent_topic_member_coverage_assistance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agent_topic_member_coverage_assistance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 543603df67f59f80ff9639c0fff55f5866ed46b9087b4189790fa5d7356c114c
description: Resolve member queries about coverage, benefits, and plan details.
products:
  - Health
release: "264"
---
# Subagent: Member Coverage Assistance

Resolve member queries about coverage, benefits, and plan details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud Add-on license</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">MemberCoverageAssistance</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_fetch_individual_record_id.htm&amp;language=en_US" target="_blank">Fetch Individual Record ID</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_find_specific_member_coverage.htm&amp;language=en_US" target="_blank">Find Specific Member Coverage</a>
              </p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_hc_get_member_coverage_summary.htm&amp;language=en_US" target="_blank">Get Member Coverage Summary</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_agentforce_setup.htm&amp;release=264.0.0&amp;type=5" title="To help payer contact center reps deliver efficient member and provider interactions by using Agentforce, enable the required settings and set up Agentforce for Payer Contact Center.">Set Up Agentforce for
                Payer Contact Center</a></td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "Is coverage for member ID: 54321 currently active?"
- "Find the amount of the deductible member ID: 54321 has paid so far this year."
- "How many physical therapy appointments are covered by the plan for member ID: 54321?"