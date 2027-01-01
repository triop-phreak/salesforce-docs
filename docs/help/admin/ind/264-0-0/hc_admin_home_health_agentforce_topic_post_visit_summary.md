---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a79d4ae47ccd3eeacc85cbb93e0f7cb92dc9fe3ffb36ae4d5e3eddac1d62d842
title: "Subagent: Home Healthcare Visit Summary"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_agentforce_topic_post_visit_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_agentforce_topic_post_visit_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 809d305ffb66afc389631454f34b35e81d06a979a3164bb78651b5c253f7b7fb
description: The Home Healthcare Visit Summary subagent helps care resources find and review work orders and related records, draft visit documentation, and generate visit summaries during patient home visits. This subagent uses Salesforce records and approved actions to generate responses.
products:
  - Health
release: "264"
---
# Subagent: Home Healthcare Visit Summary

The Home Healthcare Visit Summary subagent helps care resources find and review work orders and related records, draft visit documentation, and generate visit summaries during patient home visits. This subagent uses Salesforce records and approved actions to generate responses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud, Home Health, and Agentforce for Health Cloud add-on licenses. Requires each user to have the Agentforce for Health Cloud add-on to access the agent action.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">HomeHealthcareVisitSummary</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_identify_record_by_name.htm&amp;language=en_US&amp;type=5" target="_blank">Identify Record by Name</a></p>
              <p>*Generate
                Home Healthcare Post-Visit Summary</p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_extract_fields_values.htm&amp;language=en_US&amp;type=5" target="_blank">Extract Fields and Values from User
                  Input</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_get_record_details.htm&amp;language=en_US&amp;type=5" target="_blank">Get Record Details</a></p>
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_update_record.htm&amp;language=en_US&amp;type=5" target="_blank">Update Record</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref_query_records.htm&amp;language=en_US&amp;type=5" target="_blank">Query Records</a></p>
            </td>

          </tr>
        </tbody>
      </table>

_\*This action executes one or more prompt templates._

## Examples of Utterances Classified to This Subagent

- "Summarize the post-visit details"
- "Get the post-visit summary for patient home healthcare"
- "Create a post-visit summary for the visit"